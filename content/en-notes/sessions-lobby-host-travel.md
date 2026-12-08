---
title: "Why Does the Host Still Need to Open a Listen Lobby After Creating a Room?"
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

In multiplayer development, it is common to see a room entry show up in a search list while joining players either fail to connect or end up isolated in their own local instance. This gap happens because publishing a discoverable session record and running a server world capable of accepting connections are two separate milestones. The course intentionally divides creating a session from opening the lobby, making the boundary between these two steps easy to observe.

<span id="who-chooses-the-world" aria-hidden="true"></span>

## Who Chooses the Lobby Path, and How Do Clients Connect?

On the host side, the target lobby map is configured ahead of time rather than guessed at runtime. `MenuSetup` takes a lobby asset path, appends `?listen` to turn it into a listen-server travel URL, and stores that string inside the menu. [Saving the lobby travel path](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L11-L18) Only after the session creation callback reports success does the host retrieve its current world and invoke `ServerTravel` to load the lobby. [Server travel after session creation](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L75-L96)

Joining clients follow a separate resolution path. Instead of opening a local map path directly, a client resolves the host's connection address through the online session interface. [Client travel using the resolved address](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L123-L139) If two clients simply opened independent local maps with the same name, the scenery on both screens would look identical, yet that visual match would not mean they were sharing the same multiplayer match.

<span id="verify-the-session-and-world-separately" aria-hidden="true"></span>

## Verifying Each Milestone and Narrowing Down Failures

To verify that both session creation and world travel have succeeded, run a two-client test and observe each stage separately:

1. **Log both host timestamps**: Record the moment the host receives the session creation success callback, then record when it actually arrives in the lobby map.
2. **Confirm state on both ends**: Have a second player join, verify that the lobby server's player list grows, and confirm on the joining client that both its new world and local controller are ready.

Separating these two checkpoints also helps prioritize debugging. If the host receives creation success but never changes maps, inspect the lobby asset path and the `ServerTravel` call first. If the listen lobby is already running but the new player never appears on the server's player list, shift focus to the client's join and connection flow.

<span id="where-to-follow-along" aria-hidden="true"></span>

## Where to Follow Along in the Course

To review these mechanisms in context, check the plugin chapter: lesson 25 covers `PathToLobby` and server travel starting near 03:20 (with captions running through 07:02), and lesson 23 covers tracking arriving players through 19:31.
