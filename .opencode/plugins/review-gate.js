// review-gate.js — OpenCode hard Review Gate plugin (House Style v3.6 + Remotion-Videos workspace).
// Contract: OpenCode 2 plugin API — default export { id, setup }.
//
// Blocks VO/audio/render/stills/thumbnail/studio and gate.py approve unless the
// target's review-gate.json exists, belongs to that exact target, is
// structurally valid, and (for builds) is approved with matching narration hash.
// Approve is only allowed against a pending, sealed gate and requires --quote.
//
// Two layouts are supported:
//   Legacy single-video projects: <project>/review-gate.json (project == folder name),
//     timeline at <project>/src/timeline.json. Used by /cariduit and old siblings.
//   Remotion-Videos workspace: one gate per video at videos/<slug>/review-gate.json
//     (project == slug), timeline at videos/<slug>/src/timeline.json. Build commands
//     carry the slug: `npm run render -- <slug>`, `python scripts/make_vo.py <slug>`,
//     `gate.py approve <slug> --quote "..."`; Studio (`npm run dev`) requires every
//     scaffolded video to be approved.
import {createHash} from "node:crypto";
import {existsSync, readFileSync, readdirSync} from "node:fs";
import path from "node:path";

const BEAT_ORDER = ["hook", "delay1", "delay2", "rehook", "answer", "payoff", "closing"];
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const BUILD_PATTERNS = [
  /(?:^|[\s"'&|;(])(?:python|py|python3)(?:\.exe)?\s+(?:[^&|;]*[\\/])?(?:make_vo\.py|mix_audio\.py|audio_check\.py)\b/i,
  /(?:^|[\s"'&|;(])node(?:\.exe)?\s+(?:[^&|;]*[\\/])?(?:stills\.mjs|video-cli\.mjs\s+(?:studio|render|thumbnail))\b/i,
  /(?:^|[\s"'&|;(])\.?[\\/][^\s&|;]*(?:make_vo\.py|mix_audio\.py|audio_check\.py|stills\.mjs)\b/i,
  /(?:^|[\s"'&|;(])(?:npx\s+|bunx\s+|pnpm\s+(?:exec\s+)?|yarn\s+)?remotion\s+(?:render|still|studio)\b/i,
  /(?:^|[\s"'&|;(])(?:npm|pnpm|yarn|bun)\s+(?:run(?:\s+--)?\s+)?(?:audio:check|audio|render|thumbnail|stills|dev)\b/i,
];
const APPROVE_CLI_RE =
  /(?:^|[\s"'&|;(])(?:python|py|python3)(?:\.exe)?\s+(?:[^&|;]*[\\/])?gate\.py\s+approve\b/i;
const APPROVE_NPM_RE = /(?:^|[\s"'&|;(])(?:npm|pnpm|yarn|bun)\s+(?:run(?:\s+--)?\s+)?gate:approve\b/i;

function readJson(file) {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return null;
  }
}

function cleanText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function narrationPairs(narration) {
  if (!narration || typeof narration !== "object" || Array.isArray(narration)) {
    throw new Error("narration must be an object with the 7 House Style beats");
  }
  const keys = Object.keys(narration);
  const missing = BEAT_ORDER.filter((id) => !keys.includes(id));
  const extra = keys.filter((id) => !BEAT_ORDER.includes(id));
  if (missing.length || extra.length) {
    throw new Error(
      `narration must have exactly the 7 beats (missing: ${missing.join(", ") || "none"}; extra: ${extra.join(", ") || "none"})`,
    );
  }
  return BEAT_ORDER.map((id) => {
    const text = cleanText(narration[id]);
    if (!text) throw new Error(`narration beat '${id}' is empty`);
    return [id, text];
  });
}

function narrationHash(narration) {
  const payload = JSON.stringify(narrationPairs(narration));
  return createHash("sha256").update(payload, "utf8").digest("hex");
}

function timelineHash(timelineFile) {
  const doc = readJson(timelineFile);
  if (!doc || !Array.isArray(doc.beats)) throw new Error("timeline has no beats array");
  const narration = {};
  for (const beat of doc.beats) narration[String(beat.id)] = beat.text;
  return narrationHash(narration);
}

// ---------------------------------------------------------------------------
// Legacy single-video projects
// ---------------------------------------------------------------------------

function isRemotionProject(dir) {
  const pkg = readJson(path.join(dir, "package.json"));
  if (!pkg || typeof pkg !== "object") return false;
  return Boolean(pkg.dependencies?.remotion || pkg.devDependencies?.remotion || pkg.scripts?.stills);
}

function findProjectRoot(startDir) {
  let cur = path.resolve(startDir);
  for (let i = 0; i < 7; i += 1) {
    if (existsSync(path.join(cur, "review-gate.json"))) return cur;
    if (isRemotionProject(cur) && existsSync(path.join(cur, "scripts"))) return cur;
    const parent = path.dirname(cur);
    if (parent === cur) break;
    cur = parent;
  }
  return path.resolve(startDir);
}

function looksLikeGateProject(root) {
  if (existsSync(path.join(root, "review-gate.json"))) return true;
  if (isRemotionProject(root)) return true;
  const norm = root.replace(/\\/g, "/").toLowerCase();
  return norm.includes("/the-tech-prof/") || path.basename(root).toLowerCase() === "remotion-tech";
}

function validateGate(gate, root) {
  if (!gate || typeof gate !== "object") throw new Error("review-gate.json is not valid JSON");
  if (gate.project !== path.basename(root)) {
    throw new Error(
      `Review Gate belongs to project '${gate.project}', not '${path.basename(root)}'. A copied gate never authorizes another folder; present a pending gate and wait for explicit user approval.`,
    );
  }
  if (gate.status !== "pending" && gate.status !== "approved") {
    throw new Error("review-gate.json status must be 'pending' or 'approved'");
  }
  if (!gate.narrationSha256) {
    throw new Error(
      "review-gate.json is not sealed (narrationSha256 missing); run the pending gate's seal step before approve.",
    );
  }
  let expected;
  try {
    expected = narrationHash(gate.narration);
  } catch (err) {
    if (gate.status === "pending") {
      throw new Error(
        `review-gate.json pending narration is not sealed (${err instanceof Error ? err.message : String(err)}); run the pending gate's seal step before approve.`,
      );
    }
    throw err;
  }
  if (gate.narrationSha256 !== expected) {
    throw new Error("review-gate.json narrationSha256 does not match its narration; run `python scripts/gate.py seal` for a pending gate.");
  }
  if (gate.status === "approved") {
    if (!cleanText(gate.approval?.quote) || !cleanText(gate.approval?.approvedAt)) {
      throw new Error("approved gate is missing approval.quote / approval.approvedAt");
    }
  }
  return expected;
}

// ---------------------------------------------------------------------------
// Remotion-Videos workspace
// ---------------------------------------------------------------------------

function isWorkspaceRoot(dir) {
  const pkg = readJson(path.join(dir, "package.json"));
  if (!pkg || typeof pkg !== "object") return false;
  return Boolean(
    existsSync(path.join(dir, "src", "registry.ts")) &&
      existsSync(path.join(dir, "scripts", "new-video.mjs")) &&
      existsSync(path.join(dir, "videos")) &&
      (pkg.scripts?.new || pkg.scripts?.dev),
  );
}

function findWorkspaceRoot(startDir) {
  let cur = path.resolve(startDir);
  for (let i = 0; i < 7; i += 1) {
    if (isWorkspaceRoot(cur)) return cur;
    const parent = path.dirname(cur);
    if (parent === cur) break;
    cur = parent;
  }
  return null;
}

function extractCdPath(command, cwd) {
  const m =
    command.match(/(?:^|[;&|]\s*|\s)cd\s+(?:"([^"]+)"|'([^']+)'|([^\s&|;]+))/i) || null;
  if (!m) return null;
  let p = m[1] || m[2] || m[3];
  if (/^\/[a-zA-Z]\//.test(p)) {
    p = `${p[1].toUpperCase()}:\\${p.slice(3).replace(/\//g, "\\")}`;
  }
  const abs = path.isAbsolute(p) ? p : path.resolve(cwd, p);
  return existsSync(abs) ? abs : null;
}

function resolveTarget(command, cwd) {
  const cdPath = extractCdPath(command, cwd);
  if (cdPath) return findProjectRoot(cdPath);
  return findProjectRoot(cwd);
}

function workspaceSlugs(root) {
  const videosDir = path.join(root, "videos");
  if (!existsSync(videosDir)) return [];
  return readdirSync(videosDir, {withFileTypes: true})
    .filter(
      (entry) =>
        entry.isDirectory() &&
        SLUG_RE.test(entry.name) &&
        existsSync(path.join(videosDir, entry.name, "index.ts")),
    )
    .map((entry) => entry.name)
    .sort();
}

/** Tokens after the first regex match (used to read positional slug / args). */
function argsAfter(command, re) {
  const m = re.exec(command);
  if (!m) return [];
  return command
    .slice(m.index + m[0].length)
    .split(/[\s;&|()'"]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function firstPositional(tokens) {
  for (const token of tokens) {
    if (token === "--") continue;
    if (token.startsWith("-")) continue;
    return token;
  }
  return "";
}

function slugFromVideosPath(command) {
  const m = command.match(/videos[\\/]+([a-z0-9][a-z0-9-]*)/i);
  return m ? m[1] : "";
}

/** Determine the target slug and command kind inside the workspace. */
function parseWorkspaceCommand(command, isApprove, isMakeVo) {
  const isDev = /(?:^|[\s"'&|;(])(?:npm|pnpm|yarn|bun)\s+(?:run(?:\s+--)?\s+)?dev\b/i.test(command) ||
    /(?:^|[\s"'&|;(])(?:npx\s+|bunx\s+|pnpm\s+(?:exec\s+)?|yarn\s+)?remotion\s+studio\b/i.test(command) ||
    /video-cli\.mjs\s+studio\b/i.test(command);

  if (isApprove) {
    const tokens = argsAfter(command, /gate\.py\s+approve\b/i);
    const slug = firstPositional(tokens) || slugFromVideosPath(command);
    return {kind: "approve", slug, isDev: false};
  }

  const directNpm = /(?:^|[\s"'&|;(])(?:npm|pnpm|yarn|bun)\s+(?:run(?:\s+--)?\s+)?(?:audio:check|audio|render|thumbnail|stills|dev)\b/i.exec(command);
  if (directNpm) {
    const actionMatch = directNpm[0].match(/(?:audio:check|audio|render|thumbnail|stills|dev)\b/i);
    const action = actionMatch ? actionMatch[0].toLowerCase() : "";
    const tokens = argsAfter(command.slice(directNpm.index), /(?:audio:check|audio|render|thumbnail|stills|dev)\b/i);
    const slug = firstPositional(tokens) || slugFromVideosPath(command);
    return {kind: action === "dev" ? "studio" : isMakeVo ? "make_vo" : "build", slug, isDev: action === "dev"};
  }

  const pyMatch = /(?:make_vo\.py|mix_audio\.py|audio_check\.py)\b/i.exec(command);
  if (pyMatch) {
    const tokens = argsAfter(command.slice(pyMatch.index), /(?:make_vo\.py|mix_audio\.py|audio_check\.py)\b/i);
    return {kind: isMakeVo ? "make_vo" : "build", slug: firstPositional(tokens) || slugFromVideosPath(command), isDev: false};
  }

  const nodeMatch = /(?:stills\.mjs|video-cli\.mjs)\b/i.exec(command);
  if (nodeMatch) {
    const tail = command.slice(nodeMatch.index);
    if (/video-cli\.mjs\s+studio\b/i.test(tail)) return {kind: "studio", slug: "", isDev: true};
    const tokens = argsAfter(tail, /(?:stills\.mjs|video-cli\.mjs)\b/i);
    if (/video-cli\.mjs\s+(?:render|thumbnail)\b/i.test(tail)) {
      const sub = /video-cli\.mjs\s+(?:render|thumbnail)\b/i.exec(tail);
      const slug = firstPositional(argsAfter(tail, /video-cli\.mjs\s+(?:render|thumbnail)\b/i));
      void sub;
      return {kind: "build", slug: slug || slugFromVideosPath(command), isDev: false};
    }
    return {kind: "build", slug: firstPositional(tokens) || slugFromVideosPath(command), isDev: false};
  }

  const remMatch = /remotion\s+(render|still|studio)\b/i.exec(command);
  if (remMatch) {
    if (remMatch[1].toLowerCase() === "studio") return {kind: "studio", slug: "", isDev: true};
    return {kind: "build", slug: slugFromVideosPath(command), isDev: false};
  }

  return {kind: isMakeVo ? "make_vo" : "build", slug: slugFromVideosPath(command), isDev, };
}

function workspaceGatePath(root, slug) {
  return path.join(root, "videos", slug, "review-gate.json");
}

function workspaceTimelinePath(root, slug) {
  return path.join(root, "videos", slug, "src", "timeline.json");
}

/**
 * Validate one workspace video's gate for a build.
 * Returns the gate; throws with a user-facing reason otherwise.
 */
function validateWorkspaceVideoGate(root, slug, {isMakeVo = false} = {}) {
  const gateFile = workspaceGatePath(root, slug);
  if (!existsSync(gateFile)) {
    throw new Error(
      `Review Gate missing for '${slug}' (${gateFile}). Present the full Review Gate in chat and STOP for explicit user approval before any build.`,
    );
  }
  const gate = readJson(gateFile);
  if (!gate || typeof gate !== "object") throw new Error(`review-gate.json is not valid JSON: ${gateFile}`);
  if (gate.project !== slug) {
    throw new Error(
      `Review Gate belongs to '${gate.project}', not '${slug}'. Copying a gate to another video never authorizes it.`,
    );
  }
  if (gate.status !== "approved") {
    if (gate.status === "pending") {
      throw new Error(
        `Review Gate is PENDING for '${slug}'. STOP: present the Review Gate in chat and wait for a NEW explicit user message approving it before make_vo/audio/render/stills/thumbnail/studio.`,
      );
    }
    throw new Error(`Review Gate status must be 'pending' or 'approved' (got '${gate.status}').`);
  }
  const expected = validateGate(gate, path.dirname(gateFile));
  if (!isMakeVo) {
    const timelineFile = workspaceTimelinePath(root, slug);
    if (!existsSync(timelineFile)) {
      throw new Error(
        `videos/${slug}/src/timeline.json is missing; after approval run \`python scripts/make_vo.py ${slug}\` before audio/render.`,
      );
    }
    const actual = timelineHash(timelineFile);
    if (actual !== expected) {
      throw new Error(
        `videos/${slug}/src/timeline.json narration does not match the approved Review Gate (edited after approval or stale). STOP, present the updated gate and wait for fresh explicit user approval.`,
      );
    }
  }
  return gate;
}

function evaluateWorkspace(command, {cwd, workspaceRoot, isApprove, isMakeVo}) {
  const parsed = parseWorkspaceCommand(command, isApprove, isMakeVo);
  try {
    if (isApprove) {
      const slug = parsed.slug;
      if (!slug || !SLUG_RE.test(slug)) {
        throw new Error(
          "Workspace approve requires the video slug: `python scripts/gate.py approve <slug> --quote \"<user approval>\"`.",
        );
      }
      const gateFile = workspaceGatePath(workspaceRoot, slug);
      if (!existsSync(gateFile)) {
        throw new Error(
          `Review Gate missing for '${slug}' (${gateFile}). Present the full Review Gate in chat and STOP for explicit user approval.`,
        );
      }
      const gate = readJson(gateFile);
      if (!gate || typeof gate !== "object") throw new Error(`review-gate.json is not valid JSON: ${gateFile}`);
      if (gate.project !== slug) {
        throw new Error(`Review Gate belongs to '${gate.project}', not '${slug}'. A copied gate never authorizes another video.`);
      }
      if (gate.status !== "pending") {
        throw new Error(
          gate.status === "approved"
            ? `Review Gate for '${slug}' is already approved. If its script-editable.md changed, run \`python scripts/gate.py reopen ${slug}\`, present the updated Review Gate and wait for a NEW approval.`
            : "review-gate.json status must be 'pending' or 'approved'",
        );
      }
      validateGate(gate, path.dirname(gateFile));
      const quote = command.match(/--quote(?:=|\s+)(?:"([^"]+)"|'([^']+)'|(\S+))/i);
      const text = quote ? cleanText(quote[1] || quote[2] || quote[3]) : "";
      if (text.length < 8) {
        throw new Error("gate.py approve requires --quote with the user's explicit approval message; never self-approve.");
      }
      return {block: false, kind: "approve"};
    }

    if (parsed.isDev || parsed.kind === "studio") {
      const errors = [];
      for (const slug of workspaceSlugs(workspaceRoot)) {
        try {
          validateWorkspaceVideoGate(workspaceRoot, slug, {isMakeVo: false});
        } catch (err) {
          errors.push(`[${slug}] ${err instanceof Error ? err.message : String(err)}`);
        }
      }
      if (errors.length) {
        throw new Error(`Workspace Studio requires every scaffolded video to be approved:\n${errors.join("\n")}`);
      }
      return {block: false, kind: "studio"};
    }

    const slug = parsed.slug;
    if (!slug || !SLUG_RE.test(slug)) {
      throw new Error(
        `Could not determine the target video slug for this workspace build. Use the shared slug commands (e.g. \`npm run render -- <slug>\`, \`python scripts/make_vo.py <slug>\`, \`npm run audio -- <slug>\`, \`npm run stills -- <slug>\`).`,
      );
    }
    validateWorkspaceVideoGate(workspaceRoot, slug, {isMakeVo});
    return {block: false, kind: isMakeVo ? "make_vo" : "build"};
  } catch (err) {
    return {block: true, reason: err instanceof Error ? err.message : String(err)};
  }
}

/**
 * Pure decision function (exported for tests).
 * @param {string} command
 * @param {{cwd: string}} opts
 * @returns {{block: boolean, reason?: string, kind?: string}}
 */
export function evaluateCommandForTest(command, {cwd = process.cwd()} = {}) {
  const isApprove = APPROVE_CLI_RE.test(command) || APPROVE_NPM_RE.test(command);
  const isMakeVo = /\bmake_vo\.py\b/i.test(command);
  const isBuild = !isApprove && BUILD_PATTERNS.some((re) => re.test(command));
  if (!isApprove && !isBuild) return {block: false};

  const cdPath = extractCdPath(command, cwd);
  const targetDir = cdPath || cwd;
  const workspaceRoot = findWorkspaceRoot(targetDir) || findWorkspaceRoot(cwd);
  if (workspaceRoot) {
    return evaluateWorkspace(command, {cwd, workspaceRoot, isApprove, isMakeVo});
  }

  // Legacy single-video project flow (/cariduit and old siblings).
  const root = resolveTarget(command, cwd);
  if (!looksLikeGateProject(root)) return {block: false};

  const gateFile = path.join(root, "review-gate.json");
  try {
    if (!existsSync(gateFile)) {
      throw new Error(
        `Review Gate missing for '${path.basename(root)}' (${gateFile}). Present the full Review Gate in chat and STOP for explicit user approval before any build.`,
      );
    }
    const gate = readJson(gateFile);
    const expected = validateGate(gate, root);

    if (isApprove) {
      if (gate.status === "approved") {
        throw new Error("Review Gate is already approved; narration changes require a pending gate and fresh explicit user approval.");
      }
      const quote = command.match(/--quote(?:=|\s+)(?:"([^"]+)"|'([^']+)'|(\S+))/i);
      const text = quote ? cleanText(quote[1] || quote[2] || quote[3]) : "";
      if (text.length < 8) {
        throw new Error("gate.py approve requires --quote with the user's explicit approval message; never self-approve.");
      }
      return {block: false, kind: "approve"};
    }

    if (gate.status !== "approved") {
      throw new Error(
        `Review Gate is PENDING for '${path.basename(root)}'. STOP: present the Review Gate in chat and wait for a NEW explicit user message approving it before make_vo/audio/render/stills/thumbnail/dev.`,
      );
    }
    if (!isMakeVo) {
      const timelineFile = path.join(root, "src", "timeline.json");
      if (!existsSync(timelineFile)) {
        throw new Error("src/timeline.json is missing; after approval run `python scripts/make_vo.py` before audio/render.");
      }
      const actual = timelineHash(timelineFile);
      if (actual !== expected) {
        throw new Error(
          "src/timeline.json narration does not match the approved Review Gate (edited after approval or stale). STOP, present the updated gate and wait for fresh explicit user approval.",
        );
      }
    }
    return {block: false, kind: isMakeVo ? "make_vo" : "build"};
  } catch (err) {
    return {block: true, reason: err instanceof Error ? err.message : String(err)};
  }
}

export default {
  id: "review-gate-workspace",
  async setup(ctx) {
    const baseDir =
      typeof ctx.location?.directory === "string" && ctx.location.directory
        ? ctx.location.directory
        : process.cwd();
    await ctx.tool.hook("execute.before", (event) => {
      const input = event?.input;
      if (!input || typeof input !== "object" || typeof input.command !== "string") return;
      const tool = String(event?.tool || "").toLowerCase();
      if (tool !== "bash" && tool !== "shell") return;
      const workdir =
        typeof input.workdir === "string"
          ? path.resolve(baseDir, input.workdir)
          : typeof input.cwd === "string"
            ? path.resolve(baseDir, input.cwd)
            : baseDir;
      const result = evaluateCommandForTest(input.command, {cwd: workdir});
      if (result.block) {
        throw new Error(
          `[REVIEW GATE] ${result.reason}\n(OpenCode review-gate.js blocked this command. Do not bypass or edit the guard; present the Review Gate and wait for explicit user approval.)`,
        );
      }
    });
  },
};
