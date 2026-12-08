---
title: "Why Does the Join Button Stay Disabled After a Successful Search? A Static Analysis of the UE Blaster Menu"
subtitle: "A successful search with nonempty results can still yield no usable match. That case needs a menu transition."
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Online Sessions FindSessions match type search results Join button retry UI state"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Disabling Join before searching", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L160-L167"}, {"label": "Filtering results and restoring the button", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L100-L120"}, {"label": "Forwarding results from the subsystem", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L148-L163"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

In Unreal Engine multiplayer development, building a resilient session-joining flow requires handling edge cases just as carefully as the happy path. Looking at the classic Blaster multiplayer shooter project, clicking the "Join" button on the menu immediately disables it to prevent duplicate search requests. However, under a specific combination of search results, this button can become permanently greyed out, locking the player out of retrying. [Disabling Join before searching](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L160-L167)

<span id="follow-one-nonmatching-result" aria-hidden="true"></span>

## Follow one non-matching result

A static analysis of the menu's callback logic reveals a gap in its conditional branches. When the online subsystem finishes searching and returns an array of candidate sessions, the menu iterates through the array and inspects the `MatchType` of each session. As soon as it finds a match for the desired game mode, it calls `JoinSession` and immediately executes a return, handing off control to the join-completion phase. [Forwarding results from the subsystem](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L148-L163)

The bug occurs when the search query succeeds and returns a non-empty array of candidates, yet none of those candidates match the requested game mode. In the original code, the logic to re-enable the "Join" button only triggers if the search query failed or if the returned array is completely empty (which only represents zero results for that specific request). Consequently, when active sessions of other game modes exist—making the array non-empty—the loop finishes without hitting the return statement, skips `JoinSession`, and bypasses the button re-enablement check. The button remains stuck in its disabled state indefinitely. (Note: This behavior is derived from a static review of a fixed code commit and has not been tested against a live online platform.) [Filtering results and restoring the button](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L100-L120)



## Give the player an accurate next action

To verify a fix for this state lock, we can run a three-step verification exercise. Assume a player is searching specifically for a Teams match. By feeding three distinct mock payloads into the menu's search-complete handler, we can log two key metrics for each case—the number of candidates returned by the platform and whether the menu initiated a join request—and verify the UI response:

An empty array (0 candidates): The platform returns 0 results, and no join request is initiated. The button should re-enable for retry, displaying a clear message stating there are currently no search results.

A single candidate set to FreeForAll: The platform returns 1 result, and no join request is initiated due to the mode mismatch. With the fix applied, the button must also re-enable here, accompanied by distinct feedback indicating that no matching game mode is currently available.

Two candidates where at least one is Teams: The platform returns 2 results, and the menu initiates a join request upon hitting the match. The button stays disabled, and the UI transitions into a "Joining..." state to await the next-stage completion callback.



## Where to follow along

If you want to trace this exact implementation in the reference plugin course, check Lecture 22 from 14:23 to 14:47 for the `MatchType` filtering loop (with relevant subtitles running up to 35:00), and Lecture 26 (subtitles up to 19:32) for handling completion notifications cleanly across asynchronous states.
