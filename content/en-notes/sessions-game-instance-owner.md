---
title: "When the Character Hasn't Spawned Yet, Who Should the Main Menu Ask to Create a Session?"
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

If an online menu requires a character reference before it can make session calls, the project quickly runs into an awkward lifecycle mismatch. A main menu map may not spawn a playable pawn at all, and even when a character does exist, it will often be destroyed during map travel. In the course's early exercise, session calls are placed inside a character first to get the flow working, and the later plugin extracts that responsibility onto an object with the right lifetime. [Character-based host entry in the standalone exercise](https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Source/MenuSystem/MenuSystemCharacter.cpp#L91-L117)

<span id="which-object-will-outlive-the-request" aria-hidden="true"></span>

## Finding an Object That Outlives the Request

The answer is to decouple session management into a dedicated service inheriting from UGameInstanceSubsystem.

Under this architecture, the boundary between UI presentation and network service execution becomes clean and predictable. From the main menu, the menu widget simply queries its owning GameInstance via GetSubsystem to retrieve the UMultiplayerSessionsSubsystem instance, invokes functions to create, find, join, or destroy sessions, and binds to their respective completion delegates. The menu layer remains strictly responsible for UI state flow—such as displaying loading states, handling error messages, and initiating map travel—while the subsystem manages the underlying OnlineSubsystem interfaces and asynchronous request states. [Plugin subsystem interface and completion notifications](https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Public/MultiplayerSessionsSubsystem.h#L22-L47) · [The Blaster menu obtains the subsystem](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L34-L47)

It is worth noting that this persistence strictly governs the local service object in client memory; the actual online session hosted on the platform backend (such as Steam) is an independent entity whose lifespan is dictated by platform-side operations and network states.

<span id="test-two-instances-as-well-as-two-maps" aria-hidden="true"></span>

<span id="where-to-follow-along" aria-hidden="true"></span>

## Verifying Boundaries Across Two Instances and a Pawnless Map

Confirming that the extraction truly removed the character dependency requires checking both multi-client isolation and a pawn-free entry map:

* **Log full instance identifiers**: Record the initiating game instance, subsystem, and window identifier across two independent clients. A generic "subsystem found" log would easily conceal a wrong PIE world context between windows.
* **Check reuse within a client and separation across clients**: Opening a new menu inside one client should retrieve that client's existing subsystem, whereas the second client must maintain its own separate instance.
* **Host from a menu map with no pawn**: Once the instance boundaries hold, triggering a host request from a menu map that contains no pawn directly validates that the plugin no longer relies on a character.

Where to Follow Along in the Course

Within the plugin chapter, lesson 7 covers acquiring the platform interface near `03:58` (with captions running through `12:55`). Lesson 13 then walks through setting up the game-instance subsystem near `03:39` (through `12:53`), and lesson 16 finishes wiring up the menu bindings (through `17:36`).
