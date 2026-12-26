# 给右右的 3D 科学博物馆 · 官方视觉与交互设计规范（V8.4 终版）

> **版本**：V8.4 Final（一脉双境 · 子展厅纯透明无卡片光学毛玻璃 · 瑞士博物馆直角工程体系）  
> **生效日期**：2026-12-12  
> **适用范围**：主馆首页（V7 Plinth B 高调白棚）与全部 3D 互动子展厅（现存：SpaceX 星舰、Saturn V 土星五号、Big Boy 4014；后续新增：协和客机 Concorde、国际空间站 ISS、核动力航母 Nuclear Aircraft Carrier）。

---

## 一、核心理念：一脉双境 · 纯透明光学毛玻璃（Cardless Pure Glass）

博物馆由**高调白棚主馆（`index.html`）**与**暗场 3D 独立展厅（`exhibits/*.html`）**构成四页闭环架构（双向路由 `index.html ↔ exhibits/*.html`）。二者共享同一套瑞士博物馆直角几何、**1% 纯透明无卡片光学毛玻璃（仅当 3D 物体转至卡片下方时自然呈现毛玻璃模糊，背景为空旷天空/太空时完全通透无厚重暗盒）**、维里迪安绿（Viridian）+ 复古黄铜（Vintage Brass）品牌色、等宽工程字体与 `1px/2px` 结构线语言：

| 维度 | 主馆首页（高调白棚 · Light Ceramic Studio） | 子展厅（暗场纯透明光学毛玻璃 · Cardless Pure Glass） |
| :--- | :--- | :--- |
| **色彩方案** | `<meta name="color-scheme" content="light">` | `<meta name="color-scheme" content="dark">` |
| **画布基底** | `#F3F4F2`（陶瓷白棚 + B 款美术馆悬浮石材台基） | `#0B0E0D` / `#06080D`（深空/黄昏/暗场 3D 场景） |
| **核心表面** | 无框纯透明毛玻璃 `rgba(247, 245, 238, 0.01)` | 同源 1% 纯透明光学玻璃 `rgba(20, 25, 24, 0.01)`（彻底废除 `0.78/0.90` 暗底） |
| **抬升层表面** | 纸白衬底 `#F3F4F2` | 极轻 4% 光学层 `rgba(20, 25, 24, 0.04)`（内部子卡与参数格统一 `transparent`） |
| **毛玻璃滤镜** | `blur(18px) saturate(1.15)` | `blur(18px) saturate(1.15)`（仅挂于顶栏、讲解卡、遥测条、控制 Dock、检查卡与驾驶 HUD 外层） |
| **可读性描边** | 亮场白光晕 `text-shadow` | 暗场光晕描边 `text-shadow: 0 1px 10px rgba(6, 8, 13, 0.88), 0 0 2px rgba(6, 8, 13, 0.95)` |
| **结构细线** | `1px solid rgba(20, 25, 24, 0.14)` | `1px solid rgba(243, 244, 242, 0.16)`，`box-shadow: none` |
| **主交互绿** | `#0F5C4D`（Hover `#0A4237`） | 填充 `#0F5C4D`（Hover `#0A4237`），暗场文字/图标/顶线/底线提亮 `#2EC4A6` |
| **黄铜强调** | `#B48332` | 结构线/故事左竖条 `#B48332`，暗场文字/读数/激活序号提亮 `#D9A74A` |

---

## 二、完整 `:root` CSS Token 表（V8.4 终版）

所有新展厅（协和客机、ISS、核动力航母等）在 `<style>` 顶部直接复用以下完整 Token 定义：

