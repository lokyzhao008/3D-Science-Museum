# 给右右的 3D Science Museum（GitHub Pages 发布包 v6 · V8.4 纯透明光学毛玻璃终版）

一套开箱即用、针对桌面端、iPad（横/竖屏）与手机竖屏深度适配的 3D 互动工程科学馆静态站点，采用「一脉双境 · 纯透明无卡片光学毛玻璃」瑞士博物馆直角工程设计体系（高调白棚 B 款悬浮石材台基主馆 + 1% 纯透明光学毛玻璃 3D 独立展厅），无需任何构建工具即可直接托管于 GitHub Pages。

## 目录结构（干净根目录 8 文件）

```text
.
├── .nojekyll                   # 禁用 GitHub Pages 默认 Jekyll 构建
├── README.md                   # 部署、版本与扩展说明（v6 / V8.4）
├── DESIGN_SYSTEM.md            # V8.4 官方视觉与交互设计规范（纯透明无卡片光学毛玻璃终版）
├── index.html                  # 主馆星图（V7 Plinth B · 无边白棚 + 美术馆悬浮石材台基 + V8.3 手机端适配）
├── exhibits.json               # 展品元数据配置（3 座已开放展厅 + 3 座未来蓝图展厅）
└── exhibits/
    ├── big-boy-4014.html       # Big Boy 4014 大男孩蒸汽机车（V8.4 纯透明光学毛玻璃 + 窄屏抽屉 + 第 5 关零碰撞驾驶 HUD）
    ├── saturn-v.html           # Saturn V 土星五号登月史诗（V8.4 纯透明光学毛玻璃 + 窄屏抽屉 + 阿波罗配乐）
    └── starship.html           # SpaceX 星舰 Block 2（V8.4 纯透明光学毛玻璃 + 窄屏抽屉 + 18,000 隔热瓦）
```

## V8.4（v6 发布包）核心升级亮点

- **子展厅纯透明无卡片光学毛玻璃（Cardless Pure Glass）**：全面废除旧版 `0.78 / 0.90` 厚重暗底，与主馆首页 `--glass-pure: 0.01` 完全同源：外层 HUD 表面升级为 `rgba(20, 25, 24, 0.01 / 0.04)` + `blur(18px) saturate(1.15)`，内部子卡、参数格、故事块、模式栏统一 `transparent`，背景为空旷天空/太空时完全通透无框，3D 模型转至卡片下方时自然呈现柔和光学毛玻璃模糊。
- **纯透明下的高可读性与按钮三态轻量化**：全量 HUD 文字叠加暗场光晕描边（`text-shadow: 0 1px 10px rgba(6, 8, 13, 0.88), 0 0 2px rgba(6, 8, 13, 0.95)`），依靠 `1px` 瑞士结构线、顶部 `2px` 维里迪安/黄铜强线与故事区左侧 `3px` 黄铜竖条界定层次；Primary 主按钮保留实心维里迪安绿 `#0F5C4D`，Secondary 次级按钮纯透明，Active 激活态采用极透维里迪安光晕 `rgba(15, 92, 77, 0.22)` + `#2EC4A6` 底线 + `#D9A74A` 黄铜高亮。
- **全端四分辨率零碰撞响应式闭环**：完整覆盖 `1440×900` 桌面端、`1024×768` iPad 横屏、`768×1024` iPad 竖屏与 `390×844` 手机竖屏（`≤ 900px` 展开抽屉使用 `rgba(20, 25, 24, 0.16)` + `blur(24px) saturate(1.2)` 通透玻璃）。
- **全量严苛验收通过**：本地 HTTP + 无头 Chromium 实测主面板/顶栏/遥测条/底栏 `backgroundColor` alpha 均 `≤ 0.05`、`node --check: SYNTAX_OK`、`console.error = 0`、`pageerror = 0`、`speechSynthesis = 0`、`continuousDrones = 0`、`<12px` 字号 = 0、可见 Emoji = 0、几何重叠 `0px`。

## GitHub Pages 快速部署步骤

1. 在 GitHub 创建一个新仓库（例如 `youyou-3d-science-museum`），并将本发布包解压后的全部 8 个文件上传至仓库根目录（包含 `.nojekyll` 隐藏文件）。
2. 进入仓库的 **Settings → Pages**。
3. 在 **Build and deployment → Source** 中选择 **Deploy from a branch**。
4. 分支选择 **`main`**，目录选择 **`/ (root)`**，点击 **Save**。
5. 等待约 1–2 分钟，即可通过 `https://<你的用户名>.github.io/<仓库名>/` 访问。
6. 在 iPad / iPhone Safari 打开后，点击分享按钮选择 **「添加到主屏幕」**，即可全屏无地址栏沉浸体验。

## 如何通过 `exhibits.json` 扩展更多 3D 展厅

1. 参照根目录 `DESIGN_SYSTEM.md`（V8.4 终版规范）开发新的单文件 3D 展厅 HTML 并放入 `exhibits/` 目录（例如 `exhibits/concorde.html`），保留左上角 `← 星图` 返回按钮（指向 `../index.html`）。
2. 打开根目录 `exhibits.json`，将对应展品（`concorde`、`iss`、`nuclear-carrier` 或新增条目）的 `status` 改为 `"live"` 并确认 `url` 与文件名一致。
3. 推送更新至 GitHub 后，主馆星图将自动解锁并开放新展厅入口。
