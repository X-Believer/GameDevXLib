---
title: "When everyone reaches the lobby, who chooses the match map?"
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

The host selected a two-player team match. A guest opened the lobby, but the match never starts. Seeing a Teams button earlier establishes neither that two players logged in on the server nor that the match type survived the trip.

## Count arrivals where the decision is made

On create, the project stores the desired number of public connections and the selected match-type string. After login, the lobby GameMode's `PostLogin` checks the length of the GameState's `PlayerArray` and obtains the subsystem from the game instance. It starts the next stage when the count **equals** the desired number. The server selects a map for FreeForAll, Teams or CaptureTheFlag and requests travel. The seamless-travel flag and concrete destination are visible together in this branch. [Retaining capacity and match type on create](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L20-L29) · [Checking arrivals and choosing the match map](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/LobbyGameMode.cpp#L13-L46)

## Log three values before changing the lobby

For each login, record actual server player count, desired count and stored match type. If the counts differ, check whether a join request was mistaken for a completed login. If the counts match, check the string against the implemented branches; there is no fallback map for an unknown type in this version. If spectators or explicit ready states are introduced, capacity and the match-start threshold should become independent settings.

## Where to follow along

In *Project Creation*, lesson 12 covers population and travel near 11:57 (captions through 24:22). *Capture the Flag* lessons 9–11 carry the match type through to map selection (through 20:36, 07:55 and 12:06).
