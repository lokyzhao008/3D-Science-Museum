# 给右右的 3D Science Museum（GitHub Pages 发布包 v7 · V9.0 / V5.0 五展厅全馆终版）

一套开箱即用、针对桌面端、iPad（横/竖屏）与手机竖屏深度适配的 3D 互动工程科学馆静态站点，采用「一脉双境 · 纯透明无卡片光学毛玻璃（V8.4）」瑞士博物馆直角工程设计体系（高调白棚 Direction B 悬浮石材台基主馆 + 1% 纯透明光学毛玻璃 3D 独立展厅），无需任何构建工具即可直接托管于 GitHub Pages。

## 目录结构（干净根目录 10 文件）

```text
.
├── .nojekyll                   # 禁用 GitHub Pages 默认 Jekyll 构建
├── README.md                   # 部署、版本与扩展说明（v7 · V9.0 / V5.0）
├── DESIGN_SYSTEM.md            # V8.4 官方视觉与交互设计规范 + V9.0/V5.0 全馆里程碑
├── index.html                  # 主馆星图（V9.0 · 5 座实景展台 + 1 座协和蓝图 + 首页全彩微缩模型与结构透视）
├── exhibits.json               # 展品元数据配置（5 座已开放实景展厅 + 1 座未来蓝图展厅）
└── exhibits/
    ├── big-boy-4014.html       # 1941 Big Boy 4014 大男孩蒸汽机车（V8.4 纯透明光学毛玻璃 + 第 5 关驾驶 HUD）
    ├── saturn-v.html           # 1969 NASA 土星五号登月史诗（V8.4 纯透明光学毛玻璃 + 阿波罗配乐）
    ├── iss.html                # 1998 国际空间站 ISS 轨道家园（V5.0 · 8 组琥珀金帆板 + 穹顶舱 + 龙飞船对接 + 纯 Web Audio BGM）
    ├── shandong-cv17.html      # 2019 山东舰航母 CV-17（V5.0 · 12° 滑跃甲板 + 歼-15 跃飞与阻拦着舰 + 346A 雷达 + 纯 Web Audio BGM）
    └── starship.html           # 2026 SpaceX 星舰 Block 2（V8.4 纯透明光学毛玻璃 + 18,000 隔热瓦）
```

## v7 发布包（V9.0 / V5.0 里程碑）核心升级亮点

- **双展品正式转正（5 实景展厅 + 1 蓝图）**：将通过 V4/V5 严格验收的 **国际空间站 ISS（1998）** 与 **山东舰航母 CV-17（2019，替换原核动力航母蓝图位）** 正式升级为已开放 3D 互动展厅，仅保留 **协和超音速客机 Concorde** 为规划蓝图态；首页左侧名录升级为 `全部 / 航天 / 轨道 / 海洋 / 蓝图` 五分类单行筛选。
- **首页全彩 3D 微缩展台与结构透视（Exploded View）**：
  - **国际空间站 ISS 微缩展台**：升级为金属银灰主桁架（ITS）+ 8 组双面琥珀金色 Kapton 太阳能帆板 + 白色散热板 + 中心增压实验舱群（星辰/曙光/命运/和谐/哥伦布/希望/穹顶舱）+ 对接龙飞船，坐落于 Direction B 悬浮石材台基并支持轴向拆解透视。
  - **山东舰航母 CV-17 微缩展台**：升级为砖红水线船底 + 海军深灰机库舰体 + 12° 上翘滑跃飞行甲板（含清晰 `17` 舷号、斜角跑道线与阻拦索）+ 双层舰桥舰岛（含 4 面 346A 相控阵雷达）+ 4 架微缩歼-15 飞鲨与 1 架直-18 直升机，稳固托举于 Direction B 悬浮石材台基并支持 5 层垂直分层拆解透视。
- **全馆 V8.4 纯透明无卡片光学毛玻璃统一验收**：全部 5 座独立展厅统一采用 `--glass-bg: rgba(20, 25, 24, 0.01)`、`--glass-bg-elevated: rgba(20, 25, 24, 0.04)`、`--glass-card: transparent`、`backdrop-filter: blur(18px) saturate(1.15)`、暗场柔和 `text-shadow`、`border-radius: 0`、`box-shadow: none` 与 `≥44×44px` 触控热区。
- **全站 6 页 × 4 视口（24/24）真机级 QA 通过**：本地 HTTP + Headless Chromium 全矩阵实测（`1440×900` / `1024×768` / `768×1024` / `390×844`）`node --check: SYNTAX_OK`、HTTP 404 = 0、`console.error = 0`、`pageerror = 0`、`speechSynthesis = 0`、`continuousDrones = 0`、`<12px` 字号 = 0、Emoji = 0、核心 HUD 几何重叠 = `0px`、端到端跳转与结构透视全部通过。

## GitHub Pages 快速部署步骤

1. 在 GitHub 创建一个新仓库（例如 `youyou-3d-science-museum`），并将本发布包解压后的全部 10 个文件上传至仓库根目录（包含 `.nojekyll` 隐藏文件）。
2. 进入仓库的 **Settings → Pages**。
3. 在 **Build and deployment → Source** 中选择 **Deploy from a branch**。
4. 分支选择 **`main`**，目录选择 **`/ (root)`**，点击 **Save**。
5. 等待约 1–2 分钟，即可通过 `https://<你的用户名>.github.io/<仓库名>/` 访问。
6. 在 iPad / iPhone Safari 打开后，点击分享按钮选择 **「添加到主屏幕」**，即可全屏无地址栏沉浸体验。

## 如何通过 `exhibits.json` 扩展更多 3D 展厅

1. 参照根目录 `DESIGN_SYSTEM.md`（V8.4 终版规范）开发新的单文件 3D 展厅 HTML 并放入 `exhibits/` 目录（例如 `exhibits/concorde.html`），保留左上角 `← 星图` 返回按钮（指向 `../index.html`）。
2. 打开根目录 `exhibits.json`，将对应展品（`concorde` 或新增条目）的 `status` 改为 `"live"` 并确认 `url` 与文件名一致。
3. 推送更新至 GitHub 后，主馆星图将自动解锁并开放新展厅入口。
