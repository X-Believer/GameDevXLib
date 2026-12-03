---
title: "搜索成功、房间也不少，为什么“加入”按钮反而一直灰着？"
subtitle: "用一个全是其他玩法的结果集覆盖空结果测试遗漏的菜单分支。"
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Online Sessions FindSessions 结果集 无匹配 可重试 菜单按钮"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"Blaster · 点击后禁用按钮并查找","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L160-L167"},{"label":"Blaster · 搜索完成后的选择与恢复","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L100-L120"},{"label":"Blaster · 把平台结果转交菜单","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L148-L163"},{"label":"课程公开目录 · Stephen Ulibarri","url":"https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

找不到任何房间时，菜单恢复按钮；搜索失败时，菜单也恢复按钮。看似已覆盖两种失败情况，可还有一个正常的第三种结果：列表里有房间，只是全都不符合玩家选择的玩法。

## 跟着这个输入走一遍

点击加入后，按钮先被禁用。菜单遍历结果，发现 MatchType 相同就向子系统提交加入并返回。遍历结束后，当前代码只在搜索失败或结果数量为零时重新启用按钮。因此，若搜索成功、候选非空、匹配数为零，代码既不会提交加入，也不会重新启用按钮。这个结论可以从分支直接推导，无需假定在线服务出错。[Blaster · 点击后禁用按钮并查找](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L160-L167) · [Blaster · 搜索完成后的选择与恢复](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L100-L120) · [Blaster · 把平台结果转交菜单](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L148-L163)

## 怎样把正常的空缺反馈给玩家？

假设玩家寻找 Teams，测试结果依次输入空数组、只有 FreeForAll 的一个候选、包含 Teams 的两个候选。前两种都应该允许重试，但合适的文案不同：前者可以说明当前没有房间，后者可以告诉玩家暂时没有对应玩法。第三种才应该转入“正在加入”，继续等待下一阶段回调。把“平台返回了几间房”和“菜单是否已经发起加入”分别记录，会让这条状态线清楚很多。

阅读定位为插件章第 22 节 14:23 至 14:47 附近的玩法筛选（英文字幕至 35:00），以及第 26 节处理完成通知（后者字幕至 19:32）。上述边界是对个人仓库当前版本的静态复核，未将其写成线上平台实测结果。