```css
:root {
  /* ==================== 1. 一脉双境纯透明光学毛玻璃 Token ==================== */
  --studio-bg: #F3F4F2;
  --studio-ink-primary: #141918;
  --studio-ink-secondary: #434C49;
  --studio-ink-muted: #57615E;

  /* 子展厅纯透明无卡片光学毛玻璃 Token（与首页 --glass-pure: 0.01 完全同源） */
  --bg-void: #0B0E0D;
  --glass-bg: rgba(20, 25, 24, 0.01);          /* 1% 纯透明，无厚重暗底 */
  --glass-bg-elevated: rgba(20, 25, 24, 0.04); /* 4% 极轻光学层 */
  --glass-card: transparent;                   /* 内部子卡片严格纯透明，禁止双层叠加变黑 */
  --glass-cell: transparent;                   /* 参数格、故事块、模式栏严格纯透明 */
  --glass-blur: blur(18px) saturate(1.15);     /* 仅挂在外层 HUD 容器，3D 物体经过时呈现毛玻璃 */
  --glass-hover: rgba(46, 196, 166, 0.14);     /* 次级按钮极轻透绿 Hover */
  --glass-active: rgba(15, 92, 77, 0.22);      /* 激活态极透维里迪安光晕 */
  --hud-text-shadow: 0 1px 10px rgba(6, 8, 13, 0.88), 0 0 2px rgba(6, 8, 13, 0.95);

  /* 暗场文字阶梯（WCAG AA/AAA 高对比 + 暗场光晕描边） */
  --ink-primary: #F3F4F2;
  --ink-secondary: #C8D0CD;
  --ink-muted: #8E9A96;

  /* ==================== 2. 品牌双色（维里迪安绿 + 复古黄铜） ==================== */
  --viridian: #0F5C4D;           /* Primary 主按钮实心填充 */
  --viridian-hover: #0A4237;     /* Primary 主按钮 Hover 态 */
  --viridian-bright: #2EC4A6;    /* 暗场文字、图标、聚焦环、卡片顶线、激活底线 */
  --viridian-soft: rgba(46, 196, 166, 0.14);
  --viridian-border: rgba(46, 196, 166, 0.45);

  --brass: #B48332;              /* 故事区 3px 左竖条、检查卡/驾驶 HUD 2px 顶线 */
  --brass-bright: #D9A74A;       /* 暗场高亮文字、关键参数、激活序号与状态点 */
  --brass-soft: rgba(180, 131, 50, 0.14);
  --brass-border: rgba(217, 167, 74, 0.42);

  /* ==================== 3. 结构细线与几何 ==================== */
  --glass-border: rgba(243, 244, 242, 0.16);
  --rule-hairline: rgba(243, 244, 242, 0.16);
  --rule-subtle: rgba(243, 244, 242, 0.08);
  --rule-strong: rgba(243, 244, 242, 0.30);
  --line-thin: 1px;
  --line-strong: 2px;
  --line-story: 3px;
  --radius-none: 0px;

  /* ==================== 4. 动效缓动 ==================== */
  --ease-swiss: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-museum: var(--ease-swiss);

  /* ==================== 5. 字体系统 ==================== */
  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", "Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  --font-num: "Chakra Petch", "DIN Alternate", "Bahnschrift", "JetBrains Mono", ui-monospace, monospace;
  --font-mono: "JetBrains Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace;

  /* ==================== 6. 安全区与视口 ==================== */
  --safe-top: env(safe-area-inset-top, 0px);
  --safe-right: env(safe-area-inset-right, 0px);
  --safe-bottom: env(safe-area-inset-bottom, 0px);
  --safe-left: env(safe-area-inset-left, 0px);
}
```

---

## 三、字体与排版规范

### 3.1 Google Fonts 统一引入
每个展厅 `<head>` 必须包含以下声明：

```html
<meta name="color-scheme" content="dark" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" />
```

