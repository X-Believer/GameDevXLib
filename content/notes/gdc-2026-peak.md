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

站在岩壁下方，你剩余的体力只够向上攀爬一小段距离。此时，体力充沛的队友面临两个选择：要么直接先行，要么从你背上接过一件行李，让你得以够到下一块落脚点。《PEAK》的设计重点，正是让队友看清后一种协助方式，并愿意为此稍作停留。在 GDC 2026 独立开发专场中，Aggro Crab 的 Nick Kaman 回顾了这一协作机制的成形过程，本文依据官方播放器的完整英语字幕整理。

**[播放 GDC 官方全场录像（30:10）](https://gdcvault.blazestreaming.com/?id=eb299ce786644681937fb41764f4635a)**　[查看场次与讲者](https://www.gdcvault.com/play/1035941/Putting-the-Friends-in-Friendslop)

回看具体片段时，可在播放器进度条上定位正文标出的分、秒；若需分享某段笔记，可在文末的字幕索引中复制“本文位置”的链接。

<span id="第三天的决定也给开发者出了一道测试题" aria-hidden="true"></span>
## 一条体力栏如何把库存取舍推上岩壁

开发进行到第二天时，团队已经做出能够爬墙的角色。

<time id="peak-1045" datetime="PT10M45S"><code>10:45</code></time> 到了第三天，开发团队将饥饿、受伤以及携带物品的重量统一纳入同一条体力栏中。这些状态占据的空间越多，玩家真正可用于攀爬的体力上限就越短。在这一规则下，背包里是否留着某件物品，会直接决定眼前这段岩壁能否爬完；而队友替你拿走物品后，也必须同步承担它的重量。库存里的取舍由此被直接放到了两人都必须通过的地形上。

<time id="peak-1112" datetime="PT11M12S"><code>11:12</code></time> 开发推进至第七天，联网、布娃娃以及绳索均已做出可供测试的原型。Kaman 回忆，当时绳索系统仍存在严重问题，但团队成员已经能够判断一个新点子是否值得继续推进。

<time id="peak-1146" datetime="PT11M46S"><code>11:46</code></time> 团队在评估新创意时主要考察两个问题：第一，它会让玩家在墙上寻找或避开什么；第二，它会增加还是消除占据体力栏的状态。这两个判断标准让成员能够各自独立试做并验证想法。

<time id="peak-1320" datetime="PT13M20S"><code>13:20</code></time> 第 28 天，游戏的核心体验已经制作到火山区域，而菜单、界面、完整游戏流程和徽章则在随后的数月里逐步补齐。

<time id="peak-1416" datetime="PT14M16S"><code>14:16</code></time> Kaman 将从最初讨论到游戏正式发售的总周期计算为四个半月。

<span id="谁能碰到物品谁能读到信息" aria-hidden="true"></span>
## 谁能触碰物品，谁能掌握信息

<time id="peak-1538" datetime="PT15M38S"><code>15:38</code></time> 当背包仍背在玩家身上时，玩家可以请队友从背后直接取物。如果同一个按键总是允许玩家独自取走所有物品，站在身后的队友就少了一件能够帮上忙的事情。游戏中的指南也将另一种主动权交给了队友：同一时间只能有一人阅读指南，阅读者需要把其中的内容转述给其他人。

<time id="peak-1606" datetime="PT16M6S"><code>16:06</code></time> 指南在开篇就提醒玩家记得帮助落后的伙伴。根据 Kaman 的观察，当队伍里有人先行一步时，玩家会主动提起这条约定。一个人掌握信息，另一个人拥有行动时机，一句及时的提醒便能改变接下来的路线。

<time id="peak-1750" datetime="PT17M50S"><code>17:50</code></time> 行进到岔路口时，这种分工还会随着局势在队员之间流转。有的玩家先看到更好攀爬的路径，有的玩家记得哪种蘑菇有毒，队员之间可以互相指示位置并商量具体走法。

<time id="peak-1831" datetime="PT18M31S"><code>18:31</code></time> 角色死亡则会再次重塑团队分工。化作幽灵的玩家依然保留与同伴对话的能力，同时还能获得更高的观察视点。讲者着重强调的是，留在队伍里的这名玩家究竟还能为团队提供什么支持。在复盘合作关卡时，开发者可以提出一个具体的检验问题：死亡玩家在接下来的一分钟内，是否还有其他队友能够据以采取行动的信息可以传递。

<span id="同一座山在第二次尝试时有什么价值" aria-hidden="true"></span>
## 固定地图的代价、团队基础与工作流调整

<time id="peak-1853" datetime="PT18M53S"><code>18:53</code></time> 据 Kaman 介绍，团队当时无法在玩家设备上实时生成这些山体地图，因此选择在 Unity 编辑器中一次性预烘焙 14 张地图。截至演讲时，团队仍需要每两周通过补丁向游戏内送入下一批新地图。

<time id="peak-1907" datetime="PT19M7S"><code>19:07</code></time> 对玩家而言，这种做法意味着当天攀登失败后，依然可以重新挑战同一座山。第一次试探出的落脚点在第二次尝试时仍然有效，其他玩家队伍也能认出大家正在讨论的那段难路。不过，这项设计带来的代价同样具体：固定地图使玩家积累的路线经验只有一天的使用期限，同时也让开发团队背负了持续制作和交付地图的长期工作。

在评估这类开发模式时，团队原有的技术积累同样需要区分看待。

<time id="peak-2321" datetime="PT23M21S"><code>23:21</code></time> Landfall 此前已经制作过多次此类原型，掌握了联网布娃娃相关的核心技术。

<time id="peak-2524" datetime="PT25M24S"><code>25:24</code></time> Kaman 也坦言，游戏上线后更新并不容易，玩家一直在持续报告各类缺陷。

<time id="peak-2615" datetime="PT26M15S"><code>26:15</code></time> 在游戏发售时，两个团队都已经具备社群运营与市场宣发经验，同时也保留了质量测试环节。在参考这次 game jam 的排期之前，团队最好先清点清楚三件事：哪些现有技术可以直接复用、还有哪些技术难题有待解决，以及产品上线后究竟由谁来承担持续更新的责任。

<time datetime="PT28M19S"><code>28:19</code></time> 演讲的最后又回到了工作室内部的协作方式。Kaman 提到，这次开发经历让他重新审视自己在上一个项目中事事亲力亲为的做法。回到西雅图后，团队调整了办公桌的摆放布局，让同事一转身就能向旁边的人展示屏幕。工作室在周三提供午餐，成员依然可以选择在家办公，并且每两周留出一个周五，让大家自由尝试与主项目无关的创意。前面确立的那道关于岩壁与体力栏的测试题，为这种分权试做提供了前提——成员清楚什么样的点子值得动手尝试，也更容易找到能立刻给出反馈的同伴（相关讨论持续至 `29:37`）。


## UE 灰盒练习：同一件行李能否帮到两个人

以下双人实验由本站编辑设计，其中的数值、恢复规则与地形条件均由编辑设定，可供同行先进行手算推演，再搭建双人 PIE 灰盒进行重现。实验设定两名玩家的标称体力上限均为 100，且当前均已恢复至各自可用的体力上限。其中，玩家 A 因饥饿占据 14 点、受伤占据 9 点、携带物品占据 17 点，当前可用体力为 60；玩家 B 起初可用体力为 78。若不作停顿直接攀爬至上层平台，需要连续消耗 66 点体力，体力在抵达瞬间恰好耗尽也算成功。

| 在墙底作出的决定 | A 可用 | B 可用 | 直达结果 |
| --- | ---: | ---: | --- |
| 各背各的 | 60 | 78 | A 差 6，B 余 12 |
| B 替 A 背走占 12 的行李 | 72 | 66 | 两人都能到，分别余 6 和 0 |
| 保持分担，给 B 再增加占 3 的状态 | 72 | 63 | B 差 3，两人需要重新商量 |

在同一个灰盒场景旁增设一条绕行路线，该路线分为两段，分别消耗 30 点和 36 点体力，中间设有一处可让体力恢复至当前可用上限的平台。在表格中的第三组条件下，玩家 B 走完第一段后还剩 33 点体力，在中间平台恢复至 63 点后继续走完第二段，最终还剩 27 点体力。由此可见，在特定状态下拒绝接手行李并改走绕路，同样是一个逻辑自洽的选择。

进行双人测试时，可从相同的初始位置出发，分别试玩两种信息界面：一种允许两名玩家同时查看路线体力消耗，另一种则仅允许持图者看到消耗数值，不同测试小组需轮换两种界面的体验顺序。测试过程中应重点记录谁先提出转移行李、谁先提出改道，以及信息转述之后队伍是否真正改变了行进路线。如果仅仅统计玩家的开口次数，就会把反复核对数字的操作负担误算作有效合作。

## 材料范围与字幕索引

本场演讲由 Nick Kaman 单独主讲，官方英语字幕覆盖从开场至致谢的全部内容。讲者在演讲中提到过一场演前问答，但该环节未收入公开录像中；部分演示画面仅在语音前后留有简短说明，本文笔记依据讲者口述内容还原设计细节。此外，另一期名为 GDC Side Quest 的节目是 Beth Elderkin 与 Sam Carlisle 探讨外部开发合作的访谈，并非《PEAK》的制作问答。[GDC 播放器](https://gdcvault.blazestreaming.com/?id=eb299ce786644681937fb41764f4635a) · [GDC Side Quest 原始节目](https://www.gamedeveloper.com/production/gdc-side-quest-exploring-co-development-opportunities-with-sam-carlisle)

<details>
<summary>核对 14 个时间标记的官方英语字幕</summary>

下表中的时间链接对应本文中的相应句子，复制链接即可直接分享；右栏可打开大会官方提供的短字幕文件（VTT）。若需观看完整录像，请使用正文开头的播放器。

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
