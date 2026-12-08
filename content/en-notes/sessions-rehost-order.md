---
title: "Can a Host Create a New Room Before the Old One Finishes Destroying?"
subtitle: "A pending-rehost flag preserves the host's choices across destruction. Check whether the original call also falls through to creation."
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Online Sessions DestroySession CreateSession rehost asynchronous order retry delegate"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Control flow when the named session already exists", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L20-L41"}, {"label": "Creating a replacement after destruction", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L175-L187"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

Right after a match ends, the host switches to a different game mode and presses Host once. From the player's perspective, this is a single action to start a fresh round, yet under the hood the session layer has to retire the existing named session before standing up a new one. When tracing fast-rehost behavior in code, the single most revealing check is to follow the statement immediately after the call to destroy the old session.

<span id="what-survives-the-asynchronous-operation" aria-hidden="true"></span>

## Preserving Rehost Intent Across Callbacks and an Unintended Fall-Through

In the examined commit of the Blaster learning repository, detecting an existing `NAME_GameSession` triggers a straightforward handoff: the code records a pending-rehost flag alongside the target connection count and new match type, then calls `DestroySession`. [Control flow when the named session already exists](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L20-L41) Once the asynchronous teardown succeeds, the destroy callback inspects that flag, clears it, and invokes `CreateSession` using the cached settings. [Creating a replacement after destruction](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L175-L187) Saving those parameters bridges the gap across the original function's lifetime so the replacement room still knows which configuration to apply.

A closer look at the branching logic in this commit reveals an easy-to-miss detail: the existing-session branch does not immediately return after calling `DestroySession`. Because execution continues past that block, the original call can fall straight through into the standard creation path below it. Seeing a rehost callback in the codebase therefore does not guarantee that no creation request fires before the old room finishes tearing down. While actual platform behavior and callback timing determine how those overlapping attempts resolve in practice, the source code itself clearly exposes the ordering risk.

<span id="check-operation-order-without-relying-on-network-timing" aria-hidden="true"></span>

## Verifying Execution Order Without Relying on Network Timing

Rather than hoping local network latency happens to stretch out long enough to expose a race condition, you can verify session ordering reliably with a test double. Hold the destroy callback in a pending state, trigger Rehost once, and count how many creation calls reach the underlying subsystem. Under a strictly serialized design, the create count must remain 0 while destruction is still pending, then increment to 1 with the updated match type only after the destroy callback completes.

To cover failure paths as well, configure the test double to return a failed destroy result and observe how the state recovers. Check whether the menu cleanly exits its waiting state instead of leaving the host stuck on a loading prompt, and verify that any subsequent attempt to host cannot accidentally reuse stale settings left over from the failed transition.

<span id="where-to-follow-along" aria-hidden="true"></span>

## Where to Follow Along in the Course and Repository

For background on the baseline session lifecycle, see plugin lesson 18 on session creation (captions through 25:05) and lesson 26 starting near 07:01 for handle management and menu cleanup (through 19:32). The specific pending-rehost branching analyzed here comes directly from the linked learning repository.
