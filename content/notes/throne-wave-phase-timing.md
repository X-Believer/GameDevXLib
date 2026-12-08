---
title: "为什么把帧率调低，两个出场阶段看起来挤在了一起？"
subtitle: "沿 Throne 的状态通知检查一次 Tick 的时间归属，把大帧间隔造成的阶段偏差算出来。"
kind: "课程对读"
group: "Throne · Survival Game Mode"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "Throne Tick DeltaSeconds 状态机 生存模式 帧率 倒计时 出场节奏"
status: "课程字幕与个人实现对读"
related: ["throne-last-wave-boundary"]
sources: [{"label":"个人实现 · 连续阶段条件","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L47-L74"},{"label":"个人实现 · 阶段通知","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L98-L103"},{"label":"个人实现 · 各阶段时长","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Public/Gamemodes/ThroneSurvivalGameMode.h#L100-L116"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Throne/commit/aca1f5629e3ce1efac403dd9b3c1a5e1cad0646b"}]
---

在 Throne 这样的波次生存模式中，系统通常会在敌人刷出前预留一段准备时间，随后再衔接一段独立的出场提示。假设当前准备阶段已经累计了 4.9 秒，距离 5 秒的门槛只差 0.1 秒，而紧接着的下一帧因为负载波动耗时 0.6 秒。单看这一帧里的状态流转，这 0.6 秒里有相当一部分被顺势算进了紧随其后的出场提示里——这正是长帧或低帧率下值得优先排查的时序压缩现象。

<span id="顺着-tick-的执行顺序走一遍" aria-hidden="true"></span>

## 顺着 Tick 的单帧执行顺序走一遍

要看清状态为什么会在同一帧里连续推进，需要直接追踪个人仓库实现里的状态机代码。在每一帧的更新逻辑中，代码首先判断当前是否处于 `WaitSpawnNewWave` 状态，并将本帧的 `DeltaSeconds` 累加进计时器。一旦累计时间达到设定的阈值，系统便会清零累计值，并直接切换当前状态。

紧跟在后面的并不是互斥的 `else if`，而是一条独立的 `if` 分支，因此它会在同一帧内立刻检查刚刚被改写的状态。当分支检测到状态已经变成 `SpawningNewWave` 时，代码会再次把本帧的 `DeltaSeconds` 累加进去。与此同时，每次状态发生改变都会向监听者发出广播，界面层依然能够捕捉到经过了中间阶段，即使画面上几乎看不出停顿。[个人实现 · 连续阶段条件](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L47-L74) · [个人实现 · 阶段通知](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L98-L103)

在查阅课程与源码位置时，Survival Game Mode 第 3 节 02:49 至 05:02 讨论了阶段划分与通知机制（相关字幕延续至 09:18），第 5 节 04:40 与 08:12 附近则展示了这两段等待的衔接（延续至 11:24），而上述同帧内的执行轨迹是由个人仓库代码推导得出的。

<span id="用一帧-06-秒的纸面算例放大差异" aria-hidden="true"></span>

## 用一帧 0.6 秒的纸面算例放大时序差异

为了看清不同计时策略在跨过阶段边界时的具体差别，我们可以假设准备阶段的阈值为 5 秒，当前已经累计 4.9 秒，下一帧传入的 `DeltaSeconds` 为 0.6 秒。在这个假想的长帧中，准备阶段跨过 5 秒边界后，个人仓库的现有实现会直接把第二个阶段的累计值设成整整 0.6 秒。

如果设计目标是严格模拟连续流逝的物理时间，那么这一帧的前 0.1 秒应当用来补足准备阶段，剩余的 0.5 秒才结转给第二个阶段。相反，如果需求规定从下一帧才正式开始计算第二段，那么在本帧内第二阶段的累计时间就应该是 0 秒。这三种处理方式在状态名称的切换顺序上完全一致，但每个阶段实际停留的时长却截然不同。需要说明的是，这组纸面算例仅用于推演和明确时序需求，并非针对实际游戏卡顿的实测数据。

![跨越 5 秒门槛的同一帧中，仓库将 0.6 秒计入出场阶段，结转余量为 0.5 秒，下帧开始为 0 秒。](/labs/archive-figures/throne-wave-phase-timing-zh.svg)

*本站纸面算例，金色标示每种方案计入出场提示的时间。三行用的是同一个 0.6 秒帧间隔。*

<span id="用同一批时间输入验收节奏" aria-hidden="true"></span>

## 用同一批时间序列输入验收阶段节奏

在排查或验证这类节奏问题时，可以把阶段更新的逻辑抽离成接收 `DeltaSeconds` 的独立小函数。测试时先喂入一串步长稳定的小时间片，再输入总时长完全相同但包含单次大步长的测试序列，逐步记录每次状态切换的时机与累计值。如果关卡设计希望维持严格连续的时间流逝，可以在跨过阈值时显式扣除到达边界所需的 time，再把余量带入下一阶段；如果设计意图是让玩家看清每一个过渡提示，则可以限制单帧内允许推进的阶段数量——不过限制单帧最多推进一个阶段，只能确保状态不会在同一帧内全部跳过，并不能保证玩家肉眼一定能看清每一段。具体采用哪种策略，最终取决于关卡希望让玩家体验到怎样的停顿节奏。