### 3.2 字体角色与纯透明高可读性铁律
- **中文叙述与界面标签**：`var(--font-sans)`，正文 `14px–14.5px`，行高 `1.6–1.65`。
- **工程数值、关卡序号、百分比、倒计时、遥测读数**：显式使用 `var(--font-num)` 或 `var(--font-mono)`，并开启 `font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1;`。
- **暗场光晕描边铁律**：所有 HUD 文字、标题、正文、遥测读数与按钮标签必须施加 `text-shadow: 0 1px 10px rgba(6, 8, 13, 0.88), 0 0 2px rgba(6, 8, 13, 0.95);`，确保在落基山亮黄昏天空或亮金属机身背景下依然锐利清晰。
- **最小字号铁律**：全站任意可见文本（含角标、快捷键、单位、图例、Kicker 以及**内联工程原理 SVG `<text>` 标注**）计算字号 **严格不得小于 `12px`**。
- **零 Emoji 铁律**：严禁在 HTML、CSS 或 JS 动态生成的 HUD 文本中使用任何 Emoji；所有图标统一使用 `1.5px–1.6px` 描边 SVG（`stroke="currentColor"`）。

---

## 四、几何与纯透明光学玻璃规范（瑞士直角工程美学）

1. **全场零圆角（`border-radius: 0`）**：所有顶栏容器、按钮、关卡胶囊、右侧讲解卡、部件检查卡、实时遥测条、底部控制 Dock、徽章、进度条、滑块轨道一律 `border-radius: 0`（唯一例外：`border-radius: 50%` 仅允许用于脉动圆点与 `<input type="range">` 滑块圆点）。
2. **去暗底、零双层叠加、无盒阴影**：
   - 外层 HUD 容器（顶栏、右侧讲解面板、底部遥测条、底部控制 Dock、左侧检查卡、驾驶 HUD）背景严格限制在 `rgba(20, 25, 24, 0.01)`–`rgba(20, 25, 24, 0.04)`（计算 alpha `≤ 0.05`），施加 `backdrop-filter: blur(18px) saturate(1.15); -webkit-backdrop-filter: blur(18px) saturate(1.15);` 与 `box-shadow: none`。
   - 内部子容器（关卡导航组、模式切换栏、参数格、故事块、原理图框、滑块卡）一律 `background: transparent; backdrop-filter: none;`，杜绝任何双层叠加变黑。
3. **精密结构线建立边界**：
   - 常规边框：`1px solid rgba(243, 244, 242, 0.16)`。
   - 顶部 `2px` 强结构线：右侧讲解卡顶部 `border-top: 2px solid #2EC4A6`；左侧部件检查卡与驾驶 HUD 顶部 `border-top: 2px solid #B48332`。
   - 故事区左侧 `3px` 黄铜竖条：亲子科普故事块统一 `border-left: 3px solid #B48332`，零暗底叠加。

---

## 五、按钮三态轻量化语义体系（V8.4）

| 按钮语义 | 典型场景 | 视觉规范（纯透明暗场） |
| :--- | :--- | :--- |
| **Primary（实心维里迪安绿）** | 点火发射、核心 CTA、拉响汽笛、主动作 | `background: #0F5C4D; color: #F3F4F2; border: 1px solid #2EC4A6;`（Hover `#0A4237`），突出唯一主操作 |
| **Secondary（纯透明无底色）** | `← 星图`、镜头预设、未选中关卡、工具钮、次级操作 | `background: transparent; color: #F3F4F2; border: 1px solid rgba(243, 244, 242, 0.16);`（Hover `rgba(46, 196, 166, 0.14)` 透绿反馈） |
| **Active（极透维里迪安光晕 + 黄铜点 + 绿底线）** | 当前选中关卡、当前机位镜头、已开启的音效/BGM/模式开关 | `background: rgba(15, 92, 77, 0.22); color: #F3F4F2; border: 1px solid rgba(46, 196, 166, 0.45); border-bottom: 2px solid #2EC4A6;`，序号/指示点采用黄铜提亮 `#D9A74A` |

---

## 六、无障碍与视口基线铁律

