#!/usr/bin/env bash
set -euo pipefail

echo "[*] Validating DevFolio Engine assets and configuration..."
python3 tools/validate_config.py

for file in index.html src/data/profile.config.js src/js/main.js assets/css/tokens.css; do
  if [ ! -f "$file" ]; then
    echo "[ERROR] Missing core file: $file"
    exit 1
  fi
done

echo "[OK] All portfolio assets verified and ready for deployment."
