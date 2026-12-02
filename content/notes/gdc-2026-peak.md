---
title: "《PEAK》怎样用一条体力栏，让两个人一起决定怎么走？"
subtitle: "Nick Kaman 回顾一次 28 天的联合开发。背包、单册指南、幽灵和每日山体，让队友在不同的时候有理由开口。"
kind: "GDC 精读"
group: "GDC 2026"
year: "2026"
categories: ["gdc", "design"]
keywords: ["PEAK", "Nick Kaman", "Aggro Crab", "Landfall", "合作设计", "体力栏", "每日地图", "Game Jam", "原型"]
speakers: ["Nick Kaman"]
status: "全场转录精读"
related: ["gdc-2026", "gdc-2009-left-4-dead", "design-blockout-playtest"]
sources:
  - label: "GDC Vault · 正式场次、讲者及录像"
    url: "https://www.gdcvault.com/play/1035941/Putting-the-Friends-in-Friendslop"
  - label: "GDC Vault · 带英语字幕的大会播放器"
    url: "https://gdcvault.blazestreaming.com/?id=eb299ce786644681937fb41764f4635a"
  - label: "Game Developer · Beth Elderkin 与 Sam Carlisle 的另场访谈"
    url: "https://www.gamedeveloper.com/production/gdc-side-quest-exploring-co-development-opportunities-with-sam-carlisle"
---

设想你站在岩壁下，还能爬一小段。朋友体力充足，他可以先走，也可以从你背上取走一件东西，让你够到下一处落脚点。两种行动都符合规则。怎样让他察觉第二种选择，又愿意留下来？Aggro Crab 的 Nick Kaman 在 GDC 2026 独立开发专场讲了《PEAK》团队怎样逐步做出这种局面。本文根据官方播放器的完整英语字幕整理。

