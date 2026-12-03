---
title: "The session exists. Why must the host still open a listen-server lobby?"
subtitle: "Creating an online session advertises a room. The listen host still needs to bring up the world that accepts players."
kind: "课程对读"
group: "Blaster · Lobby Travel"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster lobby ServerTravel listen server online session ClientTravel map"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Saving the lobby travel path", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L11-L18"}, {"label": "Server travel after session creation", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L75-L96"}, {"label": "Client travel using the resolved address", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L123-L139"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

A room can appear in a search list before the correct server world is running. The course separates creating a session record from opening the lobby, which makes these two milestones visible.

## Who chooses the world?

`MenuSetup` accepts a lobby asset path, appends `?listen` and stores the travel URL. When session creation completes successfully, the host obtains its current world and calls `ServerTravel`. Joining clients instead use an address resolved through the session interface. Two clients opening independent maps with the same scenery would look alike without sharing a match. [Saving the lobby travel path](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L11-L18) · [Server travel after session creation](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L75-L96) · [Client travel using the resolved address](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L123-L139)

## Verify the session and world separately

Log when the host receives session creation success and when it reaches the lobby. Have another player join, check the server's player list grows, and confirm the client has its new world and local controller. If the host gets success but never changes maps, inspect the lobby asset path and travel call. If the lobby runs but the new player never appears on its list, investigate joining and connecting.

## Where to follow along

In the plugin chapter, lesson 25 covers PathToLobby and server travel near 03:20 (captions through 07:02); lesson 23 covers tracking arriving players (through 19:31).