1. **全局键盘焦点环**：`:focus-visible { outline: 2px solid #2EC4A6 !important; outline-offset: 2px; }`。
2. **语义状态属性**：所有开关类按钮维护同步的 `aria-pressed="true|false"` 与 `aria-label`。
3. **触控热区铁律**：所有可交互按钮、链接触控区域 `min-width: 44px; min-height: 44px;`。
4. **现代动态视口与安全区**：全屏高度统一 `100dvh`，贴边定位叠加 `var(--safe-*)`；包含 `@media (prefers-reduced-motion: reduce)` 降级规则；严格执行 **零 TTS（`speechSynthesis === 0`）** 与 **零持续嗡鸣（`continuousDrones === 0`）**。

---

## 七、四端全分辨率布局骨架与防碰撞规范

全馆采用四页静态架构（`index.html` + `exhibits/{starship,saturn-v,big-boy-4014}.html`），覆盖四大核心分辨率断点：

### 7.1 桌面端（`1440×900`）与 iPad 横屏（`1024×768`，`> 900px`）
- **单行三段式瑞士顶栏**：`height: 52px; flex-wrap: nowrap;`（`≤ 60px`），左段 `← 星图` + 展品短标题，中段 5 关导航，右段紧凑工具栏。顶栏底缘与右侧故事卡顶缘（`top: calc(76px + var(--safe-top))`）严格保留 **`12px`** 间隙（下限 `≥ 8px`）。
- **iPad 横屏折叠（`≤ 1180px`）**：非激活关隐藏中文短名仅显示等宽序号 `1`–`5`，激活关保留中文短名，右侧故事卡收窄至 `328px`，保证 5 关全部完整可见、零裁切。
- **底部单一全宽防碰撞容器（`.bottom-hud-bar`）**：左侧遥测条（`flex: 0 0 auto`）与右侧控制 Dock（`flex: 0 1 auto; min-width: 0; overflow-x: auto;`）同行排布，水平重叠严格为 **`0px`**。
- **内联工程原理 SVG**：严禁旧版荧光蓝/荧光橙残留，统一使用暗场维里迪安亮绿 `#2EC4A6` + 暗场复古黄铜 `#D9A74A`，且 `<text>` 字号 `≥ 12px`。

### 7.2 窄屏与 iPad 竖屏（`768×1024`，`641px–900px`）
- **顶栏保持单行 `52px`**：隐藏副标与版本徽章，保留 `← 星图` + 紧凑标题 + 5 关按钮 + 右侧工具按钮，全部触控热区 `≥ 44×44px` 且零溢出。
- **统一底部可展开/收起光学抽屉**：
  - 全部子展厅在 `≤ 900px` 下将故事档案卡转换为底部抽屉：`left/right: calc(10px + var(--safe-*)); top: auto; bottom: calc(10px + var(--safe-bottom)); max-height: 56dvh; z-index: 32;`。
  - **展开态材质**：使用 `background: rgba(20, 25, 24, 0.16); backdrop-filter: blur(24px) saturate(1.2);`，保持通透光学玻璃质感而非实心黑块。
  - **默认收起态**：初始化时自动折叠并同步顶栏面板按钮 `aria-pressed="false"`，保证 3D 模型主体 100% 无遮挡呈现。
- **底部 HUD 纵向零碰撞堆叠**：`.bottom-hud-bar` 切换为 `flex-direction: column; align-items: stretch; gap: 8px; bottom: calc(10px + var(--safe-bottom));`，重叠面积严格为 `0px`。

### 7.3 手机竖屏（`390×844`，`≤ 640px`）
- **子展厅双层紧凑顶栏**：`height: auto; flex-wrap: wrap;`——第 1 行排布 `← 星图` 与右侧工具按钮，第 2 行全宽等分排布 5 关按钮 `1–5`，全部满足 `≥ 44×44px` 且零水平裁切（`docOverflowX === 0`）。
- **主馆首页手机端适配**：`#left-drawer` 展品名录默认收起，底部 `.operation-console` 保留极简操作条。
- **多层级驾驶 HUD 动态避让（Big Boy 4014 第 5 关 `#drive-hud`）**：动态测量 `.bottom-hud-bar` 实际高度并设置 `bottom = calc(height + 20px + var(--safe-bottom))`，恒定 `0px` 碰撞。

