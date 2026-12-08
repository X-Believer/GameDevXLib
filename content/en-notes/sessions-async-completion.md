---
title: "Can You Show \"Room Created\" the Moment CreateSession Returns True?"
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

A player clicks Host on the multiplayer menu, and the button immediately greys out. Before the network request has barely left the client, the underlying `CreateSession` function returns a boolean. If the UI translates a `true` return value straight into a "Room created" confirmation, the menu is jumping ahead of the platform service before any actual session has been registered.

In the Blaster menu flow for creating an online session, a button click first reaches the menu widget, which then delegates the request to a subsystem plugin that talks to the online session interface. The menu only has a valid reason to send the host into the lobby once the platform has actually confirmed the registration. When deciding how to display loading progress and when to re-enable the Host button, it helps to treat platform registration and lobby travel as two adjacent, distinct steps rather than a single synchronous action.

<span id="one-request-two-results" aria-hidden="true"></span>

## One Request, Two Distinct Outcomes

Keeping those two steps separate requires understanding how the plugin divides submission status from completion status. Before invoking the session interface, the plugin registers a completion delegate and stores its handle. If the submission call fails immediately on entry, the plugin clears that newly bound handle right away and broadcasts a failure so the UI does not wait for a callback that will never arrive.

When the submission succeeds and the platform accepts the request, the plugin waits for `OnCreateSessionComplete` to fire with the actual outcome. Once that callback arrives, the plugin clears the delegate handle and passes the final result back to the menu. The menu triggers `ServerTravel` to the lobby only when the completion result succeeds, and restores the Host button on any failure [Binding the completion delegate and submitting the request](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L39-L60) · [Unbinding and broadcasting completion](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L139-L148) ·. [How the menu handles the create result](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L75-L97)

To verify how the UI transitions across these two stages, we use the following simplified sequence to check every waiting state:

```text
Press Host and submit the request
  Submission fails   -> restore Host
  Submission succeeds -> wait for completion
      Completion fails    -> restore Host
      Completion succeeds -> travel to the lobby
```

This sequence highlights two very different exit paths. If the service interface rejects a submission on the spot, the menu cannot rely on a future completion event to reset its state. Conversely, once a request is accepted into the background pipeline, the menu needs a clear route to receive the eventual result while keeping the button disabled so a second click does not spawn a overlapping session operation. Tracing the lifecycle of the delegate handle, the delivery of the completion result, and the exact count of travel calls for a single click makes it straightforward to verify whether every terminal path reaches the UI.

<span id="which-early-exit-can-strand-the-ui" aria-hidden="true"></span>

## Guarding Early Exits and Verifying Terminal Paths

Before shipping a menu built on this pattern, test immediate submission failure, asynchronous completion failure, and final success as three separate inputs. All three outcomes must cleanly terminate the current attempt's waiting state: both failure paths should allow the player to click Host again, while the success path should trigger lobby travel strictly once.

Inspecting the current implementation also reveals a critical precondition check: if the online session interface is invalid upon entry, this version of `CreateSession` returns early. A production menu must explicitly decide which layer reports that early exit back to the interface—otherwise, the player is left staring at a permanently disabled Host button with no feedback.



## Where to follow along

To follow these mechanics directly against the source walkthrough in the sessions plugin chapter, check lesson 8 near 25:40 for the initial create request (captions through 34:44), lesson 14 near 06:14 for the completion delegate handling (through 15:52), and lesson 18 near 12:23 for immediate failure handling and delegate cleanup (through 25:05).
