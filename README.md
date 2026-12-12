# 给右右的 3D Science Museum（GitHub Pages 发布包 v2）

一套开箱即用、针对桌面端与 iPad Safari 深度适配的 3D 互动工程科学馆静态站点，无需构建工具即可直接托管于 GitHub Pages。

## 目录结构

```text
.
├── .nojekyll                   # 禁用 GitHub Pages 默认 Jekyll 构建
├── README.md                   # 部署与扩展说明
├── index.html                  # 给右右的 3D Science Museum 主馆星图（V6 Brand Edition）
├── exhibits.json               # 展品元数据配置（新增展厅入口）
└── exhibits/
    ├── big-boy-4014.html       # Big Boy 4014 大男孩蒸汽机车（V6.3 BGM）
    ├── saturn-v.html           # Saturn V 土星五号登月史诗（V6.1 BGM）
    └── starship.html           # SpaceX 星舰 Block 2（V6.3 Museum）
```

## GitHub Pages 快速部署步骤

1. 在 GitHub 创建一个新仓库（例如 `youyou-3d-science-museum`），并将本发布包解压后的全部文件上传至仓库根目录（包含 `.nojekyll` 隐藏文件）。
2. 进入仓库的 **Settings → Pages**。
3. 在 **Build and deployment → Source** 中选择 **Deploy from a branch**。
4. 分支选择 **`main`**，目录选择 **`/ (root)`**，点击 **Save**。
5. 等待约 1–2 分钟，即可通过 `https://<你的用户名>.github.io/<仓库名>/` 访问。
6. 在 iPad Safari 打开后，点击分享按钮选择 **「添加到主屏幕」**，即可全屏无地址栏沉浸体验。

## 如何通过 `exhibits.json` 扩展更多 3D 展厅

1. 将新的单文件 3D 展厅 HTML 放入 `exhibits/` 目录（例如 `exhibits/concorde.html`），建议在左上角保留 `← 星图` 返回按钮（指向 `../index.html`）。
2. 打开根目录的 `exhibits.json`，在 `exhibits` 数组中：
   - 若激活已有规划展品（如 `concorde`、`iss`、`nuclear-carrier`），将其 `status` 从 `"blueprint"` 改为 `"live"`，并确认 `url` 与文件名一致（如 `"./exhibits/concorde.html"`）。
   - 若新增全新展品，参照现有条目新增对象，填写 `id`、`name`、`era`、`category`、`status: "live"`、`url` 与介绍文案即可。
3. 推送更新至 GitHub 后，主馆星图将自动加载并开放新展厅入口。
