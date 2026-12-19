#!/usr/bin/env node
// review-gate.mjs — Claude Code PreToolUse hook for the Hard Review Gate
// (House Style v3.6 + Remotion-Videos workspace).
//
// Claude Code runs this before every Bash/PowerShell tool call. The gate logic
// itself lives in the OpenCode plugin (.opencode/plugins/review-gate.js); this
// hook loads its evaluateCommandForTest() so both agents enforce identical rules
// for the workspace layout (videos/<slug>/review-gate.json) and legacy projects
// (<project>/review-gate.json).
//
// Contract: hook JSON arrives on stdin (tool_name, tool_input.command, cwd).
// Exit 0 = allow the tool call. Exit 2 = block it and show stderr to Claude.
// Exit 1 = non-blocking hook error (script-level guards still apply).

import {readFileSync} from "node:fs";

const TOOL_NAMES = new Set(["bash", "powershell"]);

function readStdin() {
  return new Promise((resolve) => {
    let data = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (chunk) => {
      data += chunk;
    });
    process.stdin.on("end", () => resolve(data));
    process.stdin.on("error", () => resolve(data));
  });
}

async function loadEvaluator() {
  const pluginUrl = new URL("../../.opencode/plugins/review-gate.js", import.meta.url);
  const source = readFileSync(pluginUrl, "utf8");
  // The workspace package.json has no "type": "module", so Node would treat the
  // plugin's .js file as CommonJS. Import it as an ES module from a data: URL
  // instead; the plugin only imports node: builtins, which data: modules resolve.
  const mod = await import(
    `data:text/javascript;base64,${Buffer.from(source, "utf8").toString("base64")}`
  );
  if (typeof mod.evaluateCommandForTest !== "function") {
    throw new Error("review-gate.js does not export evaluateCommandForTest()");
  }
  return mod.evaluateCommandForTest;
}

async function main() {
  const raw = await readStdin();
  let event;
  try {
    event = JSON.parse(raw);
  } catch {
    return 0; // not a hook payload; nothing to guard
  }
  if (!event || typeof event !== "object") return 0;
  if (event.tool_name && !TOOL_NAMES.has(String(event.tool_name).toLowerCase())) return 0;
  const command = event.tool_input?.command;
  if (typeof command !== "string" || !command.trim()) return 0;

  const cwd = typeof event.cwd === "string" && event.cwd ? event.cwd : process.cwd();
  const evaluate = await loadEvaluator();
  const result = evaluate(command, {cwd});
  if (result?.block) {
    process.stderr.write(
      `[REVIEW GATE] ${result.reason}\n` +
        `(Claude Code review-gate hook blocked this command. Do not bypass or edit the guard; ` +
        `present the Review Gate and wait for explicit user approval.)\n`,
    );
    return 2;
  }
  return 0;
}

main()
  .then((code) => {
    process.exitCode = code;
  })
  .catch((err) => {
    process.stderr.write(
      `[REVIEW GATE] hook error: ${err instanceof Error ? err.message : String(err)}\n`,
    );
    process.exitCode = 1;
  });
