---
title: "The Achievement Prompt Got the Message—Why Did Character Movement Suddenly Stutter?"
subtitle: "Follow a synchronous notification to see where callbacks spend time and what work can safely wait."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Observer Synchronous Broadcasting Achievements Timing Frame Consumption"
status: "公开书稿选节与实例推演"
sources: [{"label": "Original Author's Manuscript · Is it too fast?", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/observer.markdown#L278-L300"}]
---

Imagine a player holding down the forward key as their character steps into an achievement trigger zone. Suppose the movement logic has to wait for the achievement listener to finish loading an icon and writing a save file before it can proceed. In that case, an action meant simply to pop up a notification ends up stalling the very frame that moved the character across the boundary. By tracing the notification back to its caller and timing each callback, you can pinpoint which step is hogging the frame.

<span id="subscribers-can-be-far-away-yet-the-same-call-chain-is-still-executed" aria-hidden="true"></span>

## Subscribers Live Elsewhere, Yet Execute on the Same Call Chain

The reference chapter starts by examining game events from the perspective of an achievement system, pointing out that the traditional observer pattern invokes subscribers synchronously. Because of this, the event publisher cannot move forward with its own execution until every single callback finishes and returns.

Consider a scenario where a character reaches a landmark: the achievement listener first logs the unlock, then reads the icon and writes the save file. If those last two steps also run synchronously inside the callback, players will feel a noticeable stutter in movement right as the character crosses the landmark boundary. [Corresponding Sections of the Manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/observer.markdown#L278-L300)

<span id="it-is-necessary-to-determine-now-and-we-can-present-later" aria-hidden="true"></span>

## Separate What Must Be Decided Now from What Can Be Shown Later

In our site's example, the conditions for unlocking an achievement may only hold true during that specific frame. When evaluating the trigger, the system should immediately record concrete facts—such as the landmark ID, the character ID, and the exact timestamp of completion. If you postpone the entire evaluation and store nothing more than a character pointer, the character might have already moved away by the next frame.

Conversely, UI elements like prompt icons and sound effects can usually be presented later using the results that were already locked in. Splitting the workflow into two distinct stages—immediate rule evaluation and deferred presentation—gives developers a way to preserve rule semantics while cutting down wait times on the main thread.

<span id="set-two-time-points-for-the-call-boundary" aria-hidden="true"></span>

## Place Two Timestamps at the Call Boundary to Isolate the Delay

To diagnose where the frame time goes, record timestamps right before and right after the event is dispatched, then measure the execution interval of each individual subscriber. You can compare performance across three scenarios:

* **No interface**: Dispatching the event and running the logic without UI presentation overhead.
* **Single achievement**: Triggering a standard, single unlock flow.
* **Consecutive completions**: Triggering multiple achievement prompts back-to-back.

If the overall window around the event dispatch is slow while the rule judgment itself takes only a fraction of that time, your per-subscriber timings will point straight to the culprit. Furthermore, if you plan to defer the UI presentation, make sure to add a test case where the character has already left the scene—confirming that delayed notifications no longer rely on short-lived objects.
