---
title: "Blaster | Replicated match phases and server time"
subtitle: "Keep the multiplayer HUD aligned with the server’s match phase and estimate its clock from RPC round trips."
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Stephen Ulibarri"]
keywords: ["EOS_Learning_Blaster","UE 5.3","C++","RPC","Replication","RTT","Steam OSS","HUD","network clock"]
sources: [{"label":"EOS_Learning_Blaster","url":"https://github.com/X-Believer/EOS_Learning_Blaster"},{"label":"Server-time samples and round-trip timing","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L315-L327"},{"label":"Match phases and client callbacks","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L709-L742"},{"label":"Configured session backend","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Config/DefaultEngine.ini#L80-L91"}]
related: ["shuyang-projects","blaster-match-state-hud","blaster-server-time-estimate","blaster-team-result-boundaries"]
---

A player joining Blaster during a countdown needs both the current match phase and a usable estimate of server time. This UE 5.3 multiplayer shooter course project ties phase changes and clock estimation to the HUD. The pinned public revision configures Steam as its Online Subsystem.

## How the countdown follows the server

The Game Mode advances the match, and the PlayerController responds by changing the HUD. A client sends an RPC with its local send time. The server replies with its receive time, and the client uses half the measured round-trip time to estimate how much time the reply spent in transit. The result is an offset the client can use for its countdown. The estimate assumes roughly symmetric latency, which makes an asymmetric connection a useful example when explaining where the display can drift.

## Résumé highlights

- Implemented multiplayer match-phase handling and HUD updates for warmup, play, and cooldown in UE 5.3.
- Estimated server time using C++ RPC round trips and tied the result to the client countdown and late-join initialization path.