---

## 八、后续新展厅接入验收清单（协和客机 / ISS / 核动力航母）

新展厅上线前必须通过本地 HTTP 服务 + 无头 Chromium 自动化与目视全量验收：
- [ ] `node --check` 全部内联脚本 `SYNTAX_OK`
- [ ] 四页双向路由闭环实测（`index.html → exhibits/<new>.html → ← 星图 → index.html`）：HTTP 404 `=== 0`、`console.error === 0`、`pageerror === 0`
- [ ] `speechSynthesis === 0`、`continuousDrones === 0`
- [ ] **纯透明光学毛玻璃实测**：主面板、顶栏、遥测条、底栏计算样式 `backgroundColor` alpha 均 `≤ 0.05`（彻底杜绝 `0.78/0.90` 实色暗底残留），且具备 `backdrop-filter: blur(18px) saturate(1.15)` 与暗场 `text-shadow`
- [ ] 全页面任意可见文本（含内联 SVG `<text>`）`fontSize < 12px` 数量 `=== 0`
- [ ] 全页面可见文本 Emoji 数量 `=== 0`、内联 SVG 旧色残留 `=== 0`
- [ ] 全站 `:focus-visible` 生效、开关类按钮 `aria-pressed` 完整、可见按钮 `< 44×44px` 数量 `=== 0`
- [ ] 桌面 `1440×900` 与 iPad 横屏 `1024×768` 截图目视验收：顶栏与右侧故事卡完全透出背后的暖色天空/太空与 3D 轮廓，模型经过下方时呈现柔和毛玻璃模糊，文字清晰锐利、零重叠

---

## V9.0 / v7 发布包（V5.0 五展厅全馆里程碑 · 2026-12-12）

- **全馆规模**：5 座正式开放 3D 实景互动展厅（`Big Boy 4014`、`Saturn V`、`SpaceX Starship`、`国际空间站 ISS V5.0`、`山东舰航母 CV-17 V5.0`）+ 1 座规划蓝图（`协和超音速客机 Concorde`），根目录干净 10 文件结构。
- **首页双展品转正**：原「核动力航母」蓝图槽位正式替换为 **山东舰航母 CV-17（2019 · 深蓝海洋）**，**国际空间站 ISS（1998 · 航天探索）** 同步转正；两座微缩展台全面升级为高精细全彩 PBR 材质 + Direction B 悬浮石材台基 + 首页「结构透视（Exploded View）」轴向/垂直分层拆解动画 + 翠绿 Primary CTA「进入 3D 互动展厅」。
- **分类筛选扩展**：主馆左侧名录采用 5 标签单行等宽筛选（`全部 / 航天 / 轨道 / 海洋 / 蓝图`），满足 `≥44×44px` 触控热区且零换行溢出。
- **端到端质量门禁**：全站 6 页 × 4 视口（`1440×900`、`1024×768`、`768×1024`、`390×844`，共 24 组）通过本地 HTTP + Headless Chromium 真实渲染验证与人工视觉复审。

---
## 附录 · 山东舰 CV-17 V6.0 Cinematic 模型与视觉管线基准
- **严格遵循 V8.4 Cardless Pure Optical Glass 铁律**：所有外层 HUD 保持 `alpha = 0.01`（`<=900px` 展开抽屉 `0.16`）、`backdrop-filter: blur(18px) saturate(1.15)`、`0px` 直角几何、`Chakra Petch` + `JetBrains Mono`、`>=12px` 字号、`0` Emoji、`0` TTS、`0` `continuousDrones`。
- **3D 材质与光照基准**：使用 `PMREMGenerator` 程序化海天 HDR 环境贴图驱动舰体金属、烧蚀钛合金尾喷口、气泡座舱与双层舰桥玻璃反射；舰载机与航母本体全面采用多截面放样、`LatheGeometry` 与 `ExtrudeGeometry` 雕塑化几何，杜绝粗糙方块拼装。

