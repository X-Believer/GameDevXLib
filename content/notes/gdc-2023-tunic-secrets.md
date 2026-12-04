---
title: "《TUNIC》怎样让一条早就能走的岔路，改变玩家看整张地图的方式？"
subtitle: "同样一段台阶，怎样把大多数人引向木棍，又只让少数人发现危险的支路？跟 Andrew Shouldice 拆开提示、通路和玩家知识之间的关系。"
kind: "GDC 精读"
group: "GDC 2023"
year: "2023"
categories: ["gdc", "design"]
keywords: ["TUNIC", "Tunic", "小狐狸", "Andrew Shouldice", "关卡设计", "探索", "秘密", "软门槛", "说明书", "试玩", "无障碍", "谜题"]
speakers: ["Andrew Shouldice"]
status: "全场转录精读"
related: ["gdc-2023", "gdc-2008-portal", "gdc-2020-baba-rules"]
sources:
  - label: "GDC Vault · 2023 大会场次与完整录像"
    url: "https://www.gdcvault.com/play/1029384/-TUNIC-This-Was-Here"
  - label: "大会原始播放器 · English 字幕"
    url: "https://gdcvault.blazestreaming.com/?id=8b6871c16f5947af945016dfe6c65592"
  - label: "Andrew Shouldice · 亲述说明书的制作"
    url: "https://blog.playstation.com/2022/09/21/the-creation-of-tunics-invaluable-in-game-manual/"
---

《TUNIC》是一款俯视角动作冒险。玩家操纵一只小狐狸穿过遗迹，用拾到的装备和散落的说明书页逐步读懂这个世界。这里最值得注意的是，玩家可能早就具备走进某处的能力，后来读到的线索才让这条路显现出来。

