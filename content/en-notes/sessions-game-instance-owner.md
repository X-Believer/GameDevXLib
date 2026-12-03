---
title: "Before a character has spawned, who handles the main menu’s request to host?"
subtitle: "Moving session operations out of a character lets a menu submit requests before a pawn exists and across map travel."
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "OnlineSubsystem UGameInstanceSubsystem online sessions menu object lifetime PIE"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Character-based host entry in the standalone exercise", "url": "https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Source/MenuSystem/MenuSystemCharacter.cpp#L91-L117"}, {"label": "Plugin subsystem interface and completion notifications", "url": "https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Public/MultiplayerSessionsSubsystem.h#L22-L47"}, {"label": "The Blaster menu obtains the subsystem", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L34-L47"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

A main menu may have no playable pawn. A character that does exist will often be destroyed during travel. The early exercise gets session calls working in a character; the later plugin moves that responsibility to an object with the right lifetime. [Character-based host entry in the standalone exercise](https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Source/MenuSystem/MenuSystemCharacter.cpp#L91-L117)

## Which object will outlive the request?

`UMultiplayerSessionsSubsystem` derives from `UGameInstanceSubsystem`. The menu gets it from its own game instance and asks it to create, find, join or destroy sessions. The subsystem manages the platform interface and pending operations and returns results through notifications. The UI chooses what to show and when to travel. A new map can replace the GameMode and pawn while its menu still retrieves the same game-instance subsystem. [Plugin subsystem interface and completion notifications](https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Public/MultiplayerSessionsSubsystem.h#L22-L47) · [The Blaster menu obtains the subsystem](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L34-L47)

## Test two instances as well as two maps

Log the game instance, subsystem and window for two independent clients. A new menu within one client should find that client's existing subsystem. The other client should have its own. A generic “subsystem found” log would conceal a wrong PIE world context. Finally try hosting from a menu map with no pawn. This directly checks the dependency the extraction was meant to remove.

## Where to follow along

In the plugin chapter, lesson 7 covers the platform interface near 03:58 (captions through 12:55), lesson 13 the game-instance subsystem near 03:39 (through 12:53), and lesson 16 menu bindings (through 17:36).