**[播放 GDC 官方全场录像（30:10）](https://gdcvault.blazestreaming.com/?id=eb299ce786644681937fb41764f4635a)**　[查看场次与讲者](https://www.gdcvault.com/play/1035941/Putting-the-Friends-in-Friendslop)

回看某一段时，在播放器进度条上选择正文标出的分、秒。要分享某段笔记，可在文末的字幕索引复制“本文位置”的链接。

## 第三天的决定也给开发者出了一道测试题

第二天，团队已有能爬墙的角色。<time id="peak-1045" datetime="PT10M45S"><code>10:45</code></time> 第三天，他们让饥饿、受伤和携带物品的重量占用同一条体力栏。占得越多，能用于攀爬的部分就越短。由此，一件物品留不留在背上，能影响眼前这段墙还能不能爬完。队友替你拿走东西，也跟着承担它的重量。这套规则把库存里的取舍放到了两个人都必须通过的地形上。

<time id="peak-1112" datetime="PT11M12S"><code>11:12</code></time> 到第七天，联网、布娃娃和绳索已有可玩的原型。Kaman 回忆，绳索当时还有严重问题，但大家已经能判断一个新点子值不值得做。<time id="peak-1146" datetime="PT11M46S"><code>11:46</code></time> 它会让玩家在墙上寻找或避开什么？会增加或消除占据体力栏的状态吗？这两个问题让成员能够各自试做。<time id="peak-1320" datetime="PT13M20S"><code>13:20</code></time> 第 28 天，核心体验已经做到火山区域。菜单、界面、游戏流程和徽章仍在之后数月补齐。<time id="peak-1416" datetime="PT14M16S"><code>14:16</code></time> 讲者把从最初讨论到发售的总周期算作四个半月。

## 谁能碰到物品，谁能读到信息

<time id="peak-1538" datetime="PT15M38S"><code>15:38</code></time> 背包还背在身上时，可以请朋友从背后取物。如果同一个按钮总能独自取走所有东西，站在你身后的人就少了一件能帮忙的事。指南又把另一种主动权交给队友。一时间只有一人能读，读者要向其他人转述。<time id="peak-1606" datetime="PT16M6S"><code>16:06</code></time> 指南开篇还请玩家记得帮助落后的朋友。按 Kaman 的观察，玩家会在有人先行时主动提起这条约定。一个人有信息，一个人有行动机会，一句提醒因此可以改变下一步。

<time id="peak-1750" datetime="PT17M50S"><code>17:50</code></time> 到岔路，这种分工可以换人。有人先看到好爬的路径，有人记得哪种蘑菇有毒，队员可以指示位置、商量走法。<time id="peak-1831" datetime="PT18M31S"><code>18:31</code></time> 死亡还会再换一次分工。幽灵保留与朋友说话的能力，并获得较高视点。讲者强调的是留在队里的这位玩家又能提供什么。复盘合作关时可以具体问，死亡玩家在接下来的一分钟里，是否还有别人能据以行动的消息可传？

## 同一座山在第二次尝试时有什么价值

<time id="peak-1853" datetime="PT18M53S"><code>18:53</code></time> 据 Kaman 介绍，团队当时无法在玩家设备上实时生成这些地图，于是在 Unity 编辑器中一次预烘焙 14 张。到演讲时，仍要每两周用补丁送入下一批。<time id="peak-1907" datetime="PT19M7S"><code>19:07</code></time> 对玩家而言，这意味着当天失败后还可以重试同一座山。第一次试出的落脚点在第二次仍然有用，其他队伍也认得大家正在讨论的那段难路。这里的代价很具体。固定地图给经验留下了一天的使用期，也让团队承担持续制作与交付地图的工作。

同样值得区分的是团队能力。<time id="peak-2321" datetime="PT23M21S"><code>23:21</code></time> Landfall 已做过多次这样的原型，掌握了联网布娃娃相关技术。<time id="peak-2524" datetime="PT25M24S"><code>25:24</code></time> Kaman 坦言游戏上线后难以更新，玩家一直在报告缺陷。<time id="peak-2615" datetime="PT26M15S"><code>26:15</code></time> 发售时两个团队已有社群与宣发经验，也保留了质量测试。拿这次 jam 作排期参照之前，最好先列出自己能直接复用的技术、还有待解决的问题，以及上线后要由谁承担更新。

<time datetime="PT28M19S"><code>28:19</code></time> 演讲最后又回到工作室。Kaman 说，这次经历让他重新看待自己在上一个项目里事事参与的做法。回到西雅图后，团队调过桌子，让同事一转身就能给别人看屏幕。周三提供午餐，成员仍可选择在家办公。每两周留一个周五，给大家做与主项目无关的尝试。前面那道关于墙和体力栏的测试题，给这种分工提供了前提。成员知道什么样的点子值得试，也容易找到能马上给反应的人。（这段讨论至 `29:37`。）

## UE 灰盒练习：同一件行李能否帮到两个人

下面是本站设计的双人实验，数值、恢复规则和地形都由编辑设定。可以先手算，再用一个双人 PIE 灰盒重做。两名玩家的标称体力上限均为 100，当前均已回满至各自可用上限。A 的饥饿占 14、受伤占 9、携带物品占 17，故可用 60。B 起初可用 78。直达上层平台要连续消耗 66，体力恰好用尽也算到达。

| 在墙底作出的决定 | A 可用 | B 可用 | 直达结果 |
| --- | ---: | ---: | --- |
| 各背各的 | 60 | 78 | A 差 6，B 余 12 |
| B 替 A 背走占 12 的行李 | 72 | 66 | 两人都能到，分别余 6 和 0 |
| 保持分担，给 B 再增加占 3 的状态 | 72 | 63 | B 差 3，两人需要重新商量 |

在同一灰盒旁设一条绕路，两段分别耗 30 和 36，中间平台能恢复至当前可用上限。第三组条件下 B 走第一段还剩 33，恢复至 63 后走第二段还剩 27。这样，拒绝接手行李、改走绕路同样是可解释的选择。测试时用相同初始位置分别试玩两种界面，一种让两人都能查看路线消耗，另一种只让持图者看到。不同小组轮换两种界面的出场顺序。记录谁先提出转移、谁先提出改道、转述之后是否真的改变路线。只数开口次数，会把一直重复数字的操作负担也当成合作。

**材料范围。** 本场由 Nick Kaman 单独主讲，英语字幕覆盖开场至致谢。讲者提到演前问答，这段问答未收入公开录像。部分演示只在语音前后留下说明，本笔记据讲者口述还原设计。另一期 GDC Side Quest 是 Beth Elderkin 与 Sam Carlisle 讨论外部开发合作的访谈，并非《PEAK》的制作问答。[GDC 播放器](https://gdcvault.blazestreaming.com/?id=eb299ce786644681937fb41764f4635a) · [GDC Side Quest 原始节目](https://www.gamedeveloper.com/production/gdc-side-quest-exploring-co-development-opportunities-with-sam-carlisle)

<details>
<summary>核对 14 个时间标记的官方英语字幕</summary>

下表的时间链接回到本文相应句子，可复制链接分享。右栏打开大会官方的短字幕文件（VTT）。要看录像，请使用正文开头的播放器。

| 本文位置 | 官方字幕片段（VTT） |
| --- | --- |
| [10:45](#peak-1045) | [第三天的体力栏](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_107.vtt) |
| [11:12](#peak-1112) | [第七天的原型](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_111.vtt) |
| [11:46](#peak-1146) | [新点子的判断依据](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_117.vtt) |
| [13:20](#peak-1320) | [第 28 天](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_133.vtt) |
| [14:16](#peak-1416) | [完整周期](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_142.vtt) |
| [15:38](#peak-1538) | [背包取物](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_156.vtt) |
| [16:06](#peak-1606) | [指南的第一条约定](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_160.vtt) |
| [17:50](#peak-1750) | [讨论路线](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_178.vtt) |
| [18:31](#peak-1831) | [幽灵的视野与语音](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_185.vtt) |
| [18:53](#peak-1853) | [编辑器预烘焙](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_188.vtt) |
| [19:07](#peak-1907) | [重试与当天的共同话题](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_191.vtt) |
| [23:21](#peak-2321) | [团队已有经验](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_233.vtt) |
| [25:24](#peak-2524) | [维护代价](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_253.vtt) |
| [26:15](#peak-2615) | [留下的 QA 环节](https://cdn-a.blazestreaming.com/out/v1/75e8961b5b0542208f8d2d32de86131f/38549d9a185b445888c6fbc2e2e792e9/9274e99402ae4844b62216be0fdd65a4/cbf0efaa7e8742959383a02621409d7c/index_4_0_262.vtt) |

</details>
