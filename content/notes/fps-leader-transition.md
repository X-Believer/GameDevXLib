---
title: "并列第一时，谁该听到“你失去了领先”？"
subtitle: "比较计分前后的领先者集合，把玩家名次转化为可验证的播报条件。"
kind: "课程对读"
group: "FPSMultiplayer · 计分系统"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "GameState 排行榜 并列第一 领先者 状态转移 记分板"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"重建最高分玩家集合","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Game/ShooterGameStateBase.cpp#L13-L48"},{"label":"独占领先和并列查询","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Game/ShooterGameStateBase.cpp#L50-L62"},{"label":"前后两个状态产生播报","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L139-L162"},{"label":"Stephen Ulibarri · 课程公开目录","url":"https://www.udemy.com/course/ue5-first-person-shooter/"}]
---

A 以 3∶2 领先 B；B 下一次得分追平。如果排行榜只保留一个第一名，排序中同分者的先后就会决定提示音。个人实现先收集所有最高分玩家，再把独占与并列定义为不同状态。

## 播报依赖前一次排行榜

GameState 对玩家数组副本按淘汰得分降序排序，把连续同最高分的成员放入 Leaders。恰好一人才有“唯一领先者”，至少两人且包含自己才能说“并列第一”。这样玩家身份与最高分数都能用来比较前后结果。[重建最高分玩家集合](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Game/ShooterGameStateBase.cpp#L13-L48) [独占领先和并列查询](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Game/ShooterGameStateBase.cpp#L50-L62)

结算先取旧的唯一领先者、旧的进攻方并列状态，再更新榜单。若 B 刚达成并列，会设置“追平”标志。旧的唯一领先者 A 与更新后的唯一领先者（此时为空）不同，也会收到“失去领先”通知。这相当于把该播报解释为失去**独占**地位；它是否符合玩家对文案的直觉，需要和表现设计核对。[前后两个状态产生播报](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L139-L162)

## 三次得分给出一份验收样例

从 A=3、B=2 起步，让 B 追平、再反超，最后让 A 追平。每步分别记录旧唯一成员、新唯一成员、并列成员和通知接收人。若文案希望 A 只在真正落后时听到提示，就需要在旧领头者仍属于新并列组时额外处理，排序稳定性无法解决这个语义差别。

## 对读位置

课程字幕定位到第 09 章第 012 节 07:46 的领先者集合、第 013 节 03:26 的追平判断。源码链接固定在 Shuyang Xing 的个人学习提交 eb646e5。
