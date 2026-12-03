---
title: "Why can Join stay disabled after a successful search with plenty of results?"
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

The menu recovers after a failed search and when no rooms exist. There is a third ordinary outcome: rooms exist, but all of them advertise another game mode. It is easy to miss when tests only cover failure and an empty array.

## Follow one nonmatching result

Pressing Join disables the button. The callback walks the results, calls the subsystem to join the first matching `MatchType`, and returns. After the loop, this version re-enables the button only if the search failed or there were no results. A successful, nonempty list with zero matching modes therefore sends no join request and leaves Join disabled. The control flow alone shows the gap. [Disabling Join before searching](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L160-L167) · [Filtering results and restoring the button](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L100-L120) · [Forwarding results from the subsystem](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L148-L163)

## Give the player an accurate next action

Ask for Teams and return three fixtures: an empty list, a single FreeForAll session, then two sessions including Teams. The first two should allow retry, with messages distinguishing “no rooms” from “no Teams rooms.” Only the third should show “joining” and wait for the next callback. Logging the platform result count separately from whether the menu actually submitted a join makes the distinction visible. This is a source review, not a recorded live-service failure.

## Where to follow along

In the plugin chapter, lesson 22 covers type filtering around 14:23–14:47 (English captions through 35:00), and lesson 26 covers completion notifications (through 19:32).
