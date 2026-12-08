---
title: "Everyone Is in the Lobby—Who Decides Which Match Map Loads Next?"
subtitle: "The lobby GameMode chooses when and where to travel using the actual login count and the host's requested match type."
kind: "课程对读"
group: "Blaster · Lobby Travel"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster LobbyGameMode PostLogin PlayerArray MatchType seamless travel lobby map"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Retaining capacity and match type on create", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L20-L29"}, {"label": "Checking arrivals and choosing the match map", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/LobbyGameMode.cpp#L13-L46"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

Picture a common multiplayer debugging scenario: the host selects a two-player team match, the guest opens the lobby, and then nothing happens—the match never starts. Seeing a Teams button earlier in the menu establishes neither that both players have actually completed login on the server nor that the chosen match type survived the transition. Pinpointing the stall requires looking at the exact server-side branch where map selection occurs.



## Count Arrivals Where the Decision Is Made

When creating a session, this solo project stores two values at the entry point: the desired number of public connections and the selected match-type string. Once a player connects to the lobby, the lobby `GameMode`'s `PostLogin` function checks the current length of the `GameState`'s `PlayerArray` and retrieves the subsystem from the game instance.

The current trigger condition relies on an exact match, advancing to the next stage only when the server's player count equals the desired count. Once that threshold is met, the code evaluates the stored string to pick a map for `FreeForAll`, `Teams`, or `CaptureTheFlag`, and the server requests travel [Retaining capacity and match type on create](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L20-L29) ·. [Checking arrivals and choosing the match map](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/LobbyGameMode.cpp#L13-L46) Both the seamless-travel flag and the concrete destination path are visible together right inside this branch.



## Log Three Values Before Changing the Lobby

Before modifying any lobby behavior, we recommend logging three values in order for each login event: the actual server player count, the desired count, and the stored `MatchType`.

If the first two numbers differ, check first whether a client's join request was mistaken for a completed server login. If the counts match yet no travel occurs, verify that the stored string aligns with one of the implemented branches, as this version triggers strictly on equality and provides no fallback map for an unknown type. Looking ahead, if the project introduces spectators or explicit ready states, public connection capacity and the match-start threshold should be separated into two independent settings.



## Where to Follow Along

To trace this implementation step by step, check two parts of the source material: Project Creation lesson 12 covers lobby population checks and travel near 11:57 (with captions running through 24:22), while Capture the Flag lessons 9–11 walk through passing the match type into the subsystem and selecting the target map (with captions running through 20:36, 07:55, and 12:06, respectively).
