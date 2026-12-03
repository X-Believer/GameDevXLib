---
title: "The join callback fired. Why hasn’t the client reached the lobby?"
subtitle: "A join callback, successful address resolution and arrival in a new world are independently observable events."
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Online Sessions JoinSession GetResolvedConnectString NAME_GameSession ClientTravel lobby address resolution"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Forwarding the platform join result", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L165-L173"}, {"label": "Resolving the connection string and requesting client travel", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L123-L141"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

A player can discover a room and still fail to join it. A successful join can also be followed by a failed travel. A single “joined” log offers little help to someone waiting at the menu.

## Turn the platform result into a travel request

The subsystem passes the join-result enum to the menu. The menu asks the session interface for the connection string for `NAME_GameSession`, gets a local controller, and attempts `ClientTravel`. In the pinned path it does not branch on the received result or check the boolean returned by `GetResolvedConnectString`. Reaching the callback therefore does not establish that an appropriate address is available. [Forwarding the platform join result](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L165-L173) · [Resolving the connection string and requesting client travel](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L123-L141)

## Record the stages the player can actually reach

Log a request identifier, the join result, whether an address resolved, whether travel was requested and when the local client reached the new world. The order can be checked without logging the address itself. Use a test double for failed join, successful join without an address, and successful join with an address. The first two should return the menu to a recoverable state. The last should request travel; if the world still fails to load, keep that as a separate diagnosis.

## Where to follow along

In the plugin chapter, lesson 11 covers client joining (English captions through 21:20), and lesson 22 follows the menu from result filtering to joining (through 35:00).
