---
title: "Why Is the Client Still on Warm-Up When the Host Has Started?"
subtitle: "Follow a match-state change from GameMode through the player controller to the HUD, then see how a late joiner obtains the current match display."
kind: "课程对读"
group: "Blaster · Match States"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "Blaster MatchState OnRep PlayerController HUD Warmup Late Join late join state synchronization"
status: "课程字幕与个人实现对读"
related: ["blaster-server-time-estimate"]
sources: [{"label": "Personal Implementation · Server-Side Notification Controller", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L61-L72"}, {"label": "Personal Implementation · Client Initial Snapshot", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L291-L313"}, {"label": "Personal Implementation · State Distribution and Control Element Creation", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L709-L774"}, {"label": "Personal Learning Repository · This chapter has been completed and submitted.", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/commit/408d2596e17a6e8f668cf2c6c9d3cf490f4b453c"}]
---

When you open two windows in a Blaster network shooter test, the host can already see the scoreboard while the remote player still sees the opening countdown. To trace this, follow how the server's `GameMode` moves the match from warm-up into play and then cooldown, logging the match state in each window. If both report `InProgress`, trace when the client creates its widgets; if the remote controller is still in `WaitingToStart`, follow how the current phase reaches it.

<span id="at-the-same-stage-the-host-and-the-remote-side-use-different-entry-points" aria-hidden="true"></span>
## Different Entry Points on Host and Remote, and UI Readiness

At the same stage, the host and the remote side use different entry points. After the server's `GameMode` changes phase, it enumerates the player controllers and passes the new phase to each one, with every controller storing `MatchState`. On a remote client, replication triggers `OnRep_MatchState`, which dispatches to the handler for the received value. [Server notification to controllers](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L61-L72)

On entering `InProgress`, this personal implementation checks the HUD and any existing character overlay, creates the overlay if needed, and hides the warm-up announcement. Reaching this creation branch on the host proves only that the server-side path works. [Dispatching state and creating widgets](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L709-L774)

It helps to separate the transition into three steps: the server deciding to start, the remote controller receiving that state, and the controller presenting its active-play panel. If receiving the state and presenting the panel are far apart, log whether the HUD and its child widget exist at that moment so you can tell a UI that became ready late apart from a slow state update.

<span id="what-will-be-received-upon-joining-later" aria-hidden="true"></span>
## What Late Joiners Need, and a Three-Window Check

Suppose warm-up begins at server time 40 seconds and lasts 10 seconds. A player joining at 48 seconds should see two seconds left, whereas a message that merely says "warmup started" could give them a fresh ten-second countdown. The join flow in the learning repository sends the current match phase, each phase's duration, and the level start time together; from this snapshot, the client can choose the right widgets and calculate where their countdown should start. [Personal Implementation · Client Initial Snapshot](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L291-L313)

<span id="let-three-windows-cover-three-opportunities" aria-hidden="true"></span>
## Covering Update and Snapshot Paths Across Three Windows

One suggested test setup is to have three windows cover three timings: window A present from the start of warm-up, window B joining in the last second of warm-up, and window C joining after the official start of the game. Record the first stage each window receives, when the HUD becomes available, and the number of character panels. Having B switch across the boundary and C see the official panels directly indicates that both the update and initial snapshot paths are covered; if the first two items look right but the panel is empty, prioritize checking whether the HUD is already available when creation runs. These are suggestions for testing, and no new online matches were run for this article.

For reference points, Match States Lesson 4 covers controller dispatch around 07:53 and 11:21 (subtitles through 20:12), and Lesson 5 covers HUD initialization around 11:05 (subtitles through 15:57). The later personal implementation includes a join snapshot, while this extension was traced through the source code.
