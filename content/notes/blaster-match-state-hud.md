---
title: "主机已经开赛，为什么客户端还停在热身界面？"
subtitle: "沿 GameMode、玩家控制器和 HUD 追踪一条状态变化，再看迟到的玩家怎样获得当下的比赛画面。"
kind: "课程对读"
group: "Blaster · Match States"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster MatchState OnRep PlayerController HUD Warmup Late Join 晚加入 状态同步"
status: "课程字幕与个人实现对读"
related: ["blaster-server-time-estimate"]
sources: [{"label":"个人实现 · 服务端通知控制器","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L61-L72"},{"label":"个人实现 · 客户端初始快照","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L291-L313"},{"label":"个人实现 · 状态分发与控件创建","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L709-L774"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/EOS_Learning_Blaster/commit/408d2596e17a6e8f668cf2c6c9d3cf490f4b453c"}]
---

在 Blaster 里开两个测试窗口。主机已经看到计分界面，远端玩家屏幕上却还显示开场倒计时。服务器的 GameMode 推动比赛从预热进入对局，再进入结算。此时先在服务器和远端各打印一次比赛阶段。若两边都到了 `InProgress`，追客户端控件何时创建。若远端仍为 `WaitingToStart`，沿当前阶段怎样到达它的控制器查起。

## 同一阶段，主机和远端走不同的入口

服务端 GameMode 改变阶段后枚举玩家控制器，把阶段交给每个控制器。控制器保存 MatchState；该属性在远端发生复制更新时，OnRep_MatchState 根据收到的值调用对应处理函数。进入 InProgress 时，个人实现先检查 HUD 和既有的角色信息面板，再按需创建面板，将热身公告隐藏。主机能走到创建逻辑，只能说明服务器这一侧工作正常。[个人实现 · 服务端通知控制器](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L61-L72) · [个人实现 · 状态分发与控件创建](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L709-L774)

把一次切换拆成服务端确定开赛、远端收到阶段、控制器把角色面板显示出来。如果第二步和第三步间隔很长，可以单独记录远端 HUD 对象及它当时的子控件。这样能看出是否先收到状态、后创建界面，避免把界面准备晚当成状态复制慢。

## 晚加入该收到什么？

假设预热从服务器第 40 秒开始，时长 10 秒。第 48 秒进来的玩家应该看见余下的两秒。只传“开始预热”会让他误以为还有十秒。个人仓库的加入流程把当前阶段、各阶段时长和关卡起始时间一起发给客户端，再按这个快照设置界面。从结果看，这解决了两个问题：现在应该显示哪套控件，以及控件里的倒计时从哪里算起。[个人实现 · 客户端初始快照](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L291-L313)

## 让三个窗口覆盖三个时机

让 A 从预热开始就在场，B 在预热最后一秒加入，C 在正式开赛后加入。记录每个窗口首次收到的阶段、HUD 可用时刻、角色面板数量。B 能在边界切换，C 能直接看到正式面板，才说明更新和初始快照两条路径都覆盖到了。若前两个数字正确，面板却为空，优先检查创建时 HUD 是否已经可用。以上是建议测试，未在本文中运行新的联网对局。

阅读定位为 Match States 第 4 节 07:53 和 11:21 附近的控制器分发（字幕至 20:12），以及第 5 节 11:05 附近的 HUD 初始化讨论（字幕至 15:57）。后续个人实现已经包含加入快照；这一段扩展来自源码。

