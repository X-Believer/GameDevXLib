---
title: "为什么搜索成功却无法再次点击？解析 UE Blaster 菜单中的按钮锁死隐患"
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

在 Unreal Engine 多人联机开发中，实现一个健壮的会话加入流程不仅要考虑“找到房间”的理想路径，更要处理各种边缘情况。以经典的 Blaster 多人射击项目为例，当我们点击菜单上的“加入（Join）”按钮发起会话搜索时，界面会立即禁用该按钮以防止玩家重复发送请求。然而，在特定的搜索结果下，这个按钮可能会陷入永久置灰、无法再次点击的尴尬状态。 [Blaster · 点击后禁用按钮并查找](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L160-L167)



## 跟着这个输入走一遍

通过静态分析这部分菜单逻辑，我们可以清晰地看到问题出在回调函数的分支覆盖上。当在线子系统返回搜索结果（一个候选会话数组）时，菜单代码会遍历该数组，逐个读取每个会话的 `MatchType` 属性。一旦发现与玩家期望匹配的玩法类型，菜单便会调用 `JoinSession` 发起加入请求并直接 return，将后续的界面切换交给加入完成回调处理。 [Blaster · 把平台结果转交菜单](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L148-L163)

问题恰恰发生在“搜索请求本身成功，平台也返回了非空的候选数组，但遍历完所有候选后没有一个符合当前玩法”的情况下。原代码的恢复逻辑存在条件遗漏：它仅在“查询失败（`!bWasSuccessful`）”或“返回数组为空（SearchResults.Num() == 0）”时才重新启用“加入”按钮。这意味着，当平台返回了其他玩法的房间导致数组不为空、且循环正常结束未触发 return 时，程序既不会调用 `JoinSession`，也跳过了重新启用按钮的分支。结果就是“加入”按钮永远留在了禁用状态，玩家既进不去房间，也无法点击重试。需要注意的是，这里的空数组仅代表当前这一次请求下没有返回结果，而上述结论基于对特定代码提交的静态走查，尚未在真实在线平台上进行实机验证。 [Blaster · 搜索完成后的选择与恢复](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L100-L120)



## 怎样把正常的空缺反馈给玩家？

为了彻底排查并验证修复效果，我们可以设计一组针对性的状态机测试用例。假设玩家当前想要寻找 Teams（团队死斗）模式的房间，我们可以依次向菜单回调模拟输入三种不同的搜索结果，并分别记录平台返回的候选数量以及菜单是否已发起加入请求这两项核心指标：

输入空数组（0 个候选）：平台返回数量为 0，菜单未发起加入。按钮应恢复可用，允许玩家重试，同时界面给出“当前搜索没有结果”的明确提示。

输入 1 个仅包含 FreeForAll 的候选：平台返回数量为 1，但玩法不匹配，菜单未发起加入。修复后的逻辑应当在此处同样恢复按钮并允许重试，且状态反馈需区分开来，提示“暂时没有对应玩法”。

输入包含 Teams 的 2 个混合结果：平台返回数量为 2，菜单命中目标并成功发起加入请求。此时按钮保持禁用，界面状态切换为“正在加入”，安静等待下一阶段的加入完成回调。

## 课程定位

如果你想在原工程中对照这段逻辑的具体演进，可以查阅配套插件课程的对应章节：在 第 22 节 的 14:23 至 14:47 处详细演示了遍历数组与 `MatchType` 玩法筛选的实现（相关字幕延续至 35:00）；而在 第 26 节（字幕至 19:32）中，则进一步讲解了如何通过完成通知（Delegate/Callback）来闭环处理异步状态与界面反馈。
