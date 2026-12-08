---
title: "为什么《求生之路》要等残局收完，才开始算喘息时间？"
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

想象导演系统此刻停止安排新的威胁，但场上的残局还没收尾：一名幸存者仍在等队友来拉自己一把。对调度器来说，派新事件的压力已经降了下来；对队伍而言，哪怕一秒钟的休息都还没开始。Michael Booth 在《求生之路》的设计讲义中专门划出了退峰阶段，用来填补这两个时刻之间的空档。[第 39 页，四个节奏阶段](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=39)

在展开机制细节前，先说明本文依据的文本范围。GDC Vault 将这场演讲登记为《From COUNTER-STRIKE to LEFT 4 DEAD: Creating Replayable Cooperative Experiences》，主讲人是 Valve 的 Michael Booth；Valve 2009 年 3 月的出版物目录则将其列为《Replayable Cooperative Game Design: Left 4 Dead》。 本次梳理通读了讲义从封面到致谢的全部 71 页，并核对了逐步叠加的分布示意图，可核验的完整全文为讲义本身，现场发言与问答的完整文字稿尚未取得。 至于 Valve 同年列出的《The AI Systems of Left 4 Dead》，属于另一场 AIIDE 会议发表，与本讲义分开看待。 [GDC 场次与录像](https://www.gdcvault.com/play/1422/From-COUNTER-STRIKE-to-LEFT) · [Valve 出版物目录](https://www.valvesoftware.com/en/publications) · [讲义封面](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=1)

<span id="一份补给为什么值得交给陌生人" aria-hidden="true"></span>

## 为什么有限的补给值得递给陌生人？

在四人合作的设计里，Booth 把整支队伍看作设计中的一个整体单位，同时让四名玩家各自保有决定如何施援的空间。游戏界面把队友需要帮助的状态呈现得足够清楚，把伸出援手的交互做得足够直接。[第 14 页，设计单位](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=14) 当补给品数量有限时，把物资留在自己手里能换来眼前的利益，而把它交到队友手里，则可能保住整支队伍走过下一段路的能力。[第 26–27 页，分享与求助](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=26) 此外，角色还会自动播报当前局势与眼前目标，并用简短的回应承接同伴刚刚提供的帮助，让陌生队友在还没开口开麦前就能开启一次配合。[第 25 页，角色语音](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=25)

把这套思路带进自己的合作原型时，可以把一次施援拆成三步来追问：测试玩家是没有注意到队友需要帮助，还是看到了却觉得留给自己更划算？把“何时察觉队友需求”“何时发起物品交付”“是否最终完成交付”分开记录，不同环节的卡点对应着不同的调整方向。如果只盯住通关率，很容易把提示不够直观误判成玩家缺乏合作意愿。

<span id="同一条路什么值得让人记住什么值得让人猜" aria-hidden="true"></span>

## 熟悉的路线上，什么该让人记住，什么该让人猜？

关卡设计者可以预先挑出多个合理的物资候选点，再由系统决定当前这一局究竟启用哪些位置。玩家第二次重返同一张地图时，会记得某间储藏室值得顺路看一眼，却无法确定这次推开门一定有收获，因此绕路搜刮依然是队伍需要共同权衡的选择。[第 65 页，作者布置候选物资点](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=65) 相反，如果所有事件的触发时机和地点都被写死，熟练玩家就能提前背出整套流程，新手则可能只能一路追赶。[第 64 页，固定触发点与重玩](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=64)

讲义中也提到了警报器这类设计。玩家靠近时已经能预判某种潜在后果，而在触发之后、后果正式降临之前，还需要经过一段等待时间。 [第 29 页，预告与延迟](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=29) · [第 31 页，警报的两次预期](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=31) · [第 34 页，受约束的随机性](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=34) 这短短几秒给四人沟通留出了余地，也让设计者可以做出两种同样紧张、但体验截然不同的版本：一种把变化藏到最后一刻，另一种先给出听得懂的征兆，让队伍在几秒内决定等谁、舍弃哪件物品。 做测试时，问一句“你们刚才这几秒聊了什么”，往往比只问“刺不刺激”更容易听出差异。

<span id="导演怎样知道该收手又怎样知道队伍真的歇下来了" aria-hidden="true"></span>

## 导演如何判断该收手，又如何确认队伍真正歇下来了？

在调度逻辑上，系统会分别为四名幸存者估算各自的强度，并取四人中的最大值作为依据。强度估算来自游戏内事件，例如受到影响、陷入需要救援的状态，或周围出现明显变化；只要相关交互还在进行，强度就不会随时间自然回落。 [第 37 页，四人取最大值](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=37) · [第 38 页，事件与衰减条件](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=38) 必须注意的是，这个数值只是系统能够观测到的代理指标，至于玩家是默默迷路、没听懂队友意思，还是纯粹乐在其中，仍要靠试玩反馈来解释。

当强度跨过峰值阈值后，系统会先短暂维持完整的事件密度，讲义给出的时间范围是 3–5 秒。随后进入退峰阶段，减少新的威胁，让已经展开的遭遇自然收尾，同时等待强度退回峰值范围之外。[第 39 页，阶段与结束条件](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=39) 走到这一步之后，喘息阶段才正式开始，讲义给出的时长为 30–45 秒，或者在队伍向下一处安全屋推进足够远时提前结束。 已经触发的特殊事件仍有可能继续，Boss 遭遇则另有独立安排；讲义第 42–50 页通过逐层叠加展示了调度前后的分布变化，用来说明机制如何留出空档，但不能直接拿来推算真实玩家的通关或生还概率。 [第 40 页，已有事件与例外](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=40) · [第 50 页，调度前后对照](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=50)

<span id="手算一次少排十秒与真正休息十秒" aria-hidden="true"></span>

## 手算对比：少排十秒故障，和真正空出十秒休息

下面用本站构造的四人展馆维修小游戏来做一次手算对照。四名玩家之间可以传递零件，导演系统则会安排需要尽快处理的设施故障；系统每 5 秒采样一次，四人的强度输入采用同一段预录测试序列，目的是单独检验调度规则。为方便手算，这里沿用自设阈值与时长，并省略按路线进度提前结束喘息的条件。

计算采用三条规则：四人最高强度达到至少 7 时进入维持，随后 5 秒内仍可安排新故障；进入退峰后停止安排新故障；在首次采样观测到最高强度不超过 3 且没有未结故障时，开始计算完整的 10 秒喘息，计时结束后恢复调度。每一行采样更新的状态，决定从该行起直到下一行采样前的调度行为。

| 时间 | 四人强度 | 有未结故障 | 采样后的状态 | 允许新故障 |
| ---: | --- | --- | --- | --- |
| 0 秒 | 2、2、1、1 | 否 | 积累 | 是 |
| 5 秒 | 8、2、1、1 | 是 | 维持 | 是 |
| 10 秒 | 7、2、2、1 | 是 | 退峰 | 否 |
| 15 秒 | 7、2、1、1 | 是 | 退峰 | 否 |
| 20 秒 | 3、2、1、1 | 否 | 喘息开始 | 否 |
| 25 秒 | 2、2、1、1 | 否 | 喘息 | 否 |
| 30 秒 | 2、2、1、1 | 否 | 恢复积累 | 是 |

先单独改一条规则看看差别。如果改用四人强度的平均值来判断，5 秒采样时的均值为 3，与阈值 7 相去甚远，最吃力的那名玩家就会被其余三人掩盖。再独立改另一条规则：若把 10 秒喘息从 10 秒时的退峰起点开始算，那么到 20 秒维修刚刚结束时，新的调度就已经可以恢复；而原规则则把 20–30 秒完整留给了四人作为空档。两者之间差出来的，正好是一段可以用来传递零件的时间窗口，至于窗口里是否真有人把零件交出去，仍须观察真实玩家的表现，不能直接从表格推论。

若要把这套实验放进 Unreal Engine，可以先用一条固定输入序列驱动 Blueprint，逐行打印四人强度、最大值、当前阶段以及下一次允许调度的时刻，确认输出与手算表一致后，再邀请两组玩家在相同的路线与物资候选点上试玩。试玩时可记录“上一处故障解决到下一次允许调度”的秒数、期间发生的零件交付次数，以及玩家觉得最需要同伴的时刻；如果两组人都没有发生物品交换，就回到前面的问题，检视物资是否值得让出、需求是否足够显眼。讲义也提到使用队友机器人按四人规模调参和做自动化测试，机器人能稳定复现时序，但真人愿不愿意向陌生人伸出手，仍需要单独观察。[第 67 页，机器人与测试](https://cdn.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf#page=67)
