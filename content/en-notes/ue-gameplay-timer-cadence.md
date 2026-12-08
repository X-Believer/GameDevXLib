---
title: "Respawning in Five Seconds: Why Do the Server and HUD Drift Half a Beat Apart?"
subtitle: "Use GameMode's one-time timer to clarify the responsibilities of delegation, in-loop scheduling, network latency, and countdown."
kind: "教程精读"
group: "Tom Looman"
categories: ["engine", "authors", "source"]
sourceAuthors: ["Tom Looman", "Epic Games", "Dan Kestranek"]
keywords: "FTimerManager: SetTimer; FTimerDelegate; bMaxOncePerFrame; TickGroup; GameThread; Frame Time; Timer; Server Clock; Countdown; Respawn"
status: "全文与源码对照"
related: ["ue-umg-event-invalidation", "looman-framework-lifetime"]
sources: [{"label": "Tom Looman · Using C++ Timers in Unreal Engine", "url": "https://tomlooman.com/unreal-engine-cpp-timers/"}, {"label": "Epic · Game Mode and Game State, including synchronized server clock", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/game-mode-and-game-state-in-unreal-engine"}, {"label": "GASDocumentation · HeroDied", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L24-L43"}, {"label": "GASDocumentation · Countdown RPC Declaration", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Player/GDPlayerController.h#L31-L35"}]
---

After a kill, the player enters spectator mode while the HUD begins a five-second countdown to respawn. In live matches, however, one client may still be ticking through its final second when the server has already restored the character to the battlefield. When diagnosing this kind of timing drift, start by drawing two separate timelines. The server calculates the respawn moment from the instant it confirms the death, whereas the client can only start its display once state data crosses the network. You also need frame marks on both timelines, because even after a timer expires, its callback still waits for game-thread scheduling. Using GASDocumentation on Unreal Engine 5.3, we can trace how these two stages interact.

<span id="walk-once-in-five-seconds" aria-hidden="true"></span>

## Tracing the Five-Second Countdown Across Both Ends

In `AGASDocumentationGameMode::HeroDied`, the server first hands the spectating Pawn over to the player's controller, then binds that controller as a parameter to `RespawnHero` and schedules a delayed callback using `RespawnDelay`. Separately, the code sends a countdown duration to the PlayerController owned by that player. Because the GameMode runs exclusively on the server while the UI reacts after the client processes an RPC, network transit time means these two "five-second" intervals can start at different moments. Comments in the project's header file already flag this discrepancy. [Scheduling by HeroDied](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L24-L43) · [Client RPC](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Player/GDPlayerController.h#L31-L35)

The excerpt below shows the scheduling calls, split across lines with comments for readability. Notice that `FTimerHandle` here is a local variable. Although the Timer Manager continues managing the timer after the function returns, using a local handle makes it difficult for logic outside this function to cancel the request mid-wait.

```cpp
// Pass the Controller that will respawn into the delayed callback.
RespawnDelegate = FTimerDelegate::CreateUObject(
    this, &AGASDocumentationGameMode::RespawnHero, Controller);
// The final false makes the timer run once. The callback still runs on the game thread.
GetWorldTimerManager().SetTimer(
    RespawnTimerHandle, RespawnDelegate, RespawnDelay, false);
```

<span id="what-level-of-time-precision-can-be-achieved-by-setting-it-to-five-milliseconds" aria-hidden="true"></span>

## Setting a Five-Millisecond Interval: How Much Precision Do You Actually Get?

Shortening a timer's interval does not bypass the engine's frame-rate boundaries. As Looman points out, the world's Timer Manager updates between the `PostPhysics` and `PostUpdateWork` phases of the game thread. Assuming a steady 60 FPS—roughly 16.7 milliseconds per frame—a looping timer set to 5 milliseconds can fire multiple times within a single update. Inspecting the logs reveals that these callbacks share the exact same frame number, and the screen never refreshes between them. Furthermore, if a dependent system already read a transform in an earlier Tick Group during that frame, any value updated later by the timer will not be picked up until the next read. [Looman's discussion on Tick timing, high-frequency timers, and frame duration](https://tomlooman.com/unreal-engine-cpp-timers/)

The reference material notes that UE 5.4 introduces `bMaxOncePerFrame` to cap looping timers at one execution per frame; because our example project targets UE 5.3, developers must account for engine version differences when applying this setting. [Version Description of the Tutorial](https://tomlooman.com/unreal-engine-cpp-timers/) · [Sample Engine Version](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/GASDocumentation.uproject#L3) More importantly, capping callbacks changes gameplay semantics. Skipping three redundant UI text refreshes rarely matters, but skipping three rule-driven simulation steps can leave resources uncounted. If the server must make up missed steps, the logic should explicitly track accumulated time, step length, and a maximum catch-up cap. Likewise, if updating a large batch of objects in a single frame causes a performance spike, merely moving that work into a timer will still leave a spike when it fires—deferrable work should be amortized across frames and re-profiled against the slowest frame.

<span id="let-the-rebuilt-interface-continue-with-a-countdown" aria-hidden="true"></span>

## Aligning the HUD and Respawn Around a Server Deadline

Suppose a player opens the HUD three seconds into the death wait; the interface needs a way to query the active waiting state and remaining time immediately. To keep late-opening UIs accurate and prevent start-time drift, the server should store a canonical deadline, separating gameplay execution from UI text updates.

* **Server-side state and gameplay trigger:** When the wait begins, the server writes a "Waiting" state and a server world-time deadline into player state replicated to the owner, while scheduling its usual one-time timer. The server remains responsible for executing the respawn and clearing the waiting state, allowing a HUD created mid-countdown to read the current progress right away.
* **Client-side resampling:** Upon receiving the replicated state, the client refreshes immediately and resamples the remaining duration at its own display precision while waiting. The snippet below demonstrates calculating whole seconds (assuming `GameState` has already been verified), using a single refresh path shared by both initial HUD creation and replication callbacks.

```cpp
// The deadline and the current time both use the server's world-time clock.
const double Now = GameState->GetServerWorldTimeSeconds();
const double Remaining = FMath::Max(0.0, RespawnEndsAt - Now);
// Even after a slow frame, display the actual time remaining instead of subtracting once per callback.
const int32 DisplaySeconds = FMath::CeilToInt(Remaining);
```

Decoupling visual countdowns from gameplay triggers also requires clean state transitions and lifecycle management:

* **Separate zero seconds from actual respawn:** Treat hitting zero on the HUD and completing the gameplay respawn as distinct states. If the display reaches zero before the server confirms the respawn, the UI can show "Waiting to Enter." Teams must also decide whether rules follow simulated time or real time during pauses, time dilation, or map travel; the snippet above relies on world simulated time to keep the server and client aligned within the same world. [Epic's Game State Clock Explanation](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-mode-and-game-state-in-unreal-engine)
* **Track controller lifecycles and cleanup paths:** If players can cancel during the wait, disconnect, or be reassigned characters, store a dedicated timer handle per player and clear it along every exit path. When the callback fires, re-verify that both the target controller and the waiting state are still valid, since the callback is bound to the GameMode while the passed-in Controller has its own lifecycle. Client-side UI refresh timers should likewise be cleared when the waiting state ends or the widget is destroyed.

<span id="how-to-reproduce-and-locate-errors" aria-hidden="true"></span>

## How to Reproduce and Isolate the Drift

When structuring diagnostic logs, record the server's scheduling timestamp, the client's receipt timestamp, and the actual callback execution frame in three separate columns. If injecting artificial latency mainly widens the gap between the first and second columns, examine network transport and the clock driving the UI first; if multiple short-period callbacks cluster inside a single frame, inspect intra-frame timer dispatch. Separating these metrics prevents blaming every discrepancy on the timer's interval value.

To reproduce and pinpoint the offset systematically, launch a dedicated server alongside a client and capture four moments: when the server sets the deadline, when the client receives the state update, when the client's counter hits zero, and when the server initiates the respawn. Have the client log the synchronized server world time alongside its local frame number so you can tell apart multiple callbacks occurring on the same frame.

Run through three test passes in order: normal network conditions, added artificial latency, and closing then reopening the HUD mid-wait. Use the results to narrow down the cause:

* If a reopened HUD always restarts from five, check whether the client is only consuming a one-off duration message rather than reading a replicated deadline state.
* If the countdown digits are accurate but the character still respawns one frame late, inspect the server's expiration frame and the exact tick phase where the callback runs.
* In development builds, run `listtimers` to inspect active timers, and configure `TimerManager.DumpTimerLogsThreshold` (in seconds) to filter slow callbacks. [Looman's debugging methods](https://tomlooman.com/unreal-engine-cpp-timers/)

This procedure provides a repeatable framework for isolating the mismatch, while exact offset figures must be gathered from your own two-sided runtime logs.
