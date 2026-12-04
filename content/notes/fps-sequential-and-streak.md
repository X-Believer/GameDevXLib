---
title: "“连续三次得分”和“三连胜”在代码里是同一件事吗？"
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

玩家在几秒内接连淘汰对手，屏幕可能同时播报快速连杀和本命击杀累计。快速连杀关心的是两次事件之间隔了多久。本命累计会跨过长时间的空档，一直记到角色阵亡。下面用同一组淘汰时间给两个计数器喂数据，看看它们从哪一刻开始走出不同结果。

## 看阈值，更要看计数何时重新开始

个人项目把连续时间窗设成 5 秒。新事件距离上次事件不超过 5 秒就累加，超过就把当前长度重置为 1，然后更新上次时间。它比较的是相邻两次事件，整个序列可以跨越远多于 5 秒。达到长度 2 之后，PlayerState 用序列长度作为键累计出现次数。[时间窗与连胜阈值](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L11-L19) [两种计算和对手状态](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L87-L127) [记录不同连击长度](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L53-L65)

连胜分支每次递增自己的 StreakCount，默认从 3 次起标记连胜并更新最高成绩。它还检查对手先前是否处于连胜、是否正好是自己上次的淘汰者。这些条件与连续时间窗独立。要核对死亡后是否开启新一轮，需追踪拥有计数器的组件何时被替换，以及玩家状态上哪些成绩需要跨重生保存。[时间窗与连胜阈值](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L11-L19) [两种计算和对手状态](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L87-L127)

## 把边界写成一组时间点

同一拥有者依次在第 10、15、20、26 秒得分。当前规则的连续长度应是 1、2、3、1，因为前两个间隔恰好等于阈值，最后一个间隔为 6 秒。假设中间没有更换组件，连胜累计则仍能从 3 走到 4。用这组输入同时检查 HUD 的两条读数，能快速找出把两类概念绑成一个字段的错误。

## 对读位置

课程字幕定位到第 09 章第 009 节 06:01 的连续淘汰、第 010 节 09:27 的连胜与对手记录。源码链接固定在 Shuyang Xing 的个人学习提交 eb646e5。