---
## 附录二 · V9.0 电影级三连升级里程碑（星舰 V7.0 + 山东舰 V6.0 + 国际空间站 V6.0 · 2026-12）
- **三展厅电影级视觉管线全面齐平**：
  - **SpaceX 星舰（`exhibits/starship.html` · V7.0）**：程序化海滨 HDR 天空 + `PMREMGenerator`、Boca Chica 海岸地形与海面 Shader、4 座塔架探照灯体积光锥、双层水幕降噪特效。
  - **山东舰航母 CV-17（`exhibits/shandong-cv17.html` · V6.0）**：雕塑级歼-15 与航母放样船体、4096 PBR 飞行甲板、海天 HDR `PMREMGenerator` 反射与舰艏劈浪水雾。
  - **国际空间站 ISS（`exhibits/iss.html` · V6.0）**：镂空主桁架、黄铜 SARJ、8 翼琥珀金帆板、6 组折扇散热器、七窗穹顶舱、`LatheGeometry` 龙飞船与电影级近地轨道大气辉光。
- **首页 `index.html` 微缩展台同步升级**：山东舰 CV-17 与国际空间站 ISS 两大微缩雕塑均升级至 V6.0 高精度标准，与土星五号、星舰、大男孩 4014 及协和蓝图共同维持 V8.4 Direction B 悬浮石材台基与结构透视动画统一体验。
- **V8.4 铁律零退化**：全站 6 页 × 4 视口（24/24）持续满足 `alpha = 0.01`（`<=900px` 展开抽屉 `0.16`）、`0px` 直角几何、`>=12px` 字号、`0` Emoji、`0` TTS、`0` `continuousDrones` 与 `0px` HUD 重叠。

---

## V11 首页专项升级规范（2026-12-13）

- **纯光学毛玻璃铁律（首页同步零白底）**：首页 `#left-drawer`、`#right-card`、`.highlight-box`、`.part-callout`、`#callout-badge` 与底栏 `.operation-console` 严禁出现实体白/米色底色、圆角或阴影；统一采用 `background: rgba(243, 244, 242, 0.01)`、`backdrop-filter: blur(20px) saturate(1.12)`、`border-radius: 0`、`box-shadow: none` 与 `text-shadow: 0 1px 10px rgba(243, 244, 242, 0.92), 0 0 2px rgba(243, 244, 242, 0.98)`。
- **容器安全区与 3D 标牌钳制**：桌面端侧栏统一 `padding: 20px 22px`、`top: 84px`、`bottom: 110px`、`left/right: 24px`（与顶栏、底栏保持 `0px` 重叠）；3D 工程标牌投影按真实 `getBoundingClientRect()` 动态避让展开侧栏与视口边缘（`>=24px` 安全边距）。
- **五层雕塑级建筑石材金属台基**：所有展品台基由（1）玄武岩内收底脚 + 暗藏翡翠绿阴影缝灯带、（2）2048px 洞石/石灰岩多层倒角鼓身、（3）360° 方位刻度拉丝黄铜外圈 + 4 组 CNC 夹具螺栓、（4）汉白玉工程标尺顶盘 + Contact AO、（5）双面倾斜拉丝黄铜展品铭牌构成。
- **首页科幻脉冲交响配乐（`SciFiObservatoryPulseV11`）**：4 层纯 Web Audio 有限包络合成器，融合列车展厅旋律推进力与科幻模拟合成质感，严格 `speechSynthesis = 0`、`continuousDrones = 0`。


## V17.1 底部居中与按钮主次分级强制规范（全展品铁律）

