---
title: "同样是平局，为什么 0 比 0 和 2 比 2 会显示不同公告？"
subtitle: "沿 Blaster 的比赛结算，厘清玩法规则、播报条件和文本的对应关系，用四个比分验证完整分支。"
kind: "课程对读"
group: "Blaster · Teams"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster Teams Cooldown Announcement 计分 平局 胜负 结算 边界"
status: "课程字幕与个人实现对读"
related: ["blaster-scoreboard-hydration"]
sources: [{"label":"个人实现 · 结算时选择团队或个人结果","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L783-L796"},{"label":"个人实现 · 团队比分的判定顺序","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L835-L858"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/EOS_Learning_Blaster/commit/d98edf8b65d840ae3c6b5c9de4d5544174dd843c"}]
---

想象一场团队赛刚打完，红蓝两队直到终场都没拿到一分。面对 0 比 0 的记分牌，有的成员期待看到平局，也有人希望系统直接写上“无人获胜”。其实这两句文案在争夺同一个零分结果，结算代码先判断哪一条条件，玩家最终就会看到哪一种提示。紧接着再拿一场双方各得两分的对局做对照，就能看出目前的判断顺序是否符合关卡与玩法的设计预期。

<span id="先决定这是哪种比赛" aria-hidden="true"></span>

## 先分清比赛类型，再看四组边界比分如何定胜负

进入冷却阶段后，结算控制器会先获取 `GameState` 与本地 `PlayerState`。如果是个人模式，逻辑会从领先玩家列表组织公告内容；如果是团队模式，逻辑则根据红蓝两队的总分得出结论。代码选出适用的规则分支后，再把生成的文本交给同一个公告控件显示。假如某次团队赛里莫名出现了某个个人的名字，优先排查这里走的是哪一条分支，往往能最快定位问题。 [个人实现 · 结算时选择团队或个人结果](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L783-L796)



## 四组分数足以覆盖这里的设计决定

在团队结算里，只需挑出四组有代表性的分数，就足以检验这里的胜负判断。把双零平局、非零平局以及两类单边领先放在一起观察，能直观看到“先查双零”与“先查相等”在公告表达上的差异。

| 红队 | 蓝队 | 个人实现给出的结果 |
| --- | --- | --- |
| 0 | 0 | 无人获胜 |
| 2 | 2 | 两队平局 |
| 1 | 0 | 红队获胜 |
| 0 | 1 | 蓝队获胜 |

上述对照表中的结果已用独立脚本重新核算过。从条件满足情况来看，0 比 0 同时符合“双零”和“相等”两个前提，而仓库里的实现先检查双零，因此它能够针对全场零分给出更具体的描述。如果团队认为双方全程互相牵制、即便无人得分也更适合播报成平局，只要调整这一行的结果判定与对应文案，就能把规则取舍摆到台面上讨论。 [个人实现 · 团队比分的判定顺序](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L835-L858)

<span id="小数计分会改变哪项前提" aria-hidden="true"></span>

## 浮点比分转成整型后，小数计分可能改写判断前提

在现有的结算函数里，程序会把 `GameState` 中保存的浮点比分拷入局部整型变量，再执行大小与相等比较。由于当前加分逻辑每次固定加 1，整分样例与实际玩法是对应的。但若日后引入半分机制，0.5 比 0 在转成整型的过程中就会变成 0 比 0。此时比较所依赖的数值表示发生变化，即便记分栏 UI 已经正确显示了小数，胜负判定仍可能出现偏差。扩展计分规则时，可以在验证中加入“红 0.5 蓝 0”与“红 1 蓝 0.5”两组用例，用来检查胜负规则、公告文本以及界面取整三者是否保持一致。

阅读定位为 Teams 第 8 节 10:18 至 16:18 附近的团队结算，末条字幕至 20:01。原始实现与本文的四个边界输入分别给出，半分属于本站提出的规则扩展练习。
