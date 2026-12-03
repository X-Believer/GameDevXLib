---
title: "好友已经建房，为什么我的搜索列表仍找不到同一场比赛？"
subtitle: "拆开建房发布条件、搜索范围与业务玩法筛选，逐层观察房间从哪里消失。"
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Online Sessions LAN Presence 广告 会话查询 MatchType 搜索过滤"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"Blaster · 建房发布属性","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L42-L54"},{"label":"Blaster · 搜索请求设置","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L63-L82"},{"label":"Blaster · 从候选中选择玩法","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L100-L120"},{"label":"课程公开目录 · Stephen Ulibarri","url":"https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

“搜不到房间”可以指两种完全不同的结果：平台没有返回这间房，或者平台返回了它，但菜单没有选它。只在菜单末尾打印“搜索结束”，这两条路径看起来一样。

## 平台检索之前，房主发布了哪些信息？

在此版本的插件里，建房设置根据当前子系统是否为 NULL 决定 LAN 模式，并设置公开连接数、是否广播、Presence 和可用时使用 Lobby 等选项。它还用 MatchType 记录选择的玩法。查找方同样决定 LAN 查询模式，并使用 Presence 条件和最大结果数。两端要处在相容的检索范围里，业务筛选才有候选可用。这里描述的是固定提交使用的接口，实际服务与引擎版本需要分别验证。[Blaster · 建房发布属性](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L42-L54) · [Blaster · 搜索请求设置](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L63-L82)

## 把一次查找拆成两组计数

让两个测试房间发布不同 MatchType。记录搜索返回了几项，以及几项带着当前菜单期望的值。若候选数为零，先核对网络环境和请求设置；若有两项、匹配数为零，去比较广告键名和值；若匹配数为一，却仍然没进入地图，下一步才是查看加入结果与地址。[Blaster · 从候选中选择玩法](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L100-L120)

阅读定位为插件章第 4 节介绍在线子系统（字幕至 09:32），第 5 节讲会话过程（至 06:06），第 11 节 07:10 附近对照建房时选择的 MatchType（至 21:20）。发布设置与查询条件的组合以该仓库版本为准。
