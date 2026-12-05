---
title: "Multiplayer Sessions | Online session plugin"
subtitle: "Wrap hosting, discovery, and joining in a UE subsystem, then trace the asynchronous handoff from menu to map."
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Stephen Ulibarri"]
keywords: ["EOS_Learning_MultiplayerPlugin","UE 5.3","C++","Online Subsystem","Steam","GameInstanceSubsystem","Delegate","ClientTravel","asynchronous callbacks"]
sources: [{"label":"EOS_Learning_MultiplayerPlugin","url":"https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin"},{"label":"Session creation, search, and delegate cleanup","url":"https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L24-L97"},{"label":"Menu filtering and travel","url":"https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L107-L153"},{"label":"Steam backend settings","url":"https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Config/DefaultEngine.ini#L62-L73"}]
related: ["shuyang-projects","sessions-search-button-recovery","sessions-join-connect-address","sessions-rehost-order"]
---

This UE 5.3 project combines a menu sample with a reusable Multiplayer Sessions plugin. The menu starts host and join requests, and a Game Instance Subsystem handles the online operation. The repository name contains EOS, while the public configuration uses Steam as its default Online Subsystem backend.

## What happens after Join

The subsystem registers completion delegates, starts the online request, and clears the delegates after completion before notifying the menu. The menu matches results by `MatchType` and requests a join. The completion path resolves a connection string for `ClientTravel`. A useful failure case is a successful search whose results all fail the filter. Following the callback makes it clear where the menu needs to restore the Join button.

## Résumé highlights

- Wrapped create, find, join, and destroy operations in a UE 5.3 Game Instance Subsystem, with a UMG menu for hosting and joining.
- Integrated Steam Online Subsystem delegates, filtered discovery results, and routed clients to resolved session addresses. The implementation provides a concrete case for explaining asynchronous failure recovery.