1. **底部控制条全场景居中**：所有子展品 `.bottom-hud-bar` 必须水平居中排布（`justify-content: center; align-items: center;`），取消左右撑开布局，确保电影机位切换条、爆炸透视滑块与复位按钮在画面底部视觉居中。
2. **全系按钮零边框**：所有按钮（顶栏关卡、光影切换、底部机位、右侧面板交互按钮及主按钮）一律 `border: none; box-shadow: none; border-radius: 0;`，仅保留键盘无障碍 `:focus-visible` 外轮廓。
3. **二级按钮（关卡内全部交互操作）**：所有关卡内部交互（尺度对比、汽笛/音效试听、炉火升温、风洞/涂装/轮胎切换、机鼻下垂、加力点火、过山车/航速切换、爆炸快捷拆解等）一律采用 **无边框二级小绿按钮**——常态 `rgba(46, 196, 166, 0.14)` 半透翡翠微底 + `#D8F5EE` 文字，悬停 `rgba(46, 196, 166, 0.24)`，激活态 `rgba(46, 196, 166, 0.32)` + 纯白加粗文字，绝不加边框线。
4. **一级主按钮（右侧面板最底部唯一实心主 CTA）**：每个展品右侧面板最底部固定放置唯一一个 **不透明实心主绿色按钮**（`background: #0F5C4D`，悬停 `#147562`，纯白加粗文字，无边框），用于推进流程：
   - 第 1–4 关自动显示 **「进入<下一关名称>」**（如在「钢铁巨兽」显示「进入高压锅炉」，在「高压锅炉」显示「进入连杆芭蕾」）；
   - 第 5 关（最终关）自动显示 **「重温第 1 关 · <第 1 关名称>」**，点击直接跳转对应关卡并与顶栏实时双向同步。


## V19 全站统一共享外壳与全端响应式升级（Cinema Flagship + 9 座实景展厅）

- **零构建共享核心层（`shared/`）**：抽出 `shared/museum-tokens.css`、`shared/museum-home.css`、`shared/museum-shell.css`、`shared/museum-nav.js`、`shared/museum-shell.js`，在不破坏既有 Cinema Flagship 3D PBR、`InstancedMesh`、星舰再入等离子体热修与 V18.1 右栏底部「进入下一关」实心主绿 CTA（`#0F5C4D`）的前提下，实现 10 页面交互与视觉 100% 统一。
- **全透明零边框烟熏光学语言**：严格坚持全站 `border: none` / `border-radius: 0` / `box-shadow: none`；按钮采用通用烟熏光学面纱（`rgba(24,34,32,0.46)`）+ `::after` 2px 祖母绿激活指示条 + 实心主绿 CTA，在强日落与纯黑深空背景下均清晰可辨。
- **统一品牌与快捷切馆（无印章打扰）**：全站统一双语矢量馆标 `给右右的科学馆 · YOUYOU 3D MUSEUM`，点击展厅左上角即可弹出全馆 9 展厅 + 主馆快捷切换器（`▾`）；延续 V18.1 决定彻底隐藏全部探索印章、进度徽章与部署按钮。
- **9 号展厅入馆与全馆功能补齐**：正式合入 `exhibits/offroad-pickup.html`（越野皮卡演进史，首页新增 3D 雕塑与「陆地」分类筛选）；补齐 `starship.html` 有限包络深空 BGM、`saturn-v.html` 阿波罗三态光影切换，以及 9 展厅一致的底部下一关主按钮。
- **桌面 / iPad / 手机全端零遮挡**：单调断点体系（`1280 / 1179 / 900 / 640 / max-height: 500px`），首页移动端单手底部条 `#ym-mobile-bar`，展厅移动端 5 等分大触控关卡格、底部抽屉与底栏互斥（`body.ym-drawer-open`）、固定右侧「透视/复位」按钮与 44px 透视弹层、横屏右侧滑屉。
