# 版本记录

## v3.2.3

修复 v3.2.2 文章模板的闭合错误。85 篇正文现位于页面主区域内，全文检索的六项分面恢复。发布检查会同时核对正文结构、索引文章数和分面产物。[版本差异](https://github.com/X-Believer/GameDevXLib/compare/v3.2.2...v3.2.3)

## v3.2.2

首页与文章链接附带本站原创薄墙实验封面；每篇资料的分享标题和摘要来自正文元数据。封面供支持 Open Graph 的服务抓取，普通阅读无需下载。[预览封面](public/social/entry-v32.jpg) · [版本差异](https://github.com/X-Believer/GameDevXLib/compare/v3.2.1...v3.2.2)

## v3.2.1

从面试题上的项目作者署名可以找到全部 12 道相关题。新收录的 UE 5.3.2 标签矩阵附 12 次原生查询与复现脚本。全文检索能识别六人关系图的两字母连线，同时保留真正的 C++ 标识符前缀。[标签实验](https://x-believer.github.io/GameDevXLib/notes/directive-tags-in-practice/) · [版本差异](https://github.com/X-Believer/GameDevXLib/compare/v3.2.0...v3.2.1)

## v2.6 至 v3.2 的节点

| 版本 | 读者现在可以做什么 |
| --- | --- |
| [v3.2.0](https://github.com/X-Believer/GameDevXLib/tree/v3.2.0) | 在首页单步观察薄墙扫掠；沿性能排查路线阅读；用六人关系图复算 GDC 2003 的社交案例。 |
| [v3.1.0](https://github.com/X-Believer/GameDevXLib/tree/v3.1.0) | 实验双城领地规则，复现 GAS 的错误冷却读数，从收藏返回原来的条目。 |
| [v3.0.0](https://github.com/X-Believer/GameDevXLib/tree/v3.0.0) | 从六个静态分类进入文章，从三维选读卡直达证据；对读 PSO 复现实验与 GDC 2024 的博德之门设计回顾。 |
| [v2.9.0](https://github.com/X-Believer/GameDevXLib/tree/v2.9.0) | 从实验台进入网页练习和 UE 工程；从文章返回同一格档案盒。 |
| [v2.8.0](https://github.com/X-Believer/GameDevXLib/tree/v2.8.0) | 在轴测图对照球心与触点，检索连续 22 届 GDC 的资料。 |
| [v2.7.0](https://github.com/X-Believer/GameDevXLib/tree/v2.7.0) | 沿资料架选栏，通过年份和访谈入口进入大会笔记。 |
| [v2.6.0](https://github.com/X-Believer/GameDevXLib/tree/v2.6.0) | 在首屏切换三种 UE 场景查询，在代码块复制有注释的原文。 |

各版本的来源范围、测量条件、公开站复测和截图收录在[里程碑记录](docs/milestones.md)。

## v2.5.0

- 三维阵列可以一按切到五个知识栏目。每枚书脊显示栏目名和篇数，当前栏有纸金选中态，返回时恢复上次查看的文章。桌面、320 和 390 像素竖屏及 844 像素横屏的点击、键盘与阅读往返均已验证。[桌面](docs/screenshots/shelf-v25/desktop.jpg) · [手机](docs/screenshots/shelf-v25/mobile.jpg) · [同镜头对照](docs/screenshots/shelf-v25/comparison.jpg)
- 档案标题、摘要与段落链接移入按内容生成文件名的静态目录。读者进入三维后，目录、场景脚本和档案盒模型并行下载。入口中文采用系统字体，品牌保留两份原始 MiSans 字体资源；三维场景继续按需使用完整字体。构建会核对目录指纹、站内文章编号和每个段落链接。
- 收录三篇原创分析。Bennett Foddy 的 GDC 2015 物理手感演讲附 UE 5.3.2 球体扫掠实测。Bob Nystrom 的声音队列示例附两种消费时机的可运行推演。Actor 生命周期一文比较游戏内显式销毁和停止 PIE，并提供可下载的最小 C++ 实验工程。现有 68 篇可检索资料，GDC 年鉴含十场全场转录精读。

## v2.4.0

- 首页先呈现原创拆解图和静态阅读入口。选择有声或静音后再下载三维终端与模型；慢网有等待提示，模型失败可以重试，读者随时可进入目录。[加载策略](docs/entry-loading.md)

- 新增 GAS 面试自测。按基础、场景、项目追问练十道题，也可沿一次命中追踪三段代码。答案默认折叠，可在同一浏览器标记待复习或已掌握。逐题对照 UE 5.3 文档和固定版本的 GASDocumentation，订正了目标属性快照的捕获时机、眩晕中断与死亡奖励等细节。[桌面题单](docs/screenshots/practice-v24/practice-desktop.jpg) · [手机题单](docs/screenshots/practice-v24/practice-mobile.jpg)
- 轻量目录可以动手推演固定步长插值。用方向键或触摸调节经过的毫秒数，跟踪位置、余量与权重；到达 10 ms 时物理状态推进，余量回到零。[实验图](docs/screenshots/practice-v24/timestep-desktop.png)
- 新增四篇原创笔记。逐页核读 Valve 的 71 页《求生之路》讲义，通读《Knockout City》GDC 官方播放器英文字幕和 Mobius Digital 对 Alex Beachum 的完整访谈。第四篇对读 Shuyang 的编辑器批量变换工具，并在 UE 5.3.2 的独立实验中一次撤销、重做两盏灯的位移。
- 65 篇正文可全文检索，年鉴可筛出 9 场全场转录、4 场作者讲稿和 1 场讲义精读。[GDC 材料记录](docs/gdc-materials.md)

## v2.3.0

- 欢迎片头现在展开五层工程图纸。封面署名、栏目名和文章数量对应本站实时构建的档案。保留键盘、触控跳过与减少动态效果。[桌面](docs/screenshots/field-guide/welcome-desktop.png) · [手机](docs/screenshots/field-guide/welcome-mobile.png)
- 轻量目录把检索放到首屏，并用固定步长插值图解作为本期选读。390 像素和 320 像素宽的视口均能直接搜索，推演链接可以直接打开原文的六行数据。[目录截图](docs/screenshots/field-guide/directory-desktop.jpg)
- 已保存轻量偏好或启用浏览器节省流量时，访问首页会直接进入目录，三维样式、字体、脚本与模型均为零请求。在手机尺寸下让终端脚本或首个模型延迟响应，首屏的目录和研读路线仍能使用。
- 收录 GDC 2011《DOOM》全场复盘和 Tom Looman 的 C++ 存档教程。教程对照 Shuyang 公开学习仓库的固定提交，用双人余额解释存档身份和读写方向。现有 61 篇资料。GDC 年鉴可直接筛出八场全场转录和四场作者讲稿精读。

## v2.2.0

- 重新设计抽出档案后的文章预览。深蓝阅读面板以真实文章标题为主，显示来源和可直达的章节，阅读全文与收藏始终留在手边。[桌面](docs/screenshots/reader-v22/desktop.jpg) · [手机](docs/screenshots/reader-v22/mobile.jpg)
- 搜索结果在原段落中标出命中词。输入第二个查询后立即按方向键时，焦点会等到新结果就绪，避免打开上一组文章。
- 新增 GDC 2010 关于单人、公平对抗和持久世界的作者整理稿，以及 GDC 2024《博德之门 3》过场导演的全场转录精读。读者可直接回到讲稿第 202 页或录像里对比歌曲与闲聊的片段。
- 新增固定步长六帧手算与 UE 5.6 Lyra 初始化源码走读。扩写原有 Unreal Directive 条目，对读 UE 5.3 样例，区分眩晕的激活阻挡、活动技能取消和晚加入客户端的 Cue。站内共 59 篇资料。

## v2.1.0

- 加入任天堂四章《超级马力欧兄弟 惊奇》开发者访谈、Epic 对《光与影：33 号远征队》主程序的访谈，以及《Fracture》动态混音精读。资料库可按「开发者访谈」类型和受访者筛选。
- 通过研读路线打开文章后，可以查看当前课次，转到上一篇、下一篇或回到该路线。直接分享和收藏仍使用稳定文章地址。
- 入口可以选择有声或静音。Edge 实测首屏、轻量目录和静音体验的背景音轨请求为零，旧版在选择前传输了 1,583,654 字节。三条音轨只在有声进入后加载、同步播放。本版共有 55 篇资料。
- 记录公开站点两个 GLB 的实际传输体积与校验结果。[线上模型测量](docs/model-delivery.md)

## v2.0.0

- 首页采用样板原有的全屏启动、扫描、运镜、抽取与文档解密。GameDevXLib 使用自己的石墨蓝接入画面、X 字标、作者身份与文章封签。进入前可以直接打开轻量目录或研读路线。
- 五列档案与资料库从同一份 Markdown 生成。研究记录的节选直接链接到正文段落，终端和文章页共用本机阅读清单。
- 新增平台移动、白盒试玩、异步资源、Timer 和 UMG 研读，以及 GDC 2025《Penny’s Big Breakaway》86 页作者讲稿精读。本版共 52 篇资料。新读者可按玩法程序、关卡设计、项目面试三条路线学习。
- 桌面同尺寸取样和交互测试的复现命令见[首页对照](docs/home-visual-check.md)。

## v1.1.0

- 增加轻量与三维模式切换、首次接入动效和低流量偏好。文章与年鉴可通过静态链接直接阅读。
- 增加 19 年 GDC 时间目录，以及《忍者印记》和 Mission Kontrol 两篇讲稿精读。校正了 2025 年导读对 UnrealFrontend 插件加载方式的描述。
- 精读收录依据与未覆盖的场次可在 [GDC 来源记录](docs/gdc-materials.md) 中查阅。

## v1.0.0

- 加入跨刷新保存的本机阅读清单、键盘选结果、返回检索位置、作者索引、段落链接与文章目录。
- 将 2008 Portal、2012 Sid Meier、2014 相机、2018 回滚补成独立精读，新增 A* 路径代价对照与 Liz England 的双人关卡练习。
- 三维渲染按需调度。记录独立窗口 1600 × 900 取样条件、十次连续操作的帧时间和窄屏截图。

## v0.4.0

- 首次公开上线暗色三维终端和检索网站，录入 38 篇资料。
- 《杀戮尖塔》和《守望先锋》精读附完整转录依据与官方录像时间点，补充代码与教程的独立对读。

## baseline-2026-12-02

建立项目资料来源、编辑标准与开发节点记录。冻结 RhineLabUI 视觉参考版本，登记已有学习资料。
