---
title: "A friend is hosting. Why can’t my session search find their match?"
subtitle: "Separate a room the platform did not return from one the menu discarded when filtering by match type."
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Online Sessions LAN presence session advertising MatchType search filtering lobby discovery"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Host advertisement settings", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L42-L54"}, {"label": "Search request settings", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L63-L82"}, {"label": "Choosing a match type among results", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L100-L120"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

“I can't find my friend's room” could mean that the platform returned no such room, or that it returned the room and the menu rejected it. Both look identical if the only diagnostic says “search finished.”

## What did the host publish and the guest query?

In the pinned plugin, the NULL subsystem determines LAN mode. Creation configures public connections, advertisement, presence and the lobby option when available. The host also advertises `MatchType`. Search independently selects LAN mode, sets a presence condition and limits the number of results. The platform must return compatible candidates before the menu can filter them. These details are specific to the implementation and its engine and service versions. [Host advertisement settings](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L42-L54) · [Search request settings](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L63-L82)

## Count twice

Publish two test rooms with different match types. Record how many results the platform returned and how many match the menu's requested value. Zero candidates suggests checking search settings and environment. Two candidates but zero matches points to the advertised key or value. One matching candidate followed by no world transition moves the investigation to joining and address resolution. [Choosing a match type among results](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L100-L120)

## Where to follow along

In the plugin chapter, lessons 4 and 5 introduce the Online Subsystem and session flow (captions through 09:32 and 06:06). Lesson 11 revisits the advertised MatchType near 07:10 (through 21:20).
