---
title: "FPS Multiplayer｜联机换枪与奖励队列"
subtitle: "对齐第一、第三人称换枪表现，用位掩码传递一次结算内的多种奖励。"
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Stephen Ulibarri"]
keywords: ["Learning_FPSMultiplayer","UE5","C++","RPC","NetMulticast","Animation Montage","Anim Notify","位掩码","FIFO 队列"]
sources: [{"label":"Learning_FPSMultiplayer","url":"https://github.com/X-Believer/Learning_FPSMultiplayer"},{"label":"换枪的本地、服务器和多播路径","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L72-L139"},{"label":"合并一次结算中的多个奖励","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L49-L71"},{"label":"按位解码与提示队列","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L106-L137"}]
related: ["shuyang-projects","fps-equip-notify-interrupt","fps-award-mask-queue","fps-reserve-by-item-type"]
---

在多人第一人称射击游戏中，本地玩家与观察者看到的换枪动画来自不同视角，但双方最终的武器装备状态必须保持一致。这个 UE5 C++ 学习工程将换枪逻辑集中放在 Combat Component 中，同时通过另一条奖励链路，解决单次淘汰触发多项奖励时的 HUD 播报编排问题。

<span id="表现可以分开状态交接要明确" aria-hidden="true"></span>

## 表现分离与状态交接

本地玩家触发换枪时，拥有者客户端先播放第一人称换枪 Montage，随后向服务器发送 Server RPC，由服务器通过 NetMulticast 同步给其余客户端。由于实际的装备切换逻辑由动画通知触发调用，如果换枪过程在中途被打断，这一节点正好可以用来核对动画进度、当前武器状态以及 HUD 显示是否停留在同一步骤。

另一条奖励链路则处理结算事实与界面表现的解耦。当单次淘汰同时满足多个奖励条件时，服务器先将结果累计写入一个 16 位标志中；客户端收到数据后，再把位掩码拆解为独立的奖励单项，按顺序排入本地表现队列。在这一设计里，协议中的比特位负责标识具体奖励，而客户端队列负责控制播报节奏。这两处源码实现，都可以借助一个简短的双客户端测试来观察和验证状态流转。



## 简历表述

- 在 UE5/C++ 实现联机装备切换，协同本地 Montage、Server RPC、NetMulticast 与装备通知。
- 用位掩码编码一次结算的多种奖励，通过客户端队列依次展示，分离结算事实与 HUD 表现。
