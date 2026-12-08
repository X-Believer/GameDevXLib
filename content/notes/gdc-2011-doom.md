---
title: "一段下行楼梯，为什么让《DOOM》团队改了渲染器？"
subtitle: "Tom Hall 与 John Romero 的 GDC 2011 复盘。从一张装不下的地图，到 E1M2 的楼梯、BSP 遍历与玩家重试的代价。"
kind: "GDC 精读"
group: "GDC 2011"
year: "2011"
categories: ["gdc","design","engine"]
keywords: ["DOOM","毁灭战士","Classic Game Postmortem","id Software","E1M2","BSP","二叉空间分割","关卡设计","空间可读性","软件渲染","游戏原型","失败成本","性能分析"]
speakers: ["Tom Hall","John Romero"]
status: "全场转录精读"
sources: [{"label":"GDC 官方录像 · Classic Game Postmortem – DOOM","url":"https://www.youtube.com/watch?v=NnkCujnYNSo"},{"label":"GDC 主办方列出的两位讲者","url":"https://gdconf.com/article/gdc-vault-debuts-classic-postmortem-videos-gdc-2011-lectures/"},{"label":"GDC Vault 场次","url":"https://www.gdcvault.com/play/1014627/Classic-Game-Postmortem"},{"label":"社区存档 · 英文机器字幕 SRT","url":"https://raw.githubusercontent.com/dklassic/GDC-transcript/main/static/src/subtitle/NnkCujnYNSo.srt"},{"label":"id Software · Linux DOOM 1.10 渲染源码","url":"https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/r_bsp.c"},{"label":"Epic · UE 的 Stat 命令","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/stat-commands-in-unreal-engine"}]
related: ["gdc-2011","design-blockout-playtest","gdc-2008-portal"]
---

在初代《DOOM》第二关（E1M2）的早期版本里，玩家走下一段向下的楼梯时，画面帧率明显变慢。若只是把这段台阶改平，当天或许就能接着搭建下一间房，但开发团队没有这么做。Tom Hall 与 John Romero 在 GDC 2011 的回顾演讲中说明了当时保留这段结构的缘由，并结合早期版本，梳理了哪些设计思路直到发售前夕才被调整或放弃。[26:44，下行楼梯](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1604s)

