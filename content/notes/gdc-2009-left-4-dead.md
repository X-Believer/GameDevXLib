---
title: "《求生之路》为什么要等残局收完，才开始计算喘息时间？"
subtitle: "精读 Michael Booth 的 GDC 2009 讲义，沿着一次救助与一次补给选择，看 AI Director 如何给四人合作留出时间。"
kind: "GDC 精读"
group: "GDC 2009"
year: "2009"
categories: ["gdc","design"]
keywords: ["Left 4 Dead","求生之路","Michael Booth","Valve","AI Director","合作设计","资源分享","体验节奏","Peak Fade","可重玩性","强度估计","玩家测试","程序化内容"]
speakers: ["Michael Booth"]
status: "讲义精读"
sources:
  - label: "Valve · Replayable Cooperative Game Design: Left 4 Dead · 全 71 页讲义"
    url: "https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf"
  - label: "GDC Vault · 官方场次、讲者与录像"
    url: "https://www.gdcvault.com/play/1422/From-COUNTER-STRIKE-to-LEFT"
  - label: "Valve 出版物目录 · 2009 年 GDC 与 AIIDE 场次分别收录"
    url: "https://www.valvesoftware.com/en/publications"
related: ["gdc-2009","gdc-2010-social-context","design-blockout-playtest"]
---

假设调度器从此刻起停止安排新事件。刚才那件事还没结束，一位玩家仍在等朋友搭把手。对调度器来说负荷已经降了，对玩家来说一秒钟的休息都还没开始。Michael Booth 在《求生之路》讲义中单独画出一个退峰阶段，专门处理这两个时刻之间的差距。[第 39 页，四个节奏阶段](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=39)

