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

在初代《DOOM》第二关，玩家走下一段楼梯，早期版本的画面就慢了下来。把台阶抹平，很可能当天就能继续做下一间房。团队却留下了这个会拖慢游戏的场景。Tom Hall 和 John Romero 在 GDC 2011 解释了他们舍不得删掉什么，也拿出几个早期版本，回看哪些想法到了发售前才被舍弃。[26:44，下行楼梯](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1604s)

**阅读依据**　本篇通读官方录像对应的英文机器字幕，共 1,043 条，从 00:04 的开场到 58:48 的致谢，含 52:26 开始的问答。字幕由社区存档，未标注每次换人，也有误识的姓名和关卡编号。两位讲者的身份以主办方记录为准，谈话中提到的引擎程序员 John Carmack 并非本场讲者。下文时间点可跳回录像，BSP 源码与 UE 实验另附出处。[GDC 主办方记录](https://gdconf.com/article/gdc-vault-debuts-classic-postmortem-videos-gdc-2011-lectures/) · [全场字幕](https://raw.githubusercontent.com/dklassic/GDC-transcript/main/static/src/subtitle/NnkCujnYNSo.srt) · [52:26，问答开始](https://www.youtube.com/watch?v=NnkCujnYNSo&t=3146s)

## 一张大地图，谁来承担猜错的成本？

Hall 喜欢分关的理由很朴素。一个难走的区域总有尽头，玩家过关时能确认自己完成了一件事。Carmack 当时想探索一整个连通世界。Hall 按这个方向设计基地和隧道，大约一个月后，团队根据精灵图和地图数据的内存估算，决定回到分关。最后采用了 Hall 原先喜欢的形式，他却一点也不高兴。一个月的工作已经按另一套前提展开了。[07:43，分关带来的完成感](https://www.youtube.com/watch?v=NnkCujnYNSo&t=463s) · [08:17，连续世界](https://www.youtube.com/watch?v=NnkCujnYNSo&t=497s) · [08:50，估算地图与图像占用](https://www.youtube.com/watch?v=NnkCujnYNSo&t=530s)

做自己的项目时，可以把这场争论改写成两个便宜得多的问题。让测试者从一间灰盒机房走到另一间，请他指出任务在哪一刻算完成，能检验完成感。再用接近目标密度的美术样本测常驻内存，能检验规模。两个结果都可能支持分关，理由却不同。前者可以用结算或新目标调整，后者要处理资源的载入与释放。原演讲讨论的是当时那版实现的预算，今天采用流式加载还需要自己的实测。

## 为什么早期基地有用途，却走起来没意思？

Hall 的早期箱阵强调直角和遮挡，让视野里同时出现的几何更少。办公室式的走廊和房间也说得通，但两位回看原型时都指出，实际跑起来欠缺变化。Romero 在 E1M2 试了另一种尺度。房间高度有落差，远处随距离变暗，亮背景又能把近处物体勾成剪影。高处的一排计算机既能让人认出这里是设施，也给玩家一个比自己高出许多的参照。[15:14，箱阵的性能考虑](https://www.youtube.com/watch?v=NnkCujnYNSo&t=914s) · [17:00，早期基地的动线](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1020s) · [22:26，明暗与高度](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1346s) · [23:31，高处的计算机](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1411s)

在灰盒评审里，这组细节可以变成一个可重复的观察。给同事看入口视角两秒，然后收起画面，让他画出以为自己能去的地方。若他画得出一个高厅、一条通往暗处的路，却没认出某台设备是什么，空间仍然传递了路线信息。反过来，即便每个房间都能叫出用途，也值得单测一次入口有没有给人移动的理由。这是本文从案例推演的评审方法。

## 楼梯给引擎组留下一份可重复的样本

据两位讲者回忆，E1M2 的下行楼梯使早期渲染代码在遍历扇区列表时反复递归，游戏明显变慢。这个例子有价值，恰是因为它很普通。高度变化刚在别处表现出探索价值，同类结构很可能在后续地图中反复出现。只修这段关卡会降低眼前成本，却把限制传给以后的每位设计师。团队保留场景，Carmack 研究了 Bruce Naylor 等人此前的空间分割工作，再将其用于引擎。讲者在场内还特别点到了 Naylor。[26:44，触发问题的形状](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1604s) · [27:00，团队如何取舍](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1620s) · [28:06，先前研究的来源](https://www.youtube.com/watch?v=NnkCujnYNSo&t=1686s)

**后来公开的实现可核对什么？** 在 id Software 发布的 Linux DOOM 1.10 代码中，`R_RenderBSPNode` 先判断视点落在当前分割线的哪一侧，沿该侧递归处理。再检查另一侧子树的包围盒，只在它可能仍然可见时继续遍历。到达叶子后转入 `R_Subsector`。其中的“可能”很重要。一整个包围盒都落在已有的水平遮挡范围内，就有机会跳过该子树。通过测试仍只代表要继续处理。这个后期公开版本能说明遍历与裁剪怎样配合，没有保存台上所说的旧列表实现，也没有给出楼梯改动前后的帧耗时。[id Software，遍历入口](https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/r_bsp.c#L516-L540) · [包围盒与屏幕遮挡范围](https://github.com/id-Software/DOOM/blob/master/linuxdoom-1.10/r_bsp.c#L432-L455)

## 哪些东西到十月才看清？

十月的预发布版已经有熟悉的房间。讲者逐项指出还在改的贴图接缝、灯光和物件位置。天空是个小例子。按故事设定，山脊上方的一片黑色太空很合理，游戏里看起来却过空，细小的星点还会随采样而闪没。最终天空换成了更亮的颜色。评审这项修改时，两张静止截图能比较明暗，只有移动视角才能暴露星点的问题。[45:44，反复调整同一处房间](https://www.youtube.com/watch?v=NnkCujnYNSo&t=2744s) · [46:16，天空与星点](https://www.youtube.com/watch?v=NnkCujnYNSo&t=2776s)

同一个版本的界面还显示剩余命数。最终，玩家失败后能不限次数从当前关重新开始，也可以读取自己在关内留下的存档。这里有两个独立的设计参数。一个决定同一道难题可以试几次，另一个决定每次重试前要重复走多远。听众后来问还有什么想改，回答之一仍是再打磨关卡。对于靠反复尝试才能看懂的关卡，安排重试成本本来就是打磨的一部分。[47:03，命数、重开与存档](https://www.youtube.com/watch?v=NnkCujnYNSo&t=2823s) · [55:18，问答中的关卡打磨](https://www.youtube.com/watch?v=NnkCujnYNSo&t=3318s)

## UE 练习：为一个值得保留的视角测两类成本

做一间两层展厅。玩家从入口出发，要到下层找到电梯。先在灰盒里确定楼梯、路线长度、玩家速度和摄像机视野，保留同一份存档用于重复测试。下面是本文设计的实验，目标是替一次实际的取舍收集证据。

1. **测认路。** 复制关卡，两版只改变下层电梯入口的明暗对比。分别找第一次见到该版本的人，从同一入口开始，记录首次指对电梯的时间、走错的岔路和他们认为线索是什么。让同一个人连续玩两版，会把记住路线的效果算进照明收益。
2. **测帧耗时。** 固定已经选定的照明，用相同分辨率与画质运行 Development 构建。预热后让同一台相机沿同一路径下楼，反复记录入口、转角、下层三个位置的 `Frame`、`Game`、`Draw` 和 `GPU`。再隐藏楼梯对面一组高成本展品，复测相同路径。`stat unit` 可以判断下一步优先分析哪个线程或 GPU。单个慢帧不足以认定遮挡剔除失效。[Epic 的 Stat Unit 指标说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/stat-commands-in-unreal-engine#unit)
3. **据结果决定删什么。** 如果光照改善了认路、耗时却集中在对面展品出现的那几帧，先改展品并复测，保留楼梯给人的空间线索。如果对照结果几乎相同，就记录“未检出差异”和本次样本量。最后留下两段同路径录像、一份数据表，以及下一位同事复现问题所需的出生点与朝向。

面试时可以问：“删掉这段楼梯，哪项玩家体验会消失？你有什么证据？”能答清两件事就足够具体了：玩家在这里读到了什么，运行时又在哪个视角付出了多少成本。