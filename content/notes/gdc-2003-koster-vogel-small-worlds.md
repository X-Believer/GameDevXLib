---
title: "一艘破船与一纸讲义：为什么我们要重读 2003 年的“小世界”"
subtitle: "从 Raph Koster 与 Rich Vogel 的 GDC 2003 演讲出发，手算两张合作关系图，再为新手求助和老伙伴重聚分别设计入口。"
kind: "GDC 精读"
group: "GDC 2003"
year: "2003"
categories: ["gdc", "design"]
speakers: ["Raph Koster", "Rich Vogel"]
sourceAuthors: ["Raph Koster"]
keywords: ["Richard Vogel", "Small Worlds", "多人游戏", "公会", "弱关系", "聚类系数", "重复博弈", "社交匹配", "EverQuest", "Ultima Online", "社区设计"]
status: "讲义精读"
related: ["gdc-2010-social-context", "gdc-2004-reynolds-borders", "gdc-2009-left-4-dead"]
sources:
  - label: "Raph Koster · 125 页公开扩写讲义"
    url: "https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf"
  - label: "作者的场次说明 · 扩写范围与合讲者"
    url: "https://www.raphkoster.com/games/presentations/small-worlds-competitive-and-cooperative-structures-in-online-worlds/"
  - label: "2003 年 3 月 7 日 · 作者发布扩写版的公告"
    url: "https://www.raphkoster.com/2003/03/07/quick-update/"
  - label: "GDC Vault · Game Design 场次与录音入口"
    url: "https://gdcvault.com/play/1022717/Small-Worlds-Competitive-and-Cooperative"
---

设想这样一个场景：一名刚入坑的新手玩家船只受损，亟需修理。他自己并不认识任何造船师，但他的固定队队友前不久刚好与圈子外的一位造船师合作完成过任务。这位队友能否顺理成章地充当中间人，把求助信息传递过去？这是我们为探讨在线游戏社交结构而虚构的一个切入点。 [讲义第 104 页，新手如何找到跨群联系](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=104)

