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

Throne 在一波敌人出现前留出准备时间，紧接着还有一段出场提示。准备已经累计 4.9 秒，下一帧却整整过去 0.6 秒。如果准备门槛是 5 秒，这一帧有 0.1 秒就够越过它。跟着后续状态更新走一遍，看看这次长帧有多少时间又被算进了出场提示。

## 顺着 Tick 的执行顺序走一遍

个人实现先判断 WaitSpawnNewWave，累计 DeltaSeconds。达到阈值后把累计时间清零，立即改变状态。下一段是一个独立的 if，它会在同一帧检查刚刚更新的状态；若已进入 SpawningNewWave，就再次加上本帧的 DeltaSeconds。每次状态变化还会向监听者广播，因此界面可以观察到中间阶段，即使从画面上几乎看不出停顿。[个人实现 · 连续阶段条件](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L47-L74) · [个人实现 · 阶段通知](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L98-L103)

## 用一帧 0.6 秒的纸面算例放大差异

假设准备阶段阈值为 5 秒，当前累计 4.9 秒，下一帧传入 0.6 秒。准备阶段跨过边界后，仓库实现把第二阶段累计值设成 0.6 秒。如果目标是严格模拟连续时间，这一帧前 0.1 秒用于结束准备，剩余应为 0.5 秒。若目标是从下一帧才开始计算第二段，那么本帧第二段应为 0 秒。三种时序都会看见相同的状态名称，阶段的实际停留时间却不同。算例是为了确定需求，并非实测卡顿数据。

![跨越 5 秒门槛的同一帧中，仓库将 0.6 秒计入出场阶段，结转余量为 0.5 秒，下帧开始为 0 秒。](/labs/archive-figures/throne-wave-phase-timing-zh.svg)

*本站纸面算例，金色标示每种方案计入出场提示的时间。三行用的是同一个 0.6 秒帧间隔。*

## 用同一批时间输入验收节奏

可把阶段更新提取成接收 DeltaSeconds 的小函数。先喂一串稳定的小步长，再输入相同总时长但含有一段大步长的数据，记录每次状态变化与累计值。如果希望维持连续时间，可以显式消耗到边界所需的时间并把余量带到下一段；如果每段都要让玩家看见，则可限制一帧推进的阶段数。选择取决于关卡希望读者体验到的停顿。

阅读定位为 Survival Game Mode 第 3 节 02:49 至 05:02 对阶段与通知的讨论（字幕至 09:18），第 5 节 04:40、08:12 附近的两段等待（至 11:24）。同帧的执行轨迹由个人仓库代码推导。

