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

一名玩家在倒计时中途加入 Blaster 时，客户端得知道这局已经进入哪个阶段，还要算出服务器此刻的时间。这个 UE 5.3 联机射击课程工程把阶段变化、时间估计和 HUD 更新连了起来，公开提交的在线会话配置使用 Steam Online Subsystem。

## 倒计时怎样跟上服务器

Game Mode 推进对局阶段，PlayerController 根据阶段安排 HUD。客户端发出 RPC 并保留发送时刻，服务器回复收到请求时的时间，客户端以往返延迟的一半估计回包在路上的时间，再计算服务器时钟与本地时钟的差值。这个估计依赖上下行延迟大致相近，面试中可以画一条时间线，说明单向延迟不对称时倒计时会偏向哪边，也可以继续追问晚加入玩家怎样取得最初的阶段状态。

## 简历表述

- 在 UE 5.3 联机射击项目中组织对局阶段同步与 HUD 状态刷新，覆盖热身、正式对局和冷却。
- 通过 C++ RPC 采样 RTT 估计服务器时间，结合 Game Mode 与 PlayerController 解释客户端倒计时和晚加入初始化。
