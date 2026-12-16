#!/usr/bin/env bash
set -u

REPO_DIR="$HOME/3D-Science-Museum"
cd "$REPO_DIR"

echo "=================================================="
echo " 3D 科学博物馆 · 自动监听推送守护进程已启动"
echo " 目录: $REPO_DIR"
echo " 以后只要我在这里改完文件，5秒内自动提交并推送到 GitHub"
echo " 按 Ctrl+C 可随时停止"
echo "=================================================="

# 启动时先立刻推送一次当前已有改动
bash "$REPO_DIR/push.sh" "feat(ui): V18.1 centered HUD, zero-border CTA rules & remove exploration stamps" || true

LAST_SIG=""
while true; do
  # 计算工作区文件签名（排除 .git 目录）
  CUR_SIG=$(find "$REPO_DIR" -maxdepth 3 -not -path '*/.git*' -type f -exec stat -f '%m %z %N' {} + 2>/dev/null | sort | shasum)
  if [ -n "$LAST_SIG" ] && [ "$CUR_SIG" != "$LAST_SIG" ]; then
    echo ""
    echo "[Watch $(date '+%H:%M:%S')] 检测到文件更新，等待 3 秒合并保存..."
    sleep 3
    CUR_SIG=$(find "$REPO_DIR" -maxdepth 3 -not -path '*/.git*' -type f -exec stat -f '%m %z %N' {} + 2>/dev/null | sort | shasum)
    bash "$REPO_DIR/push.sh" "chore(auto): sync updates $(date '+%Y-%m-%d %H:%M:%S')" || echo "[Watch] 本次推送失败，下次改动会自动重试"
  fi
  LAST_SIG="$CUR_SIG"
  sleep 4
done
