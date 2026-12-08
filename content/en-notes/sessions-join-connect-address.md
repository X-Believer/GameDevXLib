---
title: "Why Hasn't the Client Entered the Lobby After Receiving the Join Callback?"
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

During multiplayer debugging, a client log might clearly print a single "joined" message while the player remains stuck at the main menu. With only that generic log entry, it is difficult to tell whether the breakdown occurred in the matchmaking service, address resolution, or map loading. Discovering a room, receiving a join result, and reaching the target world are three distinct stages that can fail independently.

<span id="turn-the-platform-result-into-a-travel-request" aria-hidden="true"></span>

## Turning the Platform Result into a Travel Request

Once the subsystem receives a response, it passes the join-result enum to the menu. The menu then queries the session interface for the connection string associated with `NAME_GameSession`, retrieves a local controller, and attempts to call `ClientTravel`. However, in the pinned repository path, the callback neither branches on the received result nor checks the boolean value returned by `GetResolvedConnectString` [Forwarding the platform join result](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L165-L173). [Resolving the connection string and requesting client travel](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L123-L141)

Without these checks, simply reaching the completion callback does not establish that a valid, usable address is actually available for travel.

<span id="record-the-stages-the-player-can-actually-reach" aria-hidden="true"></span>

## Recording Reachable Stages and Diagnostic Boundaries

To clarify how far the client actually progresses, it is recommended to log the following sequence of events:

* A request identifier
* The join result
* Whether an address resolved
* Whether travel was requested
* When the local client reached the new world

Logging this sequence allows you to verify execution order without exposing the actual server address.

For verification, use a test double to simulate three specific outcomes: a failed join, a successful join without an address, and a successful join with an address. The first two cases should return the menu to a recoverable state while indicating the stage where the flow stopped. Only the final case should proceed to request travel. If travel is successfully requested but the world still fails to load, keep that failure isolated as a separate diagnostic path.



## Where to Follow Along

To trace these interactions in context, refer to the plugin chapter: lesson 11 covers the client joining flow (with English captions through 21:20), and lesson 22 walks through the menu path from result filtering to joining (through 35:00).
