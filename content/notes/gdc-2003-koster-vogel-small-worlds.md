---
title: "六位玩家各认识两个人，为什么求助送不到另外半个服？"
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

新手的船坏了。队里的两位熟人都不会修，但其中一人昨天刚和造船师一起送过货。如果游戏让他找得回昨天的搭档，一次普通合作就可能替三个人解决问题。假如好友列表不断增长，列上的人却总是同一支小队，新手也可能始终打听不到造船师。这个自拟场景提出了讲义里的一个设计问题：怎样让玩家既能找回老伙伴，又有机会联系圈子外的人？[讲义第 104 页，新手如何找到跨群联系](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=104)

**阅读依据**　《Small Worlds: Competitive and Cooperative Structures in Online Worlds》是 GDC 2003 的游戏设计演讲。Vault 署名 Raph Koster、Richard Vogel，Koster 在自己的网站上将合讲者写作 Rich Vogel。本文逐页阅读 Koster 公开的 125 页扩写讲义。第一页署名 Koster。他在 2003 年 3 月 7 日已经宣布扩写版上线，并说明公开版补充了图论解释、社交网络讨论，以及写成文字的设计建议。下文以 PDF 页序定位观点，无法据此还原台上两人的逐句对话。[作者发布公告](https://www.raphkoster.com/2003/03/07/quick-update/) · [扩写范围](https://www.raphkoster.com/games/presentations/small-worlds-competitive-and-cooperative-structures-in-online-worlds/) · [大会录音条目](https://gdcvault.com/play/1022717/Small-Worlds-Competitive-and-Cooperative)

## 公会有多少人，还缺哪一种联系？

第 30 页的《Ultima Online》公会规模图有一行决定解读方式的小字。采样日期为 2002 年 12 月 23 日，每个服务器只取按人数排名的前十个公会，并采用官网对资深成员的计数方式。Koster 把约 150 人标为曲线的弯折处，在第 32 页又从频数图提出约 60 人可能是合适规模。样本排除了榜单外的小公会，也没有记录成员留存、求助响应率或游玩是否愉快。仅凭这组数据给新游戏设定 60 人上限，连想改善的结果都还没有选定。[第 30 页，取样脚注](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=30) · [第 32 页，作者的推论](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=32)

设计新手求助时，更具体的问题是：他已经认识的人，能否把请求带到另一个有不同技能的圈子？讲义把熟人之间互相认识的紧密小群，与连接不同小群的关系分开讨论，最后建议给新手安排合适的搭档、允许多重公会身份，以及提醒玩家重新联系偶遇过的人。一次组队记录能证明双方共同完成过任务。关系的亲疏、对方今天是否在线、是否愿意帮忙，都还要另外观察。[第 14–19 页，强弱关系与邻居间连接](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=14) · [第 104 页，具体建议](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=104)

## 六条合作记录能组成两种完全不同的服

以下是本站的纸面实验。假设沿途的人都能转交请求，先忽略转交耗时和拒绝。固定六名玩家 A 至 F，每人上周与两位不同搭档合作。每条线代表一对玩家共同完成过任务，双向计一次。只考察能否经这些既有联系人转达请求。世界频道、自动匹配和陌生人私信都不在模型里。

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

六人一共能组成 6 × 5 ÷ 2 = 15 对。左栏每个三人队内部有三对，两个队合计六对，其余九对无法转达。右栏的圆环上，相隔一步、两步、三步的分别有六对、六对、三对，所以平均距离为 (6 × 1 + 6 × 2 + 3 × 3) ÷ 15 = 1.8。只报“平均距离越小越好”，左栏会赢，因为最难联系的九对根本没有进入它的分母。只报“能联系到的人越多越好”，又会漏掉右栏失去的共同熟人。第 17–19 页用图说明的聚类，在这里可以逐人检查：A 的两位搭档之间有没有那条线？[讲义第 17–19 页，聚类示意](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=17)

再留一道复核题：保留左栏六条线，额外安排 C 和 D 一起运一次货。两组之间的九对现在都能经人介绍，但如果 C 今天缺席且不能转达，剩下五人里 A、B 仍互通，D、E、F 仍互通，能联系上的只有 1 + 3 = 4 对，总共可组成 10 对。在同一个“C 缺席”条件下，原来的圆环还能沿 B–A–F–E–D 走通，剩下 10 对都可达。一次跨公会活动打开了联系，也可能把所有介绍工作压在同一个人身上。

## 推荐谁，能改变下一周的关系图

原型组可能看过那九对失联的玩家，决定给每个人都推荐本周帮助次数最多的人。第 79 页讨论了这样一种连接规律：已有联系越多，得到新联系的机会也可能越多。第 100 页将类似的积累优势放到持久阵营对局中讨论，第 110 页提出应当让不同活动中的成绩都能得到承认。放回造船场景：每次修船都给同一张总榜加分，再按总榜决定谁排在求助列表最上端，这两条看似独立的规则会反复强化同一个熟手。可以先把“此刻有空修船”作为筛选条件，在同等匹配的候选中轮换展示，再检验新搭档是否有机会得到第二次邀请。这是本站的产品假设，讲义里的历史模型并未测量这套界面。[第 79 页，联系如何积累](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=79) · [第 100 页，阵营之间的转移](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=100) · [第 110 页，承认多种贡献](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=110)

## 把偶遇变成下次还用得上的关系

讲义的《EverQuest》案例提供了另一个观察角度。多个公会争取同一处位面团队活动的资源时，玩家自发形成了预约和优先次序。作者把这件事与重复互动放在一起讨论：同一批人预期还会相遇，才有机会用下一次的合作回应上一次的经历。这里值得查的是谁能进入下一次安排。只显示公会会长的联系入口，能让老团队约上时间，刚修过一次船的新手仍很难找到昨天的搭档。[第 66–68 页，重复互动与《EverQuest》](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=66) · [第 114 页，持续身份与再次相遇](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=114)

可以做一个一周原型。先保留原有组队入口，在运货结算页为双方各放一个可选的“下次再搭档”。双方同意后，下次发布限时求助时可邀请上次的搭档。测试前约定三项观测：发出求助的新人里有多少得到回应，回应中有多少来自原小队之外，以及上周共同完成过任务的搭档有多少主动再次组队。分别记录未获回应和当时没有可用搭档的请求，否则平均等候时间仍可能犯上面那个分母错误。在固定观察窗口内，再查跨队回应有多少只来自同一位玩家。如果消息发多了、桥接的人只有一个，下一版值得试的是给愿意接班的第二位搭档留入口。这个实验与指标属于本站设计，讲义提供的是弱关系、再次见面和多重群体身份这三个切入点。[第 104 页，新手如何结识圈外人](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=104) · [第 117 页，多重群体身份](https://www.raphkoster.com/wp-content/uploads/2026/07/GDC-2003-Design-talk-Small-Worlds2.pdf#page=117)
