#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$HOME/3D-Science-Museum"
cd "$REPO_DIR"

# Auto-detect macOS HTTPS system proxy (Clash / Surge / Shadowrocket / V2Ray)
PROXY=$(scutil --proxy | awk '/HTTPSProxy/{h=$3} /HTTPSPort/{p=$3} END{if(h&&p) print "http://"h":"p}')
if [ -n "${PROXY:-}" ]; then
  export https_proxy="$PROXY"
  export http_proxy="$PROXY"
  echo "[Push] 使用系统代理: $PROXY"
else
  echo "[Push] 未检测到系统代理，直连 GitHub"
fi

MSG="${1:-feat(ui): update 3D Science Museum}"

echo "[Push] 同步远端 origin/main..."
git fetch -v origin main

# If local branch diverged from origin/main, cleanly replay current files on top of origin/main
LOCAL_HEAD=$(git rev-parse HEAD)
REMOTE_HEAD=$(git rev-parse origin/main)
BASE=$(git merge-base HEAD origin/main || true)

if [ "$LOCAL_HEAD" != "$REMOTE_HEAD" ] && [ "$BASE" != "$REMOTE_HEAD" ]; then
  echo "[Push] 检测到分支分叉，自动基于 origin/main 整理提交..."
  git reset --soft origin/main
fi

git add -A
if git diff --cached --quiet; then
  if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]; then
    echo "[Push] 推送已有提交到 GitHub..."
    git push -v origin main
    echo "[Push] 完成！"
  else
    echo "[Push] 无新改动需要推送。"
  fi
else
  git commit -m "$MSG"
  git push -v origin main
  echo "[Push] 推送成功！约 30-60 秒后 GitHub Pages 生效。"
fi
