---
title: "Can a host create a session for a new mode before the old session is destroyed?"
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

The host finishes a match, chooses a different mode and presses Host once. Internally the old named session still needs to be retired. Follow the statement immediately after the call to destroy it.

## What survives the asynchronous operation?

When `NAME_GameSession` already exists, Blaster records a pending-rehost flag, the connection count and match type, then calls `DestroySession`. A successful destroy callback checks the flag, clears it, and calls `CreateSession` with the saved settings. That preserves the requested replacement across the original function's lifetime. [Control flow when the named session already exists](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L20-L41) · [Creating a replacement after destruction](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L175-L187)

The existing-session branch in this commit does not immediately return after calling `DestroySession`. The original call can therefore fall through into ordinary creation too. The source establishes that ordering risk; the platform and callback timing determine the outcome of actual attempts.

## Check operation order without relying on network timing

Hold the destroy callback pending in a test double, press Rehost once, and count underlying creates. For a serialized design the expected count is zero before destruction completes and one afterward, with the new match type. Repeat with destroy failure and inspect whether the menu leaves its waiting state and whether a later attempt can accidentally reuse stale settings.

## Where to follow along

Plugin lesson 18 covers creation (captions through 25:05); lesson 26 revisits handle management and the menu near 07:01 (through 19:32). The rehost branch is from the linked learning repository.
