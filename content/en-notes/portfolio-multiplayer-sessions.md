---
title: "Multiplayer Sessions | Multiplayer Session Plugin"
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

In this UE 5.3 multiplayer sample, players initiate both host and join requests from a unified menu, while the underlying session logic is decoupled into a reusable Multiplayer Sessions plugin. Built around a Game Instance Subsystem, the plugin isolates online interface calls from the UMG menu layer. Although the repository name retains the EOS label, the public configuration sets Steam as its default Online Subsystem backend.

<span id="what-happens-after-join" aria-hidden="true"></span>

## Tracing the Join Flow and Failure States

Clicking the Join button triggers a multi-step asynchronous pipeline. The subsystem first registers completion delegates with the online interface and dispatches the online request; once the operation finishes, it clears those delegates before notifying the menu. Upon receiving the discovery callback, the menu filters the returned results by matching `MatchType` and initiates a join request. The join completion path then resolves the session's connection string and executes `ClientTravel` to transition the client.

Following this callback chain makes it straightforward to reason about asynchronous state machines. One specific edge case worth inspecting occurs when the online service returns a valid list of search results, yet none of the sessions pass the `MatchType` filter. Tracing that branch highlights the exact point where the menu must restore the Join button's interactive state when no matching session is found.



## Résumé Highlights

When summarizing this implementation on a technical résumé, you can frame the engineering work around these core deliverables:

- Wrapped create, find, join, and destroy session operations inside a UE 5.3 Game Instance Subsystem, pairing it with a decoupled UMG menu for hosting and joining.
- Integrated Steam Online Subsystem delegates, filtered discovery results, and routed clients to resolved session addresses, providing a concrete implementation for handling asynchronous failure recovery.
