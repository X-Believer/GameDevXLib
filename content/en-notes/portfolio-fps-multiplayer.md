---
title: "FPS Multiplayer | Networked Weapon Switching and Award Queue"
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

In a multiplayer FPS, the local player and observers watch weapon-switch animations from different perspectives, yet every participant still needs to agree on the final equipped weapon. This UE5 C++ course project encapsulates the weapon-switching flow inside a Combat Component, while its award pipeline tackles a separate presentation challenge: sequencing HUD notifications when a single elimination triggers multiple awards at once.



## Coordinating State and Presentation

When switching weapons, the owning client begins by playing a first-person montage and sending a server RPC, prompting the server to multicast the action to the remaining participants. Because the actual equip logic executes when an animation notify fires, an interrupted montage serves as a practical checkpoint to verify whether the animation, weapon state, and HUD stay aligned.

On the award side, the architecture separates scoring state from visual feedback. When one elimination meets multiple conditions, the server combines them into a 16-bit mask. Upon receiving the mask, the client decodes the flags into individual awards and enqueues their presentation. In this flow, bit positions identify which awards were earned, whereas the client-side queue governs the order in which they appear on screen.



## Résumé Highlights

- Implemented networked weapon cycling in UE5 C++ using local montages, server RPCs, multicast, and animation notifies.
- Packed multiple elimination awards into a bitmask and used a client-side queue to sequence HUD feedback independently of scoring.