在游戏设计领域，网络结构对玩家合作的影响并非新话题。早在 2003 年的游戏开发者大会（GDC 2003）上，Raph Koster 和 Richard Vogel 就曾联袂发表题为《Small Worlds: Competitive and Cooperative Structures in Online Worlds》的演讲。为了理清早期设计者对社交拓扑的思考，本站逐页研读了 Koster 署名的公开 125 页扩写讲义。需要说明的是，作者在 2003 年 3 月 7 日便已公告过，这份扩写版补充了图论概念、社交机制讨论以及具体的文字设计建议，因此讲义文本并不能逐句等同于当年的现场演讲实录。 [作者发布公告](https://www.raphkoster.com/2003/03/07/quick-update/) · [扩写范围](https://www.raphkoster.com/games/presentations/small-worlds-competitive-and-cooperative-structures-in-online-worlds/) · [大会录音条目](https://gdcvault.com/play/1022717/Small-Worlds-Competitive-and-Cooperative)

<span id="公会有多少人还缺哪一种联系" aria-hidden="true"></span>

## 讲义里的真实边界：150 人弯折、约 60 人猜想与弱关系

第 30 页的《Ultima Online》公会规模图有一行决定解读方式的小字。采样日期为 2002 年 12 月 23 日，每个服务器只取按人数排名的前十个公会，并采用官网对资深成员的计数方式。Koster 把约 150 人标为曲线的弯折处，在第 32 页又从频数图提出约 60 人可能是合适规模。样本排除了榜单外的小公会，也没有记录成员留存、求助响应率或游玩是否愉快。仅凭这组数据给新游戏设定 60 人上限，连想改善的结果都还没有选定。 [第 30 页，取样脚注](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=30) · [第 32 页，作者的推论](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=32)

在具体的机制讨论中，讲义提到了弱关系的桥梁价值、为新人匹配合适搭档的必要性、让玩家重遇偶遇之人的设计，以及允许玩家拥有多重公会归属的思路。回到我们开篇虚构的修船困境，游戏系统绝不能做一厢情愿的假设：两个玩家在历史上完成过一次任务合作，既不能证明他们私交甚笃，也无法保证在新人求助的当下，那位中间人恰好在线且愿意伸出援手。 [第 14–19 页，强弱关系与邻居间连接](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=14) · [第 104 页，具体建议](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=104) · [第 117 页，多重群体身份](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=117)

<span id="六条合作记录能组成两种完全不同的服" aria-hidden="true"></span>

## 六条合作记录组成的两种结构

为了剥离复杂变量、纯粹观察连接结构如何影响信息传递，本站设计了一个极简的纸面图论实验。我们设定了一个包含 A 到 F 共六名玩家的微型社区，每人恰好拥有两名有过合作记录的搭档，整个网络共有六条无向边。实验设定只有共同完成过任务的双向联系人才能帮忙转达请求，且在理想化前提下暂不计入沟通耗时与拒绝概率。

我们对比了两种截然不同的拓扑结构。第一种是完全分裂的两个独立三角形，即 A、B、C 互为搭档（AB、BC、CA），D、E、F 互为搭档（DE、EF、FD）。第二种则是首尾相连的六人圆环（AB、BC、CD、DE、EF、FA）。在信息可达性（包含直接联系人）上，双三角形结构中仅有 6 对玩家能够彼此触达（6/15），而圆环结构则实现了全网 15 对玩家的完全连通（15/15）。如果看局部凝聚力，双三角形中 6 个人全部拥有“两位邻居彼此也合作过”的紧密关系（6/6），圆环中这一比例则为零（0/6）。有趣的是，若仅对可达的配对计算平均最短路径，双三角形的均值是 1 步，而圆环的均值是 1.8 步（包含 6 对一步直达、6 对两步转达和 3 对三步转达）。这组推演揭示了一个评估盲区：如果设计师只盯着平均路径长度，就会彻底漏掉双三角形里那 9 对根本无法建立联系的孤岛玩家；反之，如果只看全局可达率，又会忽视圆环结构中缺乏共同熟人背书的脆弱性。 [讲义第 17–19 页，聚类示意](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=17)

<picture>
  <source media="(max-width: 560px)" srcset="../../labs/six-partners-narrow.webp" width="470" height="722">
  <img src="../../labs/six-partners-wide.webp" width="954" height="354" loading="lazy" decoding="async" alt="同样六人、每人两位搭档。两个三角形分成两组，A 的求助到不了 E。连成一个环后，A 可以经 F 把请求送到 E。">
</picture>

| 上周的合作记录 | 封闭的两队 | 串成一圈 |
| --- | --- | --- |
| 六条不同的线 | AB、BC、CA / DE、EF、FD | AB、BC、CD、DE、EF、FA |
| 直接搭档数 | 每人 2 位 | 每人 2 位 |
| 可经人转达的玩家对，含直接搭档 | 6 / 15 | 15 / 15 |
| 两位搭档之间也合作过的玩家 | 6 / 6 | 0 / 6 |
| 只对可达玩家对求平均，最短联系需要走几条线 | 1 | 1.8 |

进一步做结构抗毁性推演更能说明问题。假如我们在两个三角形之间架起一座桥梁，增加一条 C 与 D 之间的连线，此时全网看似打通了。但只要 C 因故离线或无法转达，移除节点 C 后，剩余五人中就只剩下 4 对玩家还能互达（4/10）。相比之下，同样在圆环结构中移除节点 C，剩下的 B、A、F、E、D 依然能连成一条完整的长链，任意两人之间的可达率仍保持在 10/10。

<span id="推荐谁能改变下一周的关系图" aria-hidden="true"></span>

## 从历史经验到当代产品提案：打破“马太效应”与设计一周验证原型

原型组可能看过那九对失联的玩家，决定给每个人都推荐本周帮助次数最多的人。第 79 页讨论了这样一种连接规律：已有联系越多，得到新联系的机会也可能越多。第 100 页将类似的积累优势放到持久阵营对局中讨论，第 110 页提出应当让不同活动中的成绩都能得到承认。放回造船场景：每次修船都给同一张总榜加分，再按总榜决定谁排在求助列表最上端，这两条看似独立的规则会反复强化同一个熟手。可以先把“此刻有空修船”作为筛选条件，在同等匹配的候选中轮换展示，再检验新搭档是否有机会得到第二次邀请。这是本站的产品假设，讲义里的历史模型并未测量这套界面。 [第 79 页，联系如何积累](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=79) · [第 100 页，阵营之间的转移](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=100) · [第 110 页，承认多种贡献](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=110)



## 把偶遇变成下次还用得上的关系

对于如何促进跨圈层的重复相遇，讲义曾举过《无尽的任务》（EverQuest）的例子：当时服务器里的多个公会为了争夺位面团队活动资源，自发形成了一套预约排队与优先次序机制，这种制度化的碰面催生了跨公会的协作默契。受此启发，本站拟定了一项为期一周的产品实验提案，用于验证游戏内互助与弱关系破冰的实际效果。该方案在保留原有社交与组队入口的基础上，于运货任务结算界面增加一个双向确认机制：只有当合作双方都自愿勾选“下次再搭档”时，系统才向彼此开放后续的直接再邀请权限。 [第 66–68 页，重复互动与《EverQuest》](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=66) · [第 114 页，持续身份与再次相遇](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=114)

在为期一周的测试中，我们建议重点观测三项核心指标：发出求助请求的新人中究竟有多少人获得了实质回应、这些回应中有多少比例来自新人原有的固定小队之外，以及前一周结识的新搭档在次周主动重新组队的频率。在数据埋点与归因分析时，团队必须严格区分“发出请求但无人回应”与“发请求时系统内根本无人可选”这两种情况，从而规避等待均值统计中常见的选择偏差；同时还要密切追踪跨队回应的分布，确认这些宝贵的外部援助究竟是广泛分布的社区红利，还是仅仅依赖于少数几个热心肠的“超级节点”。以上关于修船推演及一周测试的机制均属待验证的产品假设，旨在为当下的社交系统迭代提供可落地的实验抓手。 [第 104 页，新手如何结识圈外人](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=104)
