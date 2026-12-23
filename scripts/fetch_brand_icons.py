#!/usr/bin/env python3
"""Regenerate the self-hosted brand-mark library (House Style v3.13).

Downloads the Devicon SVG per slug into src/shared/components/brand/<slug>.svg
and regenerates brand/index.ts (inlined string constants used by DevIcon.tsx).
Run from the Remotion-Videos root:  python scripts/fetch_brand_icons.py
Marks are Devicons CDN copies (MIT icon set; logos are trademarks of their
owners). Rust is intentionally absent — DevIcon renders Ferris (RustCrab).
"""
import json
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BRAND_DIR = ROOT / "src" / "shared" / "components" / "brand"

# slug -> (devicons.io file name, jsDelivr fallback path)
MARKS: dict[str, tuple[str, str | None]] = {
    "c": ("c", "c/c-original"),
    "linux": ("linux", "linux/linux-original"),
    "python": ("python", "python/python-original"),
    "java": ("java", "java/java-original"),
    "cplusplus": ("cplusplus", "cplusplus/cplusplus-original"),
    "csharp": ("csharp", "csharp/csharp-original"),
    "javascript": ("javascript", "javascript/javascript-original"),
    "typescript": ("typescript-icon", "typescript/typescript-original"),
    "go": ("go", "go/go-original"),
    "php": ("php", "php/php-original"),
    "ruby": ("ruby", "ruby/ruby-original"),
    "swift": ("swift", "swift/swift-original"),
    "kotlin": ("kotlin", "kotlin/kotlin-original"),
    "docker": ("docker-icon", "docker/docker-original"),
    "emacs": ("emacs", "emacs/emacs-original"),
    "kubernetes": ("kubernetes", "kubernetes/kubernetes-original"),
    "postgresql": ("postgresql", "postgresql/postgresql-original"),
    "redis": ("redis", "redis/redis-original"),
    "mongodb": ("mongodb-icon", "mongodb/mongodb-original"),
    "mysql": ("mysql", "mysql/mysql-original"),
    "sqlite": ("sqlite-icon", "sqlite/sqlite-original"),
    "react": ("react", "react/react-original"),
    "angular": ("angular", "angular/angular-original"),
    "vuejs": ("vuejs", "vuejs/vuejs-original"),
    "nodejs": ("nodejs", "nodejs/nodejs-original"),
    "nextjs": ("nextjs-icon", "nextjs/nextjs-original"),
    "aws": ("aws", "amazonwebservices/amazonwebservices-original-wordmark"),
    "nvidia": ("nvidia", None),
    "amd": ("amd", None),
    "tensorflow": ("tensorflow", "tensorflow/tensorflow-original"),
    "pytorch": ("pytorch-icon", "pytorch/pytorch-original"),
    "git": ("git-icon", "git/git-original"),
    "github": ("github-icon", "github/github-original"),
    "gitlab": ("gitlab", "gitlab/gitlab-original"),
    "android": ("android", "android/android-original"),
    "apple": ("apple", "apple/apple-original"),
    "chrome": ("chrome", "chrome/chrome-original"),
    "firefox": ("firefox", "firefox/firefox-original"),
    "safari": ("safari", "safari/safari-original"),
    "google": ("google", "google/google-original"),
    "microsoft": ("microsoft", "microsoft/microsoft-original"),
    "openai": ("openai", "openai/openai-original"),
    "anthropic": ("anthropic", "anthropic/anthropic-original"),
    "meta": ("meta", "meta/meta-original"),
    "windows": ("windows", "windows8/windows8-original"),
    "ubuntu": ("ubuntu", "ubuntu/ubuntu-plain"),
    "debian": ("debian", "debian/debian-original"),
    "nginx": ("nginx", "nginx/nginx-original"),
    "huggingface": ("huggingface", "huggingface/huggingface-original"),
    "intellij": ("intellij", "intellij/intellij-original"),
}


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:  # noqa: S310 - fixed CDN hosts
        return resp.read()


def main() -> None:
    BRAND_DIR.mkdir(parents=True, exist_ok=True)
    texts: dict[str, str] = {}
    for slug, (file_name, fallback) in MARKS.items():
        urls = [f"https://devicons.io/devicons/icons/{file_name}.svg"]
        if fallback:
            urls.append(
                f"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/{fallback}.svg"
            )
        data: bytes | None = None
        for url in urls:
            try:
                data = fetch(url)
                if len(data) > 100 and b"<svg" in data[:300]:
                    break
                data = None
            except Exception:
                data = None
        if data is None:
            raise SystemExit(f"MISSING mark: {slug} ({urls})")
        text = data.decode("utf-8")
        (BRAND_DIR / f"{slug}.svg").write_text(text, encoding="utf-8")
        texts[slug] = text
        print(f"{slug}: {len(data)} bytes")

    lines = [
        "/**",
        " * Self-hosted Devicon brand marks (MIT icon set; logos are trademarks of",
        " * their owners, used nominatively). Generated from ./brand/*.svg —",
        " * regenerate with scripts/fetch_brand_icons.py. Do not edit by hand.",
        " */",
        "",
    ]
    for slug in MARKS:
        lines.append(f"export const brand_{slug} = {json.dumps(texts[slug])};")
    (BRAND_DIR / "index.ts").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"wrote {BRAND_DIR / 'index.ts'}")


if __name__ == "__main__":
    main()
