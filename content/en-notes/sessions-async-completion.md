---
title: "Does CreateSession returning true mean the room is ready?"
subtitle: "A create request has an immediate submission result and a later completion result. The menu needs a way out of every waiting state."
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "UE Online Sessions CreateSession delegate handle asynchronous completion menu recovery"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Binding the completion delegate and submitting the request", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L39-L60"}, {"label": "Unbinding and broadcasting completion", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L139-L148"}, {"label": "How the menu handles the create result", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L75-L97"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

The player presses Host and the button disables. A boolean comes back as soon as the request is submitted. Showing “Room created” at that point would put the menu ahead of the platform.

This follows the Blaster menu’s path for creating an online session. A button click goes to the menu, then a subsystem submits a registration request to the online session interface. Once the lobby exists, the menu has a reason to send the host there. Treat registration and travel as adjacent steps when choosing how to show progress and when to make Host available again.

## One request, two results

The plugin registers a completion delegate and keeps its handle before calling the session interface. An immediate failure clears that binding and broadcasts failure. An accepted request waits for `OnCreateSessionComplete`; the callback clears the handle and broadcasts the actual result. The menu calls `ServerTravel` on success and restores Host on failure. [Binding the completion delegate and submitting the request](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L39-L60) · [Unbinding and broadcasting completion](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L139-L148) · [How the menu handles the create result](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L75-L97)

```text
Press Host and submit the request
  Submission fails   -> restore Host
  Submission succeeds -> wait for completion
      Completion fails    -> restore Host
      Completion succeeds -> travel to the lobby
```

If the service interface rejects a submission immediately, the UI cannot count on a later completion event. If it does accept the request, the menu still needs a route for its eventual result and should avoid creating a second operation from a repeated click. Follow the delegate handle, delivery of the result, and the number of travel calls for one click to see whether each terminal path reaches the UI.

## Which early exit can strand the UI?

Test immediate failure, asynchronous failure and success separately. All three should end this attempt's wait. The failures should permit another click; success should trigger travel once. There is also a precondition to inspect: if the session interface is invalid on entry, this version of `CreateSession` returns early. A production menu needs to know who reports that failure, or the player can be left with a permanently disabled Host button.

## Where to follow along

In the sessions plugin chapter, lesson 8 covers the create request near 25:40 (captions through 34:44), lesson 14 covers completion near 06:14 (through 15:52), and lesson 18 covers immediate failure and delegate cleanup near 12:23 (through 25:05).
