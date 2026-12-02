# GameDevXLib

Shuyang Xing 的 Unreal Engine 与游戏设计档案馆。通过三维档案终端探索资料，通过静态文章直达代码、案例及一手来源。

[在线档案馆](https://x-believer.github.io/GameDevXLib/) · [检索资料](https://x-believer.github.io/GameDevXLib/library/) · [GAS 面试自测](https://x-believer.github.io/GameDevXLib/interview/) · [版本节点](docs/milestones.md) · [内容标准](docs/editorial.md) · [来源与署名](NOTICES.md)

[GDC 年鉴](https://x-believer.github.io/GameDevXLib/gdc/) 收录 2003–2026 连续 24 个大会年份。每场精读都有单独地址和原始来源；[材料核读清单](docs/gdc-materials.md) 记录录像转录、作者讲稿、讲义及仍待核查的范围。[会议访谈](https://x-believer.github.io/GameDevXLib/gdc/#interviews)列有受访者、采访原文和对应导读。[查看年份索引](docs/screenshots/conference-v27/yearbook-desktop.jpg)

首页是一张可以操作的薄墙实验图。先选端点、中点或连续扫掠，再播放一次或单步推进，观察半径 1 cm 的球在哪里停下。实验支持键盘和触摸，关闭 JavaScript 也能读数。选择有声或静音会进入三维档案，也可直接打开[轻量目录](https://x-believer.github.io/GameDevXLib/browse/)和[研读路线](https://x-believer.github.io/GameDevXLib/trails/)。档案盒里的条目对应站内文章，研究记录可以直达引用段落。

![GameDevXLib 首屏，左侧为个人档案入口，右侧为连续扫掠的最后一帧，分别标出球心与触点](docs/screenshots/entry-v32/desktop.jpg)

[手机竖屏逐帧观察](docs/screenshots/entry-v32/phone.jpg) · [高对比度](docs/screenshots/entry-v32/contrast.jpg) · [手机横屏](docs/screenshots/entry-v28/landscape.jpg) · [带有栏目刻线的档案盒](docs/screenshots/entry-v26/cassette.jpg)

[实验台：四个网页练习、六份 UE 复现实验](https://x-believer.github.io/GameDevXLib/labs/) · [动手比较治疗范围](https://x-believer.github.io/GameDevXLib/labs/grid-circle/) · [查看 Windows 阴影对照与 UE 复现工程](https://x-believer.github.io/GameDevXLib/notes/gdc-2021-alpha-point/)

[分类目录实图](docs/screenshots/reading-v30/categories-desktop.jpg) · [三维选读卡](docs/screenshots/reading-v30/reader-desktop.jpg) · [320 px 选读卡](docs/screenshots/reading-v30/reader-320.jpg)

[新版三维资料架](docs/screenshots/conference-v27/shelf-desktop.jpg) · [手机选栏效果](docs/screenshots/conference-v27/shelf-mobile.jpg) · [同镜头前后对照](docs/screenshots/conference-v27/shelf-comparison.jpg)

[桌面书脊索引](docs/screenshots/shelf-v25/desktop.jpg) · [手机书脊索引](docs/screenshots/shelf-v25/mobile.jpg) · [桌面文章预览](docs/screenshots/reader-v22/desktop.jpg) · [手机文章预览](docs/screenshots/reader-v22/mobile.jpg) · [v2.0 与参考版本的画面对照](docs/home-visual-check.md)

[原创欢迎片头](docs/screenshots/field-guide/welcome-desktop.png) · [轻量资料目录](docs/screenshots/field-guide/directory-desktop.jpg)

## 本地开发

使用 Node.js 22 与 npm，在仓库根目录执行：

```sh
npm ci
npm run build
npm run preview
```

打开终端显示的本机地址，加上 `/GameDevXLib/`。构建同时生成文章和中文 Pagefind 索引。首页、资料库和文章共享同一个项目路径。

## 维护方式

从干净的 `main` 推送源码后，执行 `npm run publish:pages`。命令重建站点、校验每条站内路径、将经过验证的静态输出提交到 `gh-pages`，然后由 GitHub Pages 发布。Git 对象缓存在项目内的 `.pages-publish/objects.git/`。每次生成独立临时索引，并通过常规快进推送接续已公布的版本。失败时诊断留在本次临时目录。

每篇资料放在 `content/notes/<slug>.md`。沿用稳定 slug，更新来源和阅读状态。代码与内容分开提交，经构建与主要交互检查后合并到 main；里程碑用带注释标签记录，可通过标签对照或恢复。
