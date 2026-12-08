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

设想这样一个联机开发现场：房主在界面上选择了两人团队赛，客户端也顺利加入了大厅，可游戏却迟迟没有开赛。单靠之前在菜单里看到过 Teams 按钮，我们很难判断究竟是玩家还没有在服务端真正登录到位，还是玩法信息在切换关卡时丢失了。要理清卡住的原因，必须回到服务端做出切图决定的那一刻。



## 用到场人数触发一次服务端决定

在这个个人项目中，创建会话的入口负责保存两项关键数据：期望的公开连接数以及选定的玩法字符串。当玩家进入大厅并完成登录流程后，大厅 `GameMode` 的 `PostLogin` 函数会随即读取 `GameState` 中 `PlayerArray` 的当前元素数量，同时通过 `GameInstance` 获取对应的子系统。

当前的触发条件非常直接，只有当服务端统计到的实际人数恰好等于期望人数时，流程才会继续向下推进。条件一旦满足，代码便会根据读取到的玩法字符串，在 `FreeForAll`、`Teams` 和 `CaptureTheFlag` 三个分支中挑选对应的比赛地图，并由服务器发起地图旅行 [Blaster · 建房时保留人数与玩法](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L20-L29) ·。 [Blaster · 大厅检查人数并选择目的地](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/LobbyGameMode.cpp#L13-L46)在这处分支逻辑里，开发者可以直接核对无缝旅行的开关状态以及具体的目标地图路径。



## 进了大厅仍未开赛，先取得哪三项记录？

在动手修改大厅逻辑之前，本站建议先按玩家登录的先后顺序记录三项核心数据：服务端实际看到的玩家数、期望连接人数以及存储的实际 `MatchType`。

如果前两项数值不一致，应该优先排查是否把客户端“发起加入请求”误当成了“已经在服务端完成登录”。如果两侧人数已经对齐却依然没有触发旅行，就需要核对传入的玩法字符串是否准确落在了现有的三个分支之中——在当前版本的实现里，代码严格按照人数相等来触发，并且没有为“玩法未知”设置默认回退地图。此外，如果后续产品规划改为按“已准备人数”开赛或需要支持观众席位，那么公开连接容量与开赛人数门槛也应当拆分为两个独立配置的数值。

## 课程对读位置

为了方便对照源码定位这些细节，读者可以参考相关课程的两个阶段：一是 Project Creation 第 12 节 11:57 附近关于大厅人数统计与发起旅行的内容（字幕延续至 24:22），二是 Capture the Flag 第 9 至 11 节将玩法传递到子系统并挑选目标地图的完整过程（各节字幕分别至 20:36、07:55 与 12:06）。
