# GameDevXLib 内容维护

本指南供接手仓库的智能体使用。GameDevXLib 是 Shuyang Xing 的 Unreal Engine 与游戏设计档案馆。网站由 Astro 生成，Pagefind 提供浏览器端全文搜索，发布入口是 GitHub Pages。开发、预览和缓存优先放在 E 盘。

## 添加或修改档案

使用 Gemini 重写已有文章时，按 [Gemini 档案翻新流程](docs/gemini-archive-workflow.md) 建立可复用的 DevTools 会话，并逐篇核对后覆盖原档。

按档案类型采用 [GameDevXLib 写作指南](docs/writing-style.md)。先在开头交代读者理解正文需要的背景，再用一个操作、场景或日志把概念讲清楚。

1. 先核对一手来源及技术版本。UE 知识点优先用 Epic 官方文档、项目源码或已明确记录的实验。源码链接尽量固定提交和行号。GDC 文章写清看过的材料范围，保留演讲者、年份和关键观点的时间点。项目推演、浏览器验证和 UE 实测使用各自对应的表述。
2. 中文正文放在 `content/notes/<slug>.md`，英文正文放在 `content/en-notes/<slug>.md`。两版文件名一致，标题和正文都译成目标语言。对应章节和可独立链接的段落保持一致的顺序。已有档案应沿用原来的 slug，避免损坏公开链接、搜索返回和阅读记录。
3. 参考同类文章的首部元数据。`title`、`subtitle`、`kind`、`group`、`categories`、`status` 和 `sources` 是必需项。`categories` 使用 `src/lib/catalog.js` 定义的 ID。`kind` 使用 `src/lib/rhine-catalog.js` 已映射的文章类型。两个语言版本共用 `kind`、`group`、`status` 的内部值。已有英文界面词条集中在 `src/lib/ui-english.json`。
4. `sources` 至少写一条可公开访问的原始来源。`sourceAuthors`、`speakers`、`interviewees` 按角色填写。`related` 引用已存在的档案 slug。技术代码保留必要节选，注明版本与许可，并用注释解释关键行为。UE 面试情景题可用 `interviewScenario` 先展示问题，正文依次解释知识点、参考回答和追问。
5. 场景图和实验资源放在 `public/labs/` 下对应主题目录。Markdown 可写 `/labs/topic/diagram.svg`，构建会生成正确的站点路径。图片配简洁替代文字，图表同时在正文里说明结论。配图、代码、附件都要能追溯来源。

例如，一篇未来的个人作品档案可沿用现有的项目类型。将示例来源改成实际公开项目后再发布。

```yaml
---
title: "作品标题"
subtitle: "说明玩家体验和这篇档案读到的内容"
kind: "项目索引"
group: "作品集"
categories: ["portfolio", "source"]
status: "仓库索引"
sourceAuthors: ["Shuyang Xing"]
sources:
  - label: "项目仓库"
    url: "https://github.com/X-Believer"
---
```

含 `portfolio` 的双语档案会进入「作品集」磁带列，同步更新作品计数。空作品集显示目录磁带，尚未发布作品时计数保持为零。分类里的详情仍可通过三维档案与全文检索打开。作品页正文可以写设计目标、本人负责的部分、关键实现和迭代结果，并链接公开演示或代码。

## 游戏鉴赏

按 TGA 颁奖年份使用 `tga-<year>-<game>` 作为双语档案的共同 slug，设置 `kind: "游戏鉴赏"`、`group: "TGA 提名档案"`、`status: "机制与评论"` 和 `categories: ["game-appreciation", "design"]`。填写两版的 `year` 和 `award: { name, winner }`，英文版翻译奖项名称。获奖记录应在公布后更新，入围时只标为提名。为每篇提供三条不同的来源，依次为提名记录、游戏报道或开发者访谈、独立评论。