第一次走下台阶，桥对岸的道具把你引向前方。很久以后，你从另一个方向回到这里，才看见当初就能钻过去的小路。发现的奖励有两份。一份是眼前的捷径，另一份是一个值得回头验证的猜想：以前看似走不通的地方，也可能藏着入口。《TUNIC》的主创 Andrew Shouldice 在 GDC 2023 解释了团队怎样安排这两种收获。[大会录像，35:27–37:34](https://www.gdcvault.com/play/1029384/-TUNIC-This-Was-Here) · [回程例子 37:02](#tunic-3702)

**阅读范围**　本文顺读了大会播放器的整条英语字幕，从自我介绍到最后一轮问答与致谢。下文涉及早期支路、操作和说明书，时间均按 GDC 录像。说明书实物的制作过程另引讲者署名文章。[大会播放器 · 可开启 English 字幕](https://gdcvault.blazestreaming.com/?id=8b6871c16f5947af945016dfe6c65592)

## 先让玩家分别碰见两件事，再让它们解释彼此

Shouldice 用三个阶段回想玩家的处境。第一阶段，玩家甚至不知道这里有问题可问。第二阶段，问题已经具体到能记住，只是还解释不了。第三阶段，一次观察或操作解释了它。讲者特别说明，这是一种整理设计思路的模型。它能帮助团队决定当下该给什么信息，却不能预测所有人在哪一分钟想通。<time id="tunic-0728" datetime="PT7M28S"><code>07:28</code></time>

拿游戏里的供能系统举例。如果黑色方碑第一次出现时，底下的紫色线路就已经亮起，玩家很容易把两者一起记成“一台装置”。团队先让玩家有机会单独遇见方碑，又看见用途不明的紫色线条，随后才让两者在同一处发生关系。场景里用的仍是两种东西，玩家却有了两次提问和一次自行把答案连起来的机会。设计审查时可以画三个小框，分别填上玩家第一次看见 A、第一次看见 B、第一次能用 B 解释 A 的位置。三个框如果都写了同一间房，就该看它是否过早交代了答案。<time id="tunic-1556" datetime="PT15M56S"><code>15:56</code></time> · <time id="tunic-1624" datetime="PT16M24S"><code>16:24</code></time>

## 开局拿木棍与提前走入险地，为什么要追求不同的发现率？

开局木棍可以错过，团队却希望约 99% 的人首次经过就去拿。通向门口的小路、门上的遮篷、光亮和局部动画都在帮同一个忙。另一条通往强敌区域的早期支路，讲者举出的目标约为 15%。团队仍在用视线引导，只是这次把向下的台阶与桥对齐，并在桥对面放了想拿的道具，让玩家有理由把注意力留在主方向。**这两个百分比是团队交流时用的目标，讲者没有给出对应的试玩统计。** <time id="tunic-3555" datetime="PT35M55S"><code>35:55</code></time> · <time id="tunic-3609" datetime="PT36M9S"><code>36:09</code></time> · <time id="tunic-3626" datetime="PT36M26S"><code>36:26</code></time> · <time id="tunic-3644" datetime="PT36M44S"><code>36:44</code></time>

首访与回程要分开看。玩家从对面钻出岔路后，刚刚学会了“这类遮挡后面也能走”。团队把其他可搜寻的小地方安排在附近，玩家有机会马上拿新知识试一次。问答中有人担心这样设计会让人沿着每面墙穷举。Shouldice 提出的补救是让相似藏点带有反复出现、看过几次才会懂的细微信号。玩家可以通过观察缩小范围，也仍有偶然撞见的余地。<time id="tunic-3702" datetime="PT37M2S"><code>37:02–37:34</code></time> · <time id="tunic-5244" datetime="PT52M44S"><code>52:44–53:10</code></time>

## 有能力走过去，和知道自己能走过去，是两件事

窄台上有一个持盾强敌。照预想路线，玩家稍后可以用道具绕过或将它拽下去。提前回来的人也有做法，例如从高处扔炸弹、让守卫冻结后放下盾，或从世界另一侧绕回来。守卫给出了清楚的危险信号，每条提前成功的路线又都能解释成玩家对地形、敌人或物品的理解。要让这类设计成立，后面区域的状态和返回路径也得容许玩家改变顺序。<time id="tunic-2849" datetime="PT28M49S"><code>28:49</code></time> · <time id="tunic-2917" datetime="PT29M17S"><code>29:17–29:40</code></time> · <time id="tunic-2929" datetime="PT29M29S"><code>29:29</code></time>

另一个例子是一项从开局就能使用的长按操作。团队希望大多数人较晚才发现它。早期可以误触的地方放了值得去拿的奖励，到了必须学会的阶段，手册便能大方地用跨页图解交代。若把玩家锁进教学房，捡到纸页后强制做一遍才开门，玩家反而可能得出完全合理的错误结论：“刚才这页给我解锁了技能。”评审这类教学，除了观察能否操作成功，还可以问一句：“读到这一页以前，你觉得这个动作能做吗？怎么证明？” <time id="tunic-3206" datetime="PT32M6S"><code>32:06</code></time> · <time id="tunic-3255" datetime="PT32M55S"><code>32:55</code></time>

## 收尾问答给出了两个制作判断

- **把时间花在哪里。** 观众问只供少数人发现的东西值得投入多久。Shouldice 没有给出预算比例。他区分了两种工作。地形、捷径与区域连接牵涉整个动作冒险的反复调整，贯穿制作。很多后期谜题的点子在制作途中已经有了，集中实现则很晚。排期时，先确定哪些秘密依赖关卡骨架，另把能独立加进来的谜底列出来，比按预计发现率直接砍内容更有用。<time id="tunic-5026" datetime="PT50M26S"><code>50:26</code></time> · <time id="tunic-5038" datetime="PT50M38S"><code>50:38</code></time>
- **让玩家分清猜错和按错。** 一位使用旧 Xbox 手柄的听众描述，已经想出输入序列，却分不清失误来自十字键还是答案。讲者提到发售后加入了辅助输入，可以录入图案、退格改错。谜题仍然要求玩家推理，操作过程则能自行核对。站在测试员旁边，只记一条“解题失败”会丢掉这一区别。<time id="tunic-5915" datetime="PT59M15S"><code>59:15</code></time> · <time id="tunic-5926" datetime="PT59M26S"><code>59:26–59:39</code></time>

说明书本身也能拆成一项独立制作问题。在 2022 年的署名文章里，Shouldice 展示了他们如何给空白实物手册折角、撕裂、修补、做污渍，再逐页扫描。纸张痕迹与排版文字可以分别合成，27 种语言的本地化因而能共用底纸。手册表面的磨损可以暗示它经过许多人翻阅，少数需要读懂的字词和操作图示仍然可以单独调整。[讲者原文，实物扫描与本地化](https://blog.playstation.com/2022/09/21/the-creation-of-tunics-invaluable-in-game-manual/)

## UE 灰盒练习：怎么知道玩家真的发现了捷径？

做一条三分钟内能走完的环路。去程能看见桥头补给，桥侧留一条从第一秒起就能走的支路，主路尽头让玩家从反方向经过支路出口。给支路后方放一个没有数值优势的可选收集物。准备 A、B 两份关卡，只改桥头补给的位置，保持支路宽度、碰撞、镜头和移动速度一致。让不同的新玩家各走一版，同一个人第二次来时已经知道答案。

| 记录什么 | 可区分的情况 |
| --- | --- |
| 首次进入桥头的独立玩家数，以及其中多少人当场走入支路 | 用相同的分母比较补给位置是否改变了去程选择。回程才发现的人另记。 |
| 从反向出来后，让玩家指出旧路上哪里还值得调查，再观察他去了哪里 | 能指出一处类似墙角并主动验证，比捡到一次收藏品更能说明玩家学到了可迁移的线索。 |
| 问“什么时候能走这条路”，再让玩家在全新存档演示 | 可以发现一类画面表现问题：碰撞始终开放，但玩家以为刚才捡到的东西开了门。 |

这份练习是对演讲的应用，尚未采集真人试玩数据。项目面试里可以拿一张平面图、一对仅改了补给位置的截图，以及分别记录首访与回程的表格，解释哪一种观察会让自己保留或调整这条支路。

<details>
<summary>按录像时间核对 18 处官方英语字幕</summary>

时间链接定位到本文的讨论，右栏打开相应时刻附近的大会 VTT 字幕分片。可在[官方播放器](https://gdcvault.blazestreaming.com/?id=8b6871c16f5947af945016dfe6c65592)的进度条选择同一时刻。

| 本文时间点 | 字幕片段 |
| --- | --- |
| [07:28](#tunic-0728) | [秘密的三个阶段](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_75.vtt) |
| [15:56](#tunic-1556) | [方碑与地面上的线](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_159.vtt) |
| [16:24](#tunic-1624) | [方碑与线路汇合](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_164.vtt) |
| [28:49](#tunic-2849) | [软门槛的定义](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_288.vtt) |
| [29:17–29:40](#tunic-2917) | [守卫的应对方法](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_293.vtt) |
| [29:29](#tunic-2929) | [从高处进攻或绕行](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_295.vtt) |
| [32:06](#tunic-3206) | [讲者为何在意解锁的错觉](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_321.vtt) |
| [32:55](#tunic-3255) | [跨页提示](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_329.vtt) |
| [35:55](#tunic-3555) | [木棍](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_359.vtt) |
| [36:09](#tunic-3609) | [99% 的说法](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_361.vtt) |
| [36:26](#tunic-3626) | [支路约 15%](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_364.vtt) |
| [36:44](#tunic-3644) | [台阶、桥与道具](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_367.vtt) |
| [37:02–37:34](#tunic-3702) | [回程后的再发现](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_370.vtt) |
| [50:26](#tunic-5026) | [区域设计](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_504.vtt) |
| [50:38](#tunic-5038) | [后期谜题的实现](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_506.vtt) |
| [52:44–53:10](#tunic-5244) | [关于穷举的问答](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_530.vtt) |
| [59:15](#tunic-5915) | [听众的问题](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_592.vtt) |
| [59:26–59:39](#tunic-5926) | [讲者回答](https://cdn-a.blazestreaming.com/out/v1/8b6871c16f5947af945016dfe6c65592/38549d9a185b445888c6fbc2e2e792e9/d6c05b03b1dd4b2ead9ff5321d80459b/cbf0efaa7e8742959383a02621409d7c/index_3_0_595.vtt) |

</details>
