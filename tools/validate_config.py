#!/usr/bin/env python3
"""
Validates that profile.config.js contains required developer portfolio keys
before deploying to GitHub Pages or Vercel.
"""

import sys
from pathlib import Path

REQUIRED_KEYS = [
    "name:",
    "handle:",
    "role:",
    "bio:",
    "githubUsername:",
    "socials:",
    "skills:",
    "projects:",
]

def main() -> int:
    config_path = Path("src/data/profile.config.js")
    if not config_path.exists():
        print("[ERROR] src/data/profile.config.js not found!")
        return 1

    content = config_path.read_text(encoding="utf-8")
    missing = [key for key in REQUIRED_KEYS if key not in content]

    if missing:
        print(f"[FAILED] Missing required config keys: {', '.join(missing)}")
        return 1

    print("[OK] profile.config.js structure validated successfully.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