开篇说明玩家角色、目标和一轮基本玩法。机制分析要能跟着一个具体场景读下去，再讨论设计价值、限制和产业观察。原创机制图遵循深蓝站内图式，压缩 WebP 放在 `public/labs/game-appreciation/`，声明尺寸并延迟加载，单图限制 55 KB。确有公开编辑转载许可的实机截图库放在 `public/labs/game-screenshots/`，正文标明发布方、权限页和画面中要观察的内容，仅按许可压缩。其他高清图库提供原站入口。游戏开发者录像登记在 `src/lib/screenings.json`，使用统一播放器。运行 `node scripts/check-game-appreciation.mjs` 核对两版资源、来源与索引。

## GDC 录像与字幕

在 `src/lib/screenings.json` 的 `pages` 中用文章 slug 关联 YouTube 视频 ID，再在 `videos` 中按相邻条目填写原始视频信息。同一录像可被多个档案引用。GDC 年鉴从带年份的 GDC 档案自动收录这些录像，按视频 ID 去重，优先链接专题档案。核对讲者、上传方、总时长、时间点及嵌入权限。页面使用现有 `VideoSource.astro` 组件，加载录像时会暂停阅读配乐。原讲稿、课程字幕或录音可用作核读依据，公开档案应能用自己的分析独立阅读。

## 音乐与授权信息

| 内容 | 修改位置与验证方式 |
| --- | --- |
| Spotify 选曲 | 在 `src/lib/soundtrack-catalog.json` 的游戏分组中登记三首原版曲目、Spotify 22 位 ID、正式曲名和艺人。在 `src/lib/soundtrack-notes.js` 登记双语导听、必要的本地化曲名及已核对的专辑入口。打开官方专辑和独立嵌入检查曲名、播放键和状态，再验证站内的重新载入操作。 |
| 预设音乐 | 在 `src/lib/open-soundtrack.ts` 登记稳定 ID、曲名、艺人、原始来源及许可。Kevin MacLeod 的曲目同时使用 `src/lib/reading-soundtrack.json` 管理 ISRC。将完整录音放入 `public/soundtracks/<id>.mp3`，在 `public/soundtracks/CREDITS.md` 列逐曲来源、许可和转码改动，并同步 `NOTICES.md`。阅读选曲优先轻钢琴、拨弦、细节较少的器乐和低动态氛围音乐。 |
| 默认背景音乐 | 现有三轨在 `public/rhine/audio/`，混音和循环由 `src/rhine/audio.ts` 管理。核对三轨同步、循环边界、总线音量和页面切换。上游署名见 `NOTICES.md` 与 `public/rhine/licenses/`。 |
| 播放器界面与循环 | `src/pages/music.astro` 定义曲库，`src/lib/music-shell.js` 负责站内切换和本地收藏，`src/lib/spotify-player.js` 处理 Spotify 嵌入事件。收藏键使用来源和曲目 ID，避免曲名变化影响收藏。回归覆盖两种来源的收藏、循环、切歌、静音、页面续播和 GDC 录像暂停。 |

Spotify 曲目保留平台原页。曲目及分享歌单的实际可播范围要在浏览器核对；测试替身可以验证站内逻辑，真实嵌入用于核对平台卡片。使用外链时记录来源及发行方。私人网盘材料、凭据和原始音视频与发布文件分别管理。

## 小游戏

小游戏各占一个磁带槽位。打开游戏磁带的速览即加载玩法模块。宽屏保留左侧三维磁带，在右侧速览并排显示玩法和经典介绍。速览宽度不足时，玩法占满一栏，介绍和会话按钮移到下方，可在速览内滚动查看。画布的玩法控制条位于速览下方，在滚动时留在原位。退出速览应释放游戏会话。栏目中的经典游戏名称、本站玩法名、双语介绍、来源链接、按钮和数量来自 `src/lib/arcade-catalog.js`。画布玩法位于 `src/rhine/arcade-games.js`，卡牌与面板位于 `src/rhine/arcade.js`。先对照原作一手资料确认核心规则，采用原创关卡与图形，沿用深蓝和金色。长按动作在目录登记为 `holdActions`，画布模型通过 `release` 结束持有状态。检查键盘、触屏、暂停、退出以及窗口失焦，确认帧循环和计时器正确释放。运行 `scripts/check-arcade-rules.mjs` 和 `scripts/check-arcade.mjs` 验证核心规则、入口、关闭恢复和语言。

