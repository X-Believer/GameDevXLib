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

在 Blaster 联机射击测试中打开两个窗口时，有时会出现这样的错位：主机已经看到计分界面，远端玩家屏幕上却还显示开场倒计时。排查这类问题时，可以先看服务器上的 `GameMode` 如何推动比赛从预热进入对局，再进入结算，并在服务器和远端各打印一次比赛阶段。如果两边都显示 `InProgress`，重点追查客户端控件何时创建；如果远端仍停留在 `WaitingToStart`，则顺着当前阶段怎样到达它的控制器往下查。

<span id="同一阶段主机和远端走不同的入口" aria-hidden="true"></span>
## 主机与远端的不同入口，以及界面准备时机

同一阶段下，主机和远端走的是不同的入口。服务端 `GameMode` 改变阶段后，会枚举玩家控制器并把新阶段交给每个控制器；控制器内部保存着 `MatchState`。在远端客户端上，`MatchState` 发生复制更新时会触发 `OnRep_MatchState`，再由它根据收到的值调用对应的处理函数。[个人实现 · 服务端通知控制器](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L61-L72)

当进入 `InProgress` 时，个人实现会先检查 HUD 以及既有的角色信息面板，随后按需创建面板，并将热身公告隐藏。需要留意的是，主机能走到这一步创建逻辑，只能说明服务器这一侧的工作正常，不能直接代表远端界面链路也畅通。[个人实现 · 状态分发与控件创建](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L709-L774)

因此，可以把一次状态切换拆成三个节点来看：服务端确定开赛、远端收到阶段、控制器把角色面板显示出来。如果第二步和第三步之间间隔很长，可以单独记录远端 HUD 对象以及它当时的子控件。这样能够分辨出是先收到状态、后创建界面，从而避免把界面准备得晚误判成状态复制慢。

<span id="晚加入该收到什么" aria-hidden="true"></span>
## 晚加入玩家该收到什么，以及三窗口验证思路

晚加入的玩家需要知道的不仅是“现在处于哪个阶段”，还有时间进度。假设预热从服务器第 40 秒开始、时长 10 秒，那么第 48 秒进来的玩家应该看见余下的两秒；如果只传一句“开始预热”，就可能让他误以为还有十秒。个人仓库的加入流程会把当前阶段、各阶段时长和关卡起始时间一起发给客户端，客户端再按这份快照设置界面，从而同时解决“现在该显示哪套控件”和“控件里的倒计时从哪里算起”这两个问题。[个人实现 · 客户端初始快照](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L291-L313)

<span id="让三个窗口覆盖三个时机" aria-hidden="true"></span>
## 用多窗口观察更新路径与初始快照

在排查或验证时，一种建议测试是安排三个窗口覆盖不同时机：让窗口 A 从预热开始就在场，窗口 B 在预热最后一秒加入，窗口 C 在正式开赛后加入。分别记录每个窗口首次收到的阶段、HUD 可用时刻以及角色面板数量。如果窗口 B 能在边界切换，且窗口 C 能直接看到正式面板，说明状态更新和初始快照两条路径都覆盖到了；若前两个记录正确但面板仍为空，可优先检查创建时 HUD 是否已经可用。以上属于建议测试，本文并未为此运行新的联网对局。

在定位资料时，Match States 第 4 节大约 07:53 和 11:21 附近涉及通过控制器的分发（字幕延续至 20:12），第 5 节大约 11:05 附近涉及 HUD 初始化讨论（字幕延续至 15:57）。后续的个人实现已包含加入快照，而这一段的扩展内容来自源码追踪。