**阅读依据**　GDC Vault 将场次登记为《From COUNTER-STRIKE to LEFT 4 DEAD: Creating Replayable Cooperative Experiences》，讲者 Michael Booth，所属公司 Valve。Valve 在 2009 年 3 月的出版物目录中将本场讲义列为《Replayable Cooperative Game Design: Left 4 Dead》。本文从封面到致谢读完 71 页，并核对了逐步展开的图示。可核验的全文材料是讲义，现场发言及问答的完整文字稿未取得。Valve 同年列出的《The AI Systems of Left 4 Dead》属于 AIIDE 会议。[GDC 场次与录像](https://www.gdcvault.com/play/1422/From-COUNTER-STRIKE-to-LEFT) · [Valve 出版物目录](https://www.valvesoftware.com/en/publications) · [讲义封面](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=1)

## 一份补给为什么值得交给陌生人？

Booth 把整支队伍当作设计中的一个玩家，选择的却是让四个人能够分别决定怎样帮忙。游戏里，队友需要帮助的状态清楚可见，给予援助的操作也简单。补给有限时，把物品留给自己有眼下的收益，把它交给队友则能保住团队下一段路的行动能力。角色还会自动报出局势与眼前目标，用简短的应答承认别人刚才给予的帮助。即使陌生人还没开麦，一次交换也能开始。[第 14 页，设计单位](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=14) · [第 25 页，角色语音](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=25) · [第 26–27 页，分享与求助](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=26)

可以据此追问自己的合作原型。测试者没有给队友补给，是没看见对方需要，还是看见了却认为留给自己更划算？把“何时注意到队友”“何时发起交付”“是否成功交付”分别记下来，三种故障就有不同的改法。只统计通关率，很容易把提示不清楚误判成玩家自私。

## 同一条路，什么值得让人记住，什么值得让人猜？

关卡作者可以挑好若干个合理的物资落点，由系统决定本局启用哪些。玩家第二次走同一张地图，记得一间储藏室值得看看，却无法确定这次进去一定有收获。绕路取物因此仍是队内要商量的选择。另一端，所有事件的时机和地点都固定下来，熟练玩家便能提前背好顺序，新人可能只剩追赶的份。[第 64 页，固定触发点与重玩](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=64) · [第 65 页，作者布置候选物资点](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=65)

讲义也举了警报器的例子。玩家走近时已经知道一项可能的后果，事情发生后又要等待那一后果到来。这段等待给交流留下了时间。由此可以做出两种都很紧张、体验却相差很大的版本。一个版本把变化藏到最后一帧，另一个版本先给听得懂的征兆，让四个人在接下来的几秒内决定等谁、放弃哪件物品。测试时问“你们在这几秒说了什么”，往往比问“够不够刺激”更容易发现差别。[第 29 页，预告与延迟](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=29) · [第 31 页，警报的两次预期](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=31) · [第 34 页，受约束的随机性](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=34)

## 导演怎样知道该收手，又怎样知道队伍真的歇下来了？

系统分别为每名队员估计强度，再取四人中的最大值。估计来自游戏事件，例如受到影响、陷入需要救助的状态，或附近发生显著变化。相关交互仍在进行时，强度不会随时间自然衰减。这个数是游戏能观察到的代理量。队员默默迷路、没听懂同伴，或只是很享受眼前的混乱，都需要测试者的反馈才能解释。[第 37 页，四人取最大值](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=37) · [第 38 页，事件与衰减条件](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=38)

越过峰值后仍会短暂维持完整的事件密度。讲义给出的维持时间是 3–5 秒。随后进入退峰，减少新威胁，等强度退出峰值范围，让已经开始的遭遇自然结束。之后才开始喘息，讲义给出的时长是 30–45 秒，队伍向下一处安全屋推进足够远也可结束。已有的特殊事件仍可能继续，Boss 遭遇另有安排。第 42–50 页逐次叠出调度前后的分布，适合对照哪些区段被留空。这组图展示工作方式，不能用来推算真实玩家的成功率。[第 39 页，阶段与结束条件](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=39) · [第 40 页，已有事件与例外](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=40) · [第 50 页，调度前后对照](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=50)

## 手算一次：少排十秒，与真正休息十秒

下面是本站设计的四人展馆维修小游戏。四位玩家可以互相交付零件，导演还会安排需要立即处理的设施故障。每 5 秒采样一次，四人的数值由同一段预录测试输入给出，目的是单独验证调度逻辑。为便于手算，本题使用自拟的阈值和时间，省去路线进度提前结束喘息的条件。

采用三条规则。最高值达到 7 时进入维持，在接下来的 5 秒仍可安排新故障。随后进入退峰，暂停新故障。在第一次观测到最高值不超过 3 且无未结故障时，开始计满 10 秒喘息。计满后重新允许调度。表中状态在每行采样时更新，决定从这一行起到下一行之前的行为。

| 时间 | 四人强度 | 有未结故障 | 采样后的状态 | 允许新故障 |
| ---: | --- | --- | --- | --- |
| 0 秒 | 2、2、1、1 | 否 | 积累 | 是 |
| 5 秒 | 8、2、1、1 | 是 | 维持 | 是 |
| 10 秒 | 7、2、2、1 | 是 | 退峰 | 否 |
| 15 秒 | 7、2、1、1 | 是 | 退峰 | 否 |
| 20 秒 | 3、2、1、1 | 否 | 喘息开始 | 否 |
| 25 秒 | 2、2、1、1 | 否 | 喘息 | 否 |
| 30 秒 | 2、2、1、1 | 否 | 恢复积累 | 是 |

先改一个条件。若按四人平均值判断，5 秒时得到 3，离阈值 7 很远，最吃力的玩家就被另外三人掩盖了。再独立改一次，只把那 10 秒喘息从 10 秒的退峰起点开始算，到 20 秒维修终于结束时，调度已可恢复。原方案在 20–30 秒给四人留下完整的空档，两者相差的正好是一次可以交付零件的窗口。窗口是否真的有人利用，必须观察玩家行为，不能从这张表直接推出。

把实验搬进 UE 时，可用一条固定输入序列驱动 Blueprint，逐行打印四人值、最大值、阶段和下一次允许调度的时刻。先让输出与表一致，再请两组玩家在相同路线和物资候选点上分别试玩。记录“上次故障结束到下次可调度”的秒数、期间有多少次交付，以及玩家报告哪次最需要队友。若两组都没人交换物品，就回到开头的问题，检查资源是否真的值得交换、需求是否可见。讲义也提到队友机器人让团队能按四人规模调参并进行自动测试。机器人能复现时序，人愿不愿意帮助陌生人仍要另测。[第 67 页，机器人与测试](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=67)
