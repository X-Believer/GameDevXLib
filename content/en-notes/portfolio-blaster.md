---
title: "Blaster | Multiplayer Match State and Server Clock Synchronization"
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

When a player connects to a Blaster match mid-countdown, the client needs two immediate pieces of information: which phase the match is currently in, and a usable estimate of the server's current clock. Built as a UE 5.3 multiplayer shooter course project—with its pinned public revision configured to use Steam as its Online Subsystem—the architecture links match-phase progression and clock estimation directly to the player's HUD.



## How the Countdown Follows the Server

The responsibility for state progression and visual feedback is split cleanly between the authority and the client: the Game Mode advances the match through its phases on the server, while each client's PlayerController responds to those phase transitions by updating the HUD accordingly.

To keep the countdown display aligned across machines, the client estimates the server clock through a C++ RPC round-trip exchange:

1. **Client Request**: The client sends an RPC to the server while recording its own local send timestamp.
2. **Server Reply**: Upon receiving the request, the server replies with the exact server timestamp at the moment of receipt.
3. **Offset Calculation**: Once the reply arrives, the client measures the total round-trip time (RTT) and uses half of that value to estimate how long the reply spent in transit, yielding a clock offset it can apply to drive its local countdown.

Because halving the RTT assumes roughly symmetric upload and download latency, an asymmetric network connection serves as a practical scenario for explaining where and why the client's displayed timer can drift. In technical discussions, tracing this exchange on a timeline also leads naturally into examining how a late-joining player retrieves the initial match-phase state upon connecting.



## Résumé Highlights

When summarizing this UE 5.3 multiplayer implementation for a technical portfolio or résumé, the engineering work centers on two key areas:

* Implemented multiplayer match-phase handling and HUD updates for warmup, play, and cooldown in UE 5.3.
* Estimated server time using C++ RPC round trips and tied the result to the client countdown and late-join initialization path.
