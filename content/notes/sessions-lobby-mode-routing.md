---
title: "大家都到了大厅，究竟由谁决定去哪一张比赛地图？"
subtitle: "从房主设置的玩法与人数出发，读出 LobbyGameMode 在 PostLogin 中采用的开赛条件。"
kind: "课程对读"
group: "Blaster · Lobby Travel"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster LobbyGameMode PostLogin PlayerArray MatchType 无缝旅行 地图路由"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"Blaster · 建房时保留人数与玩法","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L20-L29"},{"label":"Blaster · 大厅检查人数并选择目的地","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/LobbyGameMode.cpp#L13-L46"},{"label":"课程公开目录 · Stephen Ulibarri","url":"https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

房主选择两人团队赛，客户加入大厅后却迟迟没有开赛。如果只在界面上看见了 Teams 按钮，很难判断是大家尚未真正到场，还是玩法信息在换图时丢失了。

## 用到场人数触发一次服务端决定

个人项目在创建会话入口保存期望公开连接数与玩法字符串。大厅 GameMode 的 PostLogin 在玩家登录后读取 GameState 的 PlayerArray 数量，再经 GameInstance 找到子系统。当前条件是实际人数恰好等于期望人数。满足条件后，代码按 FreeForAll、Teams、CaptureTheFlag 分别选择地图，并由服务器发起旅行。无缝旅行的开关和目的路径都可以在这一处核对。[Blaster · 建房时保留人数与玩法](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L20-L29) · [Blaster · 大厅检查人数并选择目的地](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/LobbyGameMode.cpp#L13-L46)

## 进了大厅仍未开赛，先取得哪三项记录？

建议按登录顺序记录服务端看到的玩家数、期望人数和实际 MatchType。若前两项不同，先看是否误把“发起加入请求”当成“已经登录”；若人数相同却没有旅行，再查字符串是否落在已有分支。现有实现按相等触发，其中没有“玩法未知”的默认地图。若产品改为准备人数制或支持观众，那么公开连接容量和开赛门槛也应成为两个独立值。

阅读定位为 Project Creation 第 12 节 11:57 附近的大厅人数与旅行（字幕至 24:22），以及 Capture the Flag 第 9–11 节将玩法传到子系统并挑选目标地图（字幕分别至 20:36、07:55、12:06）。
