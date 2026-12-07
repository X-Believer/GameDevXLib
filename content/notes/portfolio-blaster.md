---
title: "Blaster｜联机对局状态与服务器计时"
subtitle: "让客户端 HUD 跟随服务器的对局阶段，利用 RPC 往返时间估计倒计时所用的服务器时间。"
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Stephen Ulibarri"]
keywords: ["EOS_Learning_Blaster","UE 5.3","C++","RPC","Replication","RTT","Steam OSS","HUD","网络时钟"]
sources: [{"label":"EOS_Learning_Blaster","url":"https://github.com/X-Believer/EOS_Learning_Blaster"},{"label":"服务器时间采样与往返时间","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L315-L327"},{"label":"阶段变化与客户端回调","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L709-L742"},{"label":"会话后端配置","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Config/DefaultEngine.ini#L80-L91"}]
related: ["shuyang-projects","blaster-match-state-hud","blaster-server-time-estimate","blaster-team-result-boundaries"]
---

当一名玩家在倒计时中途连入 Blaster 的对局时，客户端不能只拿到一张静态画面，而是要立刻确认两件事：这局游戏目前走到了哪个阶段，以及服务器此刻的真实时间是多少。在这个基于 UE 5.3 的联机射击课程工程中，公开提交的在线会话配置使用了 Steam Online Subsystem，整个架构把对局阶段的推进、跨端时间估计和屏幕 HUD 刷新串成了一条完整链路。

<span id="倒计时怎样跟上服务器" aria-hidden="true"></span>

## 倒计时同步与时钟偏差估算

在多人联机的架构分工上，服务端与客户端各自承担明确的职责：Game Mode 负责在权威端推进整个对局的阶段状态，而各个客户端的 PlayerController 则根据接收到的阶段变化去安排对应的 HUD 显示。

为了让所有人的倒计时对齐，客户端和服务器之间通过一套基于 RPC 的往返时间采样来校准时钟：

1. **发起采样请求**：客户端发出一条 RPC，并在本地记录下发出这一刻的时间戳。
2. **服务器记录并回包**：服务器收到请求后，将自己接收到该请求时的服务器时间写入回复包发回。
3. **计算时间差值**：客户端收到回复后测算出完整的往返延迟（RTT），取其一半作为回包在网络传输中耗费的估计时间，从而算出服务器时钟与本地时钟之间的差值，供后续本地倒计时推算使用。

需要指出的是，这种取往返延迟一半的做法有一个前提假设，即网络的上下行延迟大致相近。如果在技术面试中探讨这套机制，可以画一条收发时间线，推演当单向网络延迟出现不对称时，客户端估算出的倒计时会向哪一边偏移；同时也可以顺着这条路径继续深挖，分析晚加入的玩家究竟是如何向服务器取得最初的阶段状态的。

<span id="简历表述" aria-hidden="true"></span>

## 工程实践与简历要点提炼

如果要将这套 UE 5.3 联机同步机制整理为工程履历或面试复盘素材，可以围绕以下两个核心动作来概括：

* 在 UE 5.3 联机射击项目中组织对局阶段同步与 HUD 状态刷新，完整覆盖热身、正式对局和冷却三个核心阶段。
* 通过 C++ RPC 采样 RTT 估计服务器时间，结合 Game Mode 与 PlayerController 的协作机制，理清客户端倒计时同步和晚加入初始化的实现路径。
