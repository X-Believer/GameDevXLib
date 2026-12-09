---
title: "连续三次得分与三连胜，在代码里为什么不是同一回事？"
subtitle: "从相邻事件的时间窗与持续累计的次数，解释两种播报为何可以同时出现。"
kind: "课程对读"
group: "FPSMultiplayer · 得分统计"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Sequential Streak 时间窗口 连胜 计数 PlayerState 统计"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"时间窗与连胜阈值","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L11-L19"},{"label":"两种计算和对手状态","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L87-L127"},{"label":"记录不同连击长度","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L53-L65"},{"label":"Stephen Ulibarri · 课程公开目录","url":"https://www.udemy.com/course/ue5-first-person-shooter/"}]
---

当玩家短时间内接连淘汰对手时，界面上有时会同时出现快速连杀提示与本命连胜累计。表面上看，两者都和连续得分有关，但它们的判定规则和生命周期并不相同：快速连杀关注相邻两次淘汰的时间差，而本命连胜则在角色阵亡前持续累计，不受较长间隔的影响。

<span id="看阈值更要看计数何时重新开始" aria-hidden="true"></span>
## 相邻淘汰与本命累计分别计数

在这份个人项目的实现里，连续时间窗被设定为 5 秒。当新的淘汰事件发生时，系统会计算它与上一次事件的间隔：若间隔不超过 5 秒，当前连续长度便向上累加；一旦超过 5 秒，连续长度就会重置为 1，并更新上次触发的时间戳。由于每次只对比相邻两次事件，整段连续序列的总跨度完全可能远超 5 秒。当连续长度达到 2 及以上时，`PlayerState` 会把当前的序列长度作为键，用来统计对应长度的出现次数。[时间窗与连胜阈值](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L11-L19) [两种计算和对手状态](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L87-L127) [记录不同连击长度](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L53-L65)

> 源码把 `LastElimTime = CurrentTime` 放在两条分支之后。即使本次仍在五秒窗口内，也会更新时间。下例的第 20 秒会与第 15 秒比较。

连胜分支则沿着另一套逻辑推进，每次触发都会递增自身的 `StreakCount`，默认从 3 次开始标记连胜并刷新最高纪录。与此同时，它还会额外检查对手此前是否处于连胜状态，以及该对手是否正是当前得分者上一次的淘汰者，这些判断都与相邻 5 秒的时间窗相互独立。至于角色阵亡后是否开启新一轮，则需要追踪持有计数器的组件何时被替换，并确认 `PlayerState` 上哪些记录会在重生后继续保留。[时间窗与连胜阈值](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L11-L19) [两种计算和对手状态](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L87-L127)



## 把边界写成一组时间点

把一套具体的时间点喂进这两条链路，就能看出它们在何处分歧。假设同一拥有者依次在第 10 秒、第 15 秒、第 20 秒和第 26 秒完成淘汰：前两次间隔刚好等于 5 秒阈值，最后一次间隔达到 6 秒，因此当前规则下的连续长度依次为 1、2、3、1。若期间没有发生组件替换，连胜累计仍可从 3 继续走到 4；把这组输入对照 HUD 上的两条显示数值，就能较快排查出把两类概念混写进同一个字段的缺陷。

<span id="对读位置" aria-hidden="true"></span>
## 源码与课程定位依据

文中所核对的连续淘汰逻辑对应课程第 09 章第 009 节 06:01 的字幕位置，连胜与对手相关记录则对应第 010 节 09:27 的字幕位置。对应的源码快照固定在 Shuyang Xing 的个人学习仓库提交 `eb646e5`。
