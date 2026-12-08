---
title: "《Meal Quest》怎样让白天的一顿饭，影响夜里的战斗决策？"
subtitle: "从两天连续达标、购物时的营养提示和需要蓄力的武器，分析教学目标如何进入玩法循环。"
kind: "Jam 作品分析"
group: "GGJ × WIPO · The Next Great IP Game Jam"
year: "2025"
categories: ["jams","design"]
sourceAuthors: ["Ignas Eismantas","Matas Palujanskas"]
keywords: "Meal Quest 资源分配 两阶段循环 蓄力 反馈 教育游戏 WIPO"
status: "作者材料与评选记录对读"
sources: [{"label":"团队规则与当前 Demo 说明","url":"https://ignasei.itch.io/meal-quest"},{"label":"WIPO 评选结果与创作起点","url":"https://www.wipo.int/en/web/youth-engagement/w/news/2026/young-game-developers-create-winning-games-powered-by-ip"}]
---

<span id="午餐的结果要等到晚上才看得出来" aria-hidden="true"></span>

## 从今日进度到跨日规划：采购界面的信息设计

在《Meal Quest》的设计中，白天购买食材、安排餐食与夜间的战斗共同构成一局完整的循环。这套玩法源自两位作者在大学期间完成的一项营养游戏化作业，WIPO 的项目说明也把饮食选择与战斗加成之间的联动作为该作的核心构想。[作者玩法](https://ignasei.itch.io/meal-quest) · [项目来历](https://www.wipo.int/en/web/youth-engagement/w/news/2026/young-game-developers-create-winning-games-powered-by-ip)

玩家在白天选购食材时，将光标悬停在食物上，界面会显示该食物为各项维生素目标提供的比例，同时物品栏中会保留当日的累计进度。游戏设定了一个跨日条件：同一种维生素若能连续两天达到目标，相应的战斗效果便会获得升级。

“连续两天达标”的规则，使同一份食物在不同日期下具备不同的决策价值。我们可以设想这样一个情景：摆在玩家面前的甲、乙两种食物都能在今天补满某项维生素的缺口，但甲对应的恰恰是昨天已经达标的那一项，而乙对应的维生素昨天并未达标。此时，选择甲能够直接完成一组连续条件以触发升级，选择乙则可能只是开启一个新的积累方向。这个假设情景指向了一个具体的界面设计需求：在比较食材时，如果界面只展示当天的完成百分比而缺乏昨日状态的提示，玩家便很难在采购阶段有效规划跨日收益。

<span id="夜间需要一次能被玩家归因的变化" aria-hidden="true"></span>

## 从时间尺度到跨阶段归因：夜战反馈与测试观察

当白天的餐食安排结束、进入夜间战斗时，游戏通过几种具有不同时间尺度的动作来体现操作节奏。手枪在瞄准时蓄力越久，打出的伤害就越高；电网可以先投掷出去，再由玩家主动触发以短暂定住敌人；冲刺则用于躲避攻击。在实战中，利用电网暂时控制住敌人，便可能为持枪瞄准争取到更长的蓄力窗口，让玩家在同一场战斗里直观感受到“等待”如何转化为输出收益。至于各项维生素与具体武器之间的数值对应关系，项目主页并未逐一列明，仍需结合具体版本进行核对。[团队控制说明](https://ignasei.itch.io/meal-quest)

为了验证白天餐食到夜间战斗的因果关联是否足够清晰，本站建议在原型测试时，把一次试玩访谈安排在第二天战斗结束的节点，并且只向受测者提出两个问题：你今天继承了昨天的哪项选择？是哪一次战斗结果让你察觉到了这项变化？如果受测者对前一天餐食的记忆仅仅停留在购物页面的进度条上，测试的诊断重点就应当优先落在“昼夜两个阶段之间的反馈是否充分”，而不是直接断定玩家没有掌握规则。需要说明的是，这种观察方法是针对游戏机制设计的，文中所涉数值也仅用于理解作品的玩法逻辑。

《Meal Quest》是 2025 年 GGJ 与 WIPO 专项活动的立陶宛入选作品。根据开发者页面目前的说明，早期发布在 itch.io 上的试玩版已经暂停，更新的 Demo 现已转移至 Steam 平台。由于本站未实际游玩上述两个版本，本文的机制梳理均依据公开的参赛记录与现行作者说明完成。[WIPO 名单](https://www.wipo.int/en/web/youth-engagement/w/news/2026/young-game-developers-create-winning-games-powered-by-ip) · [作者版本说明](https://ignasei.itch.io/meal-quest)
