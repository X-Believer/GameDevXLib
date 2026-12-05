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

多人 FPS 里，自己和其他玩家看到的换枪动画来自不同的视角，但装备状态最后要对得上。这个 UE5 C++ 学习工程把换枪过程放在 Combat Component。奖励链路处理另一个联机问题，一次淘汰触发多个奖励时怎样安排 HUD 播报。

## 表现可以分开，状态交接要明确

拥有者先播放第一人称换枪 Montage，再发服务器 RPC，由服务器多播给其余端。动画通知到达时调用装备逻辑，所以适合用一次中途打断核对动画、当前武器和 HUD 是否走到同一步。奖励则先在服务端累计到 16 位标志，客户端拆成单项后排入表现队列。协议位决定标识，队列决定播报顺序。两处源码都可以用一个很短的双客户端测试说明问题。

## 简历表述

- 在 UE5/C++ 实现联机装备切换，协同本地 Montage、Server RPC、NetMulticast 与装备通知。
- 用位掩码编码一次结算的多种奖励，通过客户端队列依次展示，分离结算事实与 HUD 表现。