本文梳理的依据是该场官方录像对应的英文机器字幕，全文共 1,043 条，起止时间从 00:04 的开场到 58:48 的致谢，观众问答自 52:26 开始。由于字幕出自社区存档，不仅缺少说话人切换标注，还存在姓名与关卡编号的识别误差；讲者身份以主办方记录为准，对话中被提及的引擎程序员 John Carmack 并非台上讲者。文中所涉时间点可用于定位录像片段，而 BSP 源码分析与虚幻引擎（UE）对照实验则另行说明出处。[GDC 主办方记录](https://gdconf.com/article/gdc-vault-debuts-classic-postmortem-videos-gdc-2011-lectures/) · [全场字幕](https://raw.githubusercontent.com/dklassic/GDC-transcript/main/static/src/subtitle/NnkCujnYNSo.srt) · [52:26，问答开始](https://www.youtube.com/watch?v=NnkCujnYNSo&t=3146s)

<span id="一张大地图谁来承担猜错的成本" aria-hidden="true"></span>
## 地图规模与分关抉择：谁来承担猜错成本？

Hall 倾向采用分关结构，原因很直接：再难推进的区域总会有终点，玩家通关后能获得明确的阶段完成感。Carmack 当时则希望探索整座世界无缝相连的形态，Hall 遂顺着这一思路推进基地与隧道的关卡设计。大约一个月后，团队根据精灵图与地图数据的内存占用估算，决定退回分关方案。最终结果虽与 Hall 起初偏好的形式一致，但他却难言轻松，因为整整一个月的制作已建立在另一套前提之上。[07:43，分关带来的完成感](https://www.youtube.com/watch?v=NnkCujnYNSo&t=463s) · [08:17，连续世界](https://www.youtube.com/watch?v=NnkCujnYNSo&t=497s) · [08:50，估算地图与图像占用](https://www.youtube.com/watch?v=NnkCujnYNSo&t=530s)

在自有项目中，这场路线分歧可以拆成两项成本更低的验证。第一项看完成感：让测试者在灰盒机房之间行走，观察并询问他们在哪一刻觉得当前目标已经达成。第二项看内存规模：用接近最终密度的美术切片测量常驻内存。即便两项测试都导向分关，背后的工程原因也不同——前者涉及目标设定与结算反馈，后者涉及资源驻留、载入与卸载。演讲所讨论的是当时实现下的内存预算，现代流式加载方案仍需结合自身实测评估。

<span id="为什么早期基地有用途却走起来没意思" aria-hidden="true"></span>
## 空间布局与视觉引导：为什么早期基地走起来平淡？

Hall 早期的箱阵布局侧重直角转折与遮挡，目的是控制同屏可见的几何体数量；偏重办公室结构的走廊与房间在功能上也成立，但两位讲者在回看原型时都认为实际跑图过程缺乏变化。Romero 则在 E1M2 尝试了不同的空间尺度：通过房间层高落差、随距离变暗的处理，以及亮色背景衬托近景物体的剪影效果来拉开层次。高处布置的一排计算机既点明了设施属性，也为玩家提供了远超自身高度的空间参照。[15:14，箱阵的性能考虑](https://www.youtube.com/watch?v=NnkCujnYNSo&t=914s) · [17:00，早期基地的动线](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1020s) · [22:26，明暗与高度](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1346s) · [23:31，高处的计算机](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1411s)

在灰盒评审中，这些做法可以转化为可复现的观察步骤：先让同事看两秒入口画面，随后隐藏画面，请对方画出自己认为可达的空间路径。即使参与者没有认出某组设备的用途，只要能画出高厅与通往暗处的路线，空间就已经传递了探索线索；反之，即便每个房间都能叫出功能名称，也仍需单独检验入口是否提供了足够的移动动因。这是本篇基于案例推导出的评审思路。

<span id="楼梯给引擎组留下一份可重复的样本" aria-hidden="true"></span>
## 下行楼梯与渲染架构：从特例问题到可复用方案

按两位讲者的回忆，E1M2 这段下行楼梯会让早期渲染代码在遍历扇区列表时反复递归，导致性能明显下降。这个案例之所以关键，正因为它并不特殊：高度差刚刚在其他区域展现出探索价值，类似结构很可能在后续关卡中频繁出现。只修改这一处楼梯虽然省下了眼前的关卡调整时间，却会把限制留给之后的每一位关卡设计师。团队因此保留了该场景，由 Carmack 研究 Bruce Naylor 等人先前的空间分割成果并引入引擎，讲者在现场也专门提到了 Naylor。[26:44，触发问题的形状](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1604s) · [27:00，团队如何取舍](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1620s) · [28:06，先前研究的来源](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1686s)

从 id Software 后来公开的 Linux DOOM 1.10 源码来看，`R_RenderBSPNode` 会先判断视点位于当前分割线的哪一侧并沿该侧递归，随后检查另一侧子树的包围盒，仅在可能可见时继续遍历，到达叶子节点后进入 `R_Subsector`。这里的“可能”是关键前提：若整个包围盒落入既有水平遮挡区间，便有机会跳过整棵子树；通过可见性检测也只意味着仍需继续处理。公开代码展示的是遍历顺序与裁剪配合方式，但其中并不包含当年台前所指的旧列表实现，也未记录楼梯修改前后的具体帧耗时。[id Software，遍历入口](https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/r_bsp.c#L516-L540) · [包围盒与屏幕遮挡范围](https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/r_bsp.c#L432-L455)

<span id="哪些东西到十月才看清" aria-hidden="true"></span>
## 十月预发布版复盘：哪些细节到后期才暴露？

十月的预发布版本已经具备可辨认的场景轮廓，但贴图接缝、灯光与物件摆放仍在调整。天空处理就是一个典型例子：从剧情设定看，山脊上方呈现漆黑太空合情合理，但在游戏画面中显得过于空洞，细小星点还会随着采样变化闪烁消失，最终被替换成更亮的天空表现。评审这类改动时，静态截图只能对比明暗差异，星点闪烁则必须在视角移动中才能察觉。[45:44，反复调整同一处房间](https://www.youtube.com/watch?v=NnkCujnYNSo&t=2744s) · [46:16，天空与星点](https://www.youtube.com/watch?v=NnkCujnYNSo&t=2776s)

同一预发布版本的界面上还能看到剩余命数显示；而在正式发售版中，玩家失败后既可不限次数从当前关卡重开，也能读取关内存档。尝试次数上限与单次重试需重复走过的路程，属于两个彼此独立的关卡设计参数。讲者在问答环节被问及还想调整什么时，再次打磨关卡仍是选项之一；对于依赖反复试探来理解结构的关卡而言，重试成本本身就是关卡打磨的一部分。[47:03，命数、重开与存档](https://www.youtube.com/watch?v=NnkCujnYNSo&t=2823s) · [55:18，问答中的关卡打磨](https://www.youtube.com/watch?v=NnkCujnYNSo&t=3318s)

<span id="ue-练习为一个值得保留的视角测两类成本" aria-hidden="true"></span>
## 虚幻引擎对照练习：用两类成本检验保留价值

可搭建一个包含下层电梯的双层展厅场景，在灰盒阶段固定楼梯几何、路线长度、移动速度与摄像机视野，并保存同一份存档用于后续重复测试。以下实验设计旨在为实际取舍收集依据：

1. 测试认路效率。复制关卡，仅调整下层电梯入口处的明暗对比，分别交由首次接触该版本的测试者从同一入口出发，记录首次正确指出电梯位置的耗时、走错的岔路以及他们依据的视觉线索；若让同一批人连续体验两版，会把路线记忆计入照明收益。
2. 测试帧耗时表现。在选定照明并统一分辨率与画质后，运行 Development 构建并完成预热，让同一台相机沿同一路径下楼，多次记录入口、转角与下层三处的 `Frame`、`Game`、`Draw` 及 `GPU` 耗时；随后隐藏楼梯对面的一组高开销展品并重复测量。借助 `stat unit` 可判断下一步优先排查哪个线程或 GPU，单帧变慢不能直接等同于遮挡剔除失效。[Epic 的 Stat Unit 指标说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/stat-commands-in-unreal-engine#unit)
3. 依据数据做取舍。若照明提升了寻路表现，而帧耗时主要集中在对面展品进入视野的少数帧，应优先优化展品并复测，保留楼梯提供的空间指引；若对照结果几乎无差异，则记录“未检出差异”与样本量。最终归档两段同路径录屏、测量表格，以及供同事复现的出生点与朝向信息。

在技术或设计面试中，不妨追问：“如果删掉这段楼梯，玩家会失去哪项体验？你的证据是什么？”只要能清楚交代玩家读到了什么空间信息，以及运行时在哪些视角付出了多少开销，论证就足够具体。
