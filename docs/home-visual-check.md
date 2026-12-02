# v2.0 首页终端画面对照

本页留存 v2.0 的复现基线，方便回看授权场景和相机如何接入。后续版本沿用这份测量检查材质可读性、动作节奏和指向反馈。入口、欢迎画面和读者展开的档案继续按 GameDevXLib 的内容独立设计。

左侧是固定版本的 RhineLabUI 通过 Vite 5 开发服务器运行的页面，右侧是 GameDevXLib 的静态生产构建。两端使用同一台机器上的 Edge 158、1600 × 900 CSS 像素、DPR 1、深色主题与高画质。截取的是正在运行的 DOM、SVG 和 Three.js 场景。每一侧的原图宽 1600 像素，对照图中缩至 800 像素。[上游版本 12cc5e4013ac](https://github.com/LBEILC/RhineLabUI/tree/12cc5e4013ac)

[首次访问入口](screenshots/home-v2/home-entry.jpg) 使用原创拆解工程图，并列出 Shuyang Xing 的署名、轻量目录和研读路线。[阵列全尺寸截图](screenshots/home-v2/home-archive.jpg) 展示选中《Portal》研读档案的画面，点按纸卡可展开摘要、章节链接和全文入口。

| 场景 | 终端内部秒数 | 对应原片秒数 / 帧号 | 观察点 |
| --- | --- | --- | --- |
| [标识与身份认证](screenshots/home-v2/compare-logo.jpg) | 7.00 | 12.00 / 300 | 标识落点、品牌栏与正在输入的身份信息 |
| [扫描](screenshots/home-v2/compare-scan.jpg) | 15.30 | 20.30 / 507 | 扫描图层、中心点和认证栏 |
| [欢迎页](screenshots/home-v2/compare-welcome.jpg) | 19.60 | 24.60 / 615 | 欢迎面板与品牌字标的布局 |
| [可操作阵列](screenshots/home-v2/compare-archive.jpg) | 已进入阵列 | 自由浏览 | 第三列第一项、五个通用界面元素及本站阅读卡 |

三个动画采样点均命中相同的源片帧号及阶段。共测量 15 个元素边界，其中 12 组的横坐标、纵坐标、宽度及高度在记录精度（0.01 CSS 像素）内相同。本站认证文字框在相同起点处宽 2.12 像素、高 0.63 像素。阵列编号栏窄 0.55 像素。独立设计的阅读卡向右移动 29.26 像素、向上移动 32.50 像素，宽度缩小 191.67 像素、高度增加 9.38 像素。

阵列对照从两端相同的格位出发（零起算 `lane=2, row=12`），抽取结束且相机连续六次采样收敛后截图。此次相机三个坐标的最大偏差为 0.0023 场景单位，垂直视场角相差约 0.00014°，两侧均有 98 次绘制调用。回归门槛分别为 0.03 场景单位和 0.01°。定点采样用于检查布局与镜头，实际交互帧率需单独测量。

## 复现

分别运行上游 Vite 预览与本站生产预览。本站先执行 `npm run build` 生成全文索引。以下命令在项目根目录执行，本次使用 Playwright Core 1.65.2。通过命令参数或环境变量 `PLAYWRIGHT_MODULE` 指定已安装的模块，用 `--edge` 或 `EDGE_PATH` 指定浏览器。浏览器配置档与原始测量写到 `--artifacts` 指定的位置。

```powershell
node scripts/check-rhine-home.mjs --mode all `
  --site http://127.0.0.1:4381/GameDevXLib/ `
  --reference http://127.0.0.1:4382/ `
  --playwright 'E:/path/to/node_modules/playwright-core' `
  --artifacts 'E:/path/to/qa/home-v2' `
  --screenshots 'docs/screenshots/home-v2'
```

`--mode compare` 采集两端的画面、检查锚点并输出对照图。`--mode entry` 单独拍摄首次访问入口。`--mode smoke` 检查使用流程。此次生产预览验证覆盖全部 52 篇正文地址、章节与摘要段落锚点，以及多词检索、研读路线、共享收藏、模型磨砂与拆解、Pagefind。在 390 × 844 的触摸视口中，从首次入口进入阵列、点开阅读卡、返回及搜索均已通过。禁用 WebGL 后可进入轻量目录，禁用 JavaScript 后也可从首页进入目录并打开正文。
