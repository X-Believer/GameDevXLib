---
title: "给落后队多一名队员，为什么比分可能只停在原来的差距？"
subtitle: "用第六章的负反馈篮球模型拆开得分、分差与分差变化率，判断追赶机制究竟补偿了多少。"
kind: "章节研读"
group: "Game Mechanics: Advanced Game Design · 第六章"
categories: ["books","design"]
sourceAuthors: ["Ernest Adams","Joris Dormans"]
keywords: ["Machinations","负反馈","正反馈","追赶机制","负反馈篮球","比分","平衡性"]
status: "出版社第六章节选研读"
sources: [{"label":"Pearson / Peachpit · 第六章节选，第 113–117 页","url":"https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch06section.pdf"},{"label":"出版社目录与版本，ISBN 9780321820273","url":"https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273"}]
related: ["book-internal-economy"]
---

给落后方增加资源以后，对方还领先四分。这个追赶机制究竟有没有生效？只看最后一帧，很难分清“仍在被越拉越远”和“差距已不再增长”。Adams 和 Dormans 的篮球模型，恰好把这件事讲清楚了。

**阅读范围。** 出版社提供第六章 *Common Mechanisms* 的五页节选，印刷页 113–117，从图 6.13 附近读到图 6.22。这些页包含资源回路、调节模型和正负反馈篮球的对比。[第六章公开 PDF](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch06section.pdf) · [出版社目录](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273)

## 先找一条能回到自己的路线

队伍取得比分优势，只说明系统发生了变化。优势还要通过规则回过头影响将来的得分速度，才形成反馈。书中的两种篮球变体都根据分差改变上场人数。领先队得到增员时，原有优势有机会继续扩大；给落后方增员时，变化方向相反。作者让读者观察两条得分曲线以及它们的差值。图中的落后方足以把差距稳定下来，却没有因此反超。[印刷页 116–117，两种篮球规则](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch06section.pdf#page=4)

## 用一局可手算的模型看“追得有多快”

在本站练习中，两队初始各两人，甲每人每轮平均得 0.6 分，乙每人每轮平均得 0.4 分。暂时用平均数记账。人数相等时，甲每轮得 1.2 分，乙得 0.8 分，分差每轮增加 0.4 分。现在设定一条规则：乙落后至少三分时，增派一名队员。乙的平均速度便从 0.8 增至 1.2，它终于跟上了甲的速度，之前欠下的三分却仍在。现实的一局游戏会有随机波动，这张账本只比较平均趋势。

如果设计意图是“劣势不再加深”，这条规则可能足够；若希望落后队在剩余十轮内有明显的追近机会，就要考虑补偿强度、触发时机和剩余时间。假如局末才越过阈值，再大的追赶能力也可能来不及产生一次有效行动。

## 看三条线，再决定要不要调奖励

在自己的游戏里，逐回合记录双方累计得分、分差，以及这轮新产生的分差；另记额外队员加入的时刻。触发后双方还在持续得分，但新增分差长期接近零，就与“优势停在某个水平”的解释相符。若同一分差附近反复加人又撤人，先查阈值在什么时候计算。试着在开局、一半赛程和只剩最后一轮时引入相同劣势，观察同一套规则是否仍然符合你对每一段比赛的期待。
