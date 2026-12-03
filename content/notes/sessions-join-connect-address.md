---
title: "已经收到加入回调，客户端为什么还没进入大厅？"
subtitle: "沿会话加入结果、地址解析和 ClientTravel 三个步骤，确定界面究竟应该报告什么。"
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Online Sessions JoinSession GetResolvedConnectString ClientTravel 游戏大厅 地址解析"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"插件实现 · 将加入结果交给监听者","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L165-L173"},{"label":"Blaster · 解析地址并发起客户端旅行","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L123-L141"},{"label":"课程公开目录 · Stephen Ulibarri","url":"https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

发现房间、获得加入结果、客户端到达目标世界，是三件可以分别失败的事。若日志只有一行“已加入”，玩家卡在菜单时就很难知道该找匹配服务、地址解析还是地图加载。

## 把平台结果翻译为一次旅行

子系统会把加入结果枚举交给菜单。菜单再从会话接口解析 NAME_GameSession 的连接字符串，取本地控制器并尝试 ClientTravel。个人仓库这条路径中，回调收到 Result 后没有按其值分支，也没有检查地址解析函数的布尔返回值。因此“进入了完成回调”不足以证明当前有可用于旅行的地址。[插件实现 · 将加入结果交给监听者](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L165-L173) · [Blaster · 解析地址并发起客户端旅行](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L123-L141)

## 什么才算这一阶段真正完成？

建议按顺序记录请求标识、加入结果、地址是否成功解析、是否发出旅行，以及本地何时进入新世界。无需输出实际服务器地址即可确认顺序。用测试替身分别返回“加入失败”“加入成功但没有地址”“成功且有地址”。前两种都应恢复菜单并说明所处阶段，最后一种才进入旅行流程。若已经发起旅行却还未到达目的地，也应保留地图加载的诊断入口。

阅读定位为插件章第 11 节的客户端加入流程（英文字幕至 21:20）和第 22 节从结果筛选过渡到加入的菜单路径（至 35:00）。
