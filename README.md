# GameDevXLib

Shuyang Xing 的 Unreal Engine 与游戏设计档案馆。通过三维档案终端探索资料，通过静态文章直达代码、案例及一手来源。

[在线档案馆](https://x-believer.github.io/GameDevXLib/) · [检索资料](https://x-believer.github.io/GameDevXLib/library/) · [GAS 面试自测](https://x-believer.github.io/GameDevXLib/interview/) · [版本节点](docs/milestones.md) · [内容标准](docs/editorial.md) · [来源与署名](NOTICES.md)

[GDC 年鉴](https://x-believer.github.io/GameDevXLib/gdc/) 按实际举办年份汇总资料。每场精读都有单独地址和原始来源；[材料核读清单](docs/gdc-materials.md) 记录录像转录、作者讲稿、讲义及仍待核查的范围。

首页是全屏实时三维终端。接入页可播放开场，或直接选择[轻量目录](https://x-believer.github.io/GameDevXLib/browse/)和[研读路线](https://x-believer.github.io/GameDevXLib/trails/)。档案盒里的条目对应站内文章，研究记录可以直达引用段落。

![GameDevXLib 有声与静音入口及原创档案盒拆解图](docs/screenshots/home-v2/entry-audio-v21.jpg)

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

从干净的 `main` 推送源码后，执行 `npm run publish:pages`。命令重建站点、校验每条站内路径、将经过验证的静态输出提交到 `gh-pages`，然后由 GitHub Pages 发布。临时发布检出位于项目自己的 `.pages-publish/`，跟随项目所在磁盘。

每篇资料放在 `content/notes/<slug>.md`。沿用稳定 slug，更新来源和阅读状态。代码与内容分开提交，经构建与主要交互检查后合并到 main；里程碑用带注释标签记录，可通过标签对照或恢复。
