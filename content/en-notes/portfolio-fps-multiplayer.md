---
title: "FPS Multiplayer | Weapon switching and award queues"
subtitle: "Coordinate first- and third-person weapon switching, and carry multiple elimination awards in a bitmask."
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Stephen Ulibarri"]
keywords: ["Learning_FPSMultiplayer","UE5","C++","RPC","NetMulticast","Animation Montage","Anim Notify","bitmask","FIFO queue"]
sources: [{"label":"Learning_FPSMultiplayer","url":"https://github.com/X-Believer/Learning_FPSMultiplayer"},{"label":"Local, server, and multicast weapon cycling","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L72-L139"},{"label":"Combine awards from one elimination","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L49-L71"},{"label":"Decode award flags and play the presentation queue","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L106-L137"}]
related: ["shuyang-projects","fps-equip-notify-interrupt","fps-award-mask-queue","fps-reserve-by-item-type"]
---

In a multiplayer FPS, the local player and observers see different weapon-switch animations, but they need to agree on the equipped weapon. This UE5 C++ course project puts the switching flow in a Combat Component. Its award pipeline tackles a different presentation problem when one elimination earns several awards at once.

## Coordinating state and presentation

The owning client starts a first-person montage and sends a server RPC. The server multicasts to the other participants. An animation notify reaches the equip logic, making an interrupted montage a useful way to check the relationship between animation, weapon state, and HUD. On the award side, the server combines conditions in a 16-bit mask. The client decodes the flags into individual awards and enqueues their presentation. Flag positions identify awards, while the queue controls how they appear.

## Résumé highlights

- Implemented networked weapon cycling in UE5 C++ using local montages, server RPCs, multicast, and animation notifies.
- Packed multiple elimination awards into a bitmask and used a client-side queue to sequence HUD feedback independently of scoring.