单人桥牌的牌局逻辑位于 `src/rhine/bridge-rules.js`，界面和电脑节奏位于 `src/rhine/arcade-bridge.js`。叫牌策略使用电脑自己的手牌和公开叫牌历史。检查四家不叫、首叫定约花色、明手亮牌、必须跟牌、加倍和局况计分，运行 `node scripts/check-bridge-rules.mjs`。

## 构建与发布核对

```powershell
npm ci
npm run build
node scripts/check-site.mjs
```

- 使用 Node.js 20.19+ 或与仓库依赖兼容的更新版本，安装前看 `package-lock.json`。需要单独放置下载缓存时，可以给 `npm ci` 传入 E 盘上的 `--cache` 路径。
- `npm run build` 依次构建中文、英文、三维档案 JSON 和 Pagefind。用 `check-site.mjs` 核对双语数量、锚点、公共资源及索引。用 `npm run preview` 启动本地静态站点，按终端显示的地址打开 `/GameDevXLib/`。修改档案后用中文和英文各搜索一次具体标题或源码符号，确认结果能打开对应正文。
- 修改音乐时，在可访问的本地静态构建上运行 `node scripts/check-music-toolbar.mjs --site <网址> --playwright <playwright-core 路径> --width 320 --bilingual`。当前曲库的预期 Spotify 数量可用 `--tracks` 传入。需要额外检查真实 Spotify 卡片时加 `--live`。
- 修改阅读页时，在同一预览上运行 `node scripts/check-reader-annotations.mjs --site <网址> --playwright <playwright-core 路径>`。批注按语言和档案 slug 保存于浏览器。正文修改后，仍能找到原文及其上下文时会恢复定位。
- 阅读页导航、书签和批注共用固定顶栏。修改后运行 `scripts/check-article-outline.mjs`，覆盖正文滚动、目录跳转、手持设备横屏和底部曲栏。顶栏高度由布局测量，滚动容器保留相应锚点间距。
- 算法题解用 `leetcode-<题号>`，游戏算法用 `game-algorithm-<slug>`，分别建立中英文同名 Markdown 并标为 `algorithms`。两套官方题单的归属、难度与顺序在 `src/lib/algorithm-plans.json`。力扣题解使用本站独立编写的 C++17，复述题意并链接原题。两版实现一致，分别用中文和英文注释状态、关键转移和边界，正文交代复杂度并带读者走完一个具体用例。用例写入 `scripts/leetcode-cases.json`，运行 `node scripts/check-leetcode.mjs` 从正文提取、编译并运行代码。游戏算法给出使用场景、可解释的伪代码和复验方法。运行 `node scripts/check-site.mjs` 核对双语页面、题单覆盖和搜索归类。
- 寻路实验的算法与地图样例在 `src/lib/pathfinding-search.js`，同一个 `PathfindingLab.astro` 用于独立实验页和相关档案。比较模式共享地图与步数，编辑地图会暂停并清除旧搜索。运行 `node scripts/check-pathfinding.mjs` 校验加权图的正确性，可追加 `--site <网址> --playwright <playwright-core 路径>` 检查三栏同步、变速播放、触控和键盘。
- 初始页机制推演登记在 `src/lib/study-scenes.js` 和 `src/lib/study-mechanisms.js`。为每个条目提供独立 ID、双语标题和条件、相关档案 slug，并按步生成 SVG 与说明。图形共用 `study-drawing.js` 的坐标系，可移动物体只在相邻步骤之间过渡。用 `node scripts/check-entry-studies.mjs` 检查数量、双语结果和段落入口，可追加 `--site <网址> --playwright <playwright-core 路径>` 验证随机起始、循环切换、减少动画及手机横竖屏。
- 力扣执行回放从本站编译后运行的用例采样。调整题解代码或行号后，在装有支持 Python 的 GDB 的环境运行 `node scripts/check-leetcode.mjs --record src/lib/leetcode-traces.json`，再用 `node scripts/check-algorithm-replays.mjs` 校验两版代码行号、覆盖和录制指纹。游戏算法图解写在 `src/lib/game-algorithm-traces.js`，用简化例子说明每次状态转移，图解文字成对填写。
- 自定义力扣用例登记在 `src/lib/leetcode-custom-cases.js`，输入范围和题目约束写在 `src/lib/leetcode-custom-input.js`。修改已支持的题解或新增题目时，用 WASI SDK 30 的 Clang 运行 `node scripts/build-leetcode-wasm.mjs --compiler <clang++ 路径> --work <临时目录>`，提交生成的 `public/labs/leetcode-custom.wasm` 和 `src/lib/leetcode-custom-manifest.json`。通过 `node scripts/check-leetcode-custom.mjs` 验证默认结果和双语代码行号，可追加 `--site <网址> --playwright <playwright-core 路径>` 验证输入、步进和移动排版。输入仅由浏览器 Worker 处理，长用例在整个执行过程抽样。题解中的整数边界、数组形状及字符集约束须先由验证器保证。[WASI SDK 30](https://github.com/WebAssembly/wasi-sdk/releases/tag/wasi-sdk-30)
- 全站偏好统一经由 `src/lib/site-settings.ts` 读写和订阅。调整音量、音效开关或动画时，用阅读页和音乐工具栏的回归分别验证静态页面，以及保留磁带会话时的即时同步。
- `src/lib/settings-controls.ts` 负责更新共用表单控件。磁带页专属的画质和工作台设置由终端维护，模板在 `src/rhine/terminal-settings.ts`。`src/lib/music-reader.js` 管理播放器内文章的地址、历史和焦点，播放状态由 `music-shell.js` 管理。源码注释用英文说明时序、跨页面状态归属和兼容边界。
- 备份与同步的可迁移字段在 `src/lib/portable-data.js` 中登记，修改字段或版本时运行 `node scripts/check-portable-data.mjs`。云端部署参照 [Supabase 配置](docs/supabase-sync.md)。发布检查同时覆盖访客备份、首次合并、取消收藏、退出后恢复访客记录及账号隔离。
- 修改磁带界面时，在同一预览上运行 `node scripts/check-category-carousel.mjs --site <网址> --playwright <playwright-core 路径>` 和 `node scripts/check-archive-typography.mjs --site <网址> --playwright <playwright-core 路径>`，并检查手机和桌面视口、栏目滚动、键盘焦点、阅读入口及主题对比度。
- 磁带速览和 360° 查看器共用 `cassette-interiors.ts` 的内构件，外壳仍来自 `public/rhine/assets/`。固定种子与档案 ID 决定造型，已发布的种子和样式顺序关系到历史档案的外观。内构件按读头、导向件、介质分组，每组再按材质合并几何。类型标识由 `cassette-editions.ts` 绘制到角标。修改后运行 `node scripts/check-cassette-mark.mjs --site <网址> --playwright <playwright-core 路径> --out <截图目录>`。
- 源码和双语正文保存在 `main`，已构建的网站保存在 `gh-pages`。确认本次变更通过回归后，再按本次任务的发布范围同步到远端。正式发布脚本 `node scripts/publish-pages.mjs` 读取干净、与远端同步的 `main` 和本地 `dist`。带版本节点的改动更新 `CHANGELOG.md` 和 `docs/milestones.md`，公开站可访问后复核一次。
