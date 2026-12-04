---
title: "Respawn is set to five seconds. Why do the server and HUD disagree?"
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

After a kill, the player spectates while the HUD counts five seconds to respawn. One client may still be showing its last second when the server restores the character. Draw two timelines. The server starts deciding when to respawn after confirming the death, and the display reacts once it receives data. Put frame marks on both lines because a timer callback also depends on game-thread scheduling. The example traces those stages through GASDocumentation on UE 5.3.

## Walk once in five seconds

In `AGASDocumentationGameMode::HeroDied`, the controller is first used to take over the observer Pawn, and then this controller is bound as a parameter to `RespawnHero`, with a `RespawnDelay` to schedule a callback. The code sends a countdown duration to the PlayerController owned by the player separately. The GameMode runs on the server, while the player interface processes the RPC on the client. The time taken for network transmission means that these two 'five seconds' may start at different moments. The comments in the project header file already point out this discrepancy. [Scheduling by HeroDied](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L24-L43) · [Client RPC](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Player/GDPlayerController.h#L31-L35)

The following two lines are extracted from the game development technology article. Lines are separated and Chinese comments are provided for readability. The `FTimerHandle` here is a local variable, and the timer is still managed by the Timer Manager after the function returns. The limitation of using a local handle is that logic outside this function may have difficulty canceling the request through this handle.

```cpp
// Pass the Controller that will respawn into the delayed callback.
RespawnDelegate = FTimerDelegate::CreateUObject(
    this, &AGASDocumentationGameMode::RespawnHero, Controller);
// The final false makes the timer run once. The callback still runs on the game thread.
GetWorldTimerManager().SetTimer(
    RespawnTimerHandle, RespawnDelegate, RespawnDelay, false);
```

## What level of time precision can be achieved by setting it to five milliseconds?

Looman pointed out that the world's Timer Manager updates between the PostPhysics and PostUpdateWork phases of the game thread. Assuming the game runs at 60 frames per second, with each frame lasting approximately 16.7 milliseconds, a timer with a cycle interval of 5 milliseconds may be called multiple times during an update. Logging these events reveals that they share the same frame number, and the screen does not refresh between these callbacks. If a dependent component has already read the position in an earlier Tick Group during that frame, the value updated by the timer will only be updated again when it is read next time. [Looman's discussion on Tick timing, high-frequency timers, and frame duration](https://tomlooman.com/unreal-engine-cpp-timers/)

The source text lists `bMaxOncePerFrame` starting from UE 5.4, which can limit the cyclic timer to be called at most once per frame. This example project declares UE 5.3, so the version should be distinguished during application development. Limiting the number of callbacks also changes the gameplay semantics. Skipping three identical text refreshes usually doesn't matter, but skipping three steps that are settled according to rules may result in less resources being used. If the server must compensate for the missing steps, the cumulative time, step length, and allowed compensation limit should be clearly defined. If a large number of objects are updated in one frame, causing spikes, moving the work to the Timer will still result in spikes. The work that can be delayed can be distributed over frames, and the slowest frame should be tested again. [Version Description of the Tutorial](https://tomlooman.com/unreal-engine-cpp-timers/) · [Sample Engine Version](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/GASDocumentation.uproject#L3)

## Let the rebuilt interface continue with a countdown.

If a player waits for three seconds before opening the HUD, it is necessary for them to be able to query their current waiting status and remaining time. The server can store a deadline, and the triggering gameplay and refreshing text can be handled on both ends of the connection.

1. When the server begins to wait, it writes the status "Waiting" and a deadline in the player's state that can be copied to the owner, and schedules the original one-time timer. The server then handles the respawn process and cancels the waiting status. This allows the HUD to still display the current status during the respawn countdown.
2. The client will refresh immediately upon receiving this state, and during the waiting period, it will resample at the displayed precision. Below is an example showing integer seconds. It has been confirmed that the GameState is available before calling the function. The same refresh function is used for creating the HUD and copying notifications.

```cpp
// The deadline and the current time both use the server's world-time clock.
const double Now = GameState->GetServerWorldTimeSeconds();
const double Remaining = FMath::Max(0.0, RespawnEndsAt - Now);
// Even after a slow frame, display the actual time remaining instead of subtracting once per callback.
const int32 DisplaySeconds = FMath::CeilToInt(Remaining);
```

3. Handle the display of zero seconds and gameplay respawn separately. When the server has not yet confirmed completion, the interface can display "Waiting to Enter". When pausing, experiencing time dilation, or traveling across maps, it is necessary to decide whether to use simulated time or real time for the rules. In the example above, world simulated time is used to align the server and client within the same world. [Epic's Game State Clock Explanation](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-mode-and-game-state-in-unreal-engine)
4. If support for canceling during the waiting period, offline or reassigning roles is available, save the handle for each player. Clean up at the corresponding exit path, and verify the target controller and whether the waiting period is still valid again after the callback. The binding object is GameMode, and the Controller passed as a parameter has its own lifecycle. The timer for interface display refresh should also be cleaned up when the state ends or the interface is released.

For a diagnostic run, log the server scheduling time, the client receipt time and the actual callback frame in separate columns. If simulated latency mainly increases the gap between scheduling and receipt, inspect transport and the clock used by the display. If several short-period callbacks share the same frame, inspect timer dispatch. Each result points to a different stage before you change a timer setting.

## How to reproduce and locate errors

Create a separate server and a client, and record four moments: the server setting a deadline, the client receiving status updates, the client's digital value reaching zero, and the server initiating a respawn. The client should synchronize the server's world time while retaining its own frame number to distinguish multiple callbacks. Test scenarios with normal network conditions, increased latency, and HUD closure followed by reopening. If the HUD always starts from five, check if only one-time messages are consumed. If the digital value is correct and the respawn is still delayed by one frame, investigate the server's deadline and the actual execution phase. Develop and build the application for use. `listtimers` Check the current timer, and then use seconds as the unit. `TimerManager.DumpTimerLogsThreshold` Filtering time-consuming callback. This is a set of reproduction experiments, and the specific error needs to be obtained from the records of both ends of the operation. [Looman's debugging methods](https://tomlooman.com/unreal-engine-cpp-timers/)
