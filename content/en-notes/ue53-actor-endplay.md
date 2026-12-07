---
title: "Does an Actor Still Receive Destroyed When You Press Stop in PIE?"
subtitle: "UE 5.3.2 Dual Scene Test. Reintroduce the native Destroyed(), Blueprint Event Destroyed, and OnDestroyed delegate back to their respective calling locations."
kind: "源码走读"
group: "UE 对象生命周期"
categories: ["engine", "source"]
keywords: ["Unreal Engine 5.3.2", "Actor Lifecycle", "BeginPlay", "EndPlay", "Destroyed", "OnEndPlay", "OnDestroyed", "ReceiveDestroyed", "RouteEndPlay", "EndPlayInEditor", "PIE", "EEndPlayReason", "Garbage Collection", "Gameplay Framework"]
sourceAuthors: ["Epic Games"]
status: "双场景 PIE 实测"
sources: [{"label": "Epic · UE 5.3 Actor Lifecycle", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3"}, {"label": "Epic · AActor::Destroyed · UE 5.3", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/GameFramework/AActor/Destroyed?application_version=5.3"}, {"label": "Epic · EEndPlayReason::Type · UE 5.3", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/Engine/EEndPlayReason__Type?application_version=5.3"}, {"label": "Epic · Blueprint Events · UE 5.3", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/events-in-unreal-engine?application_version=5.3"}]
related: ["looman-framework-lifetime", "ue-gameplay-timer-cadence", "gas-7"]
---

When testing an Actor that binds dynamic delegates in the Unreal Editor, your cleanup code has to tear down the connections created during play once the session ends. Explicitly destroying an Actor in the level and pressing Stop in PIE both remove it from the current world, yet they take different cleanup paths.

In this UE 5.3.2 test, stopping PIE normally invoked `EndPlay(EndPlayInEditor)` and broadcast `OnEndPlay` on the Actor still remaining in the level, while neither its native `Destroyed()` override nor its `OnDestroyed` listener ran. During the same session, explicitly calling `Destroy()` on another instance triggered both hooks and passed `Destroyed` as the end reason. [Epic's Lifecycle Description](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3) [Scope of Native Destroyed Calls](https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/GameFramework/AActor/Destroyed?application_version=5.3)

When discussing callback order, start by identifying where the probe sits. A log on the first line of a native C++ override marks the entry into `Destroyed()`, whereas Blueprint Event Destroyed is dispatched later from inside that function call. Different observers referring to "Destroyed" are often measuring different lines along the execution path.

<span id="two-identical-actors-only-differ-in-the-way-they-exit" aria-hidden="true"></span>
## A Controlled Test With Two Identical Actors

The experiment ran inside a single PIE world on the default map of a blank project using the Windows Launcher build of UE 5.3.2 (CL 29314046). Once play started, two instances of the same native Actor class were spawned. Both bound two dynamic delegates in `BeginPlay` and logged messages immediately before and after the `Super` calls in `BeginPlay`, `EndPlay`, and `Destroyed`.

The procedure varied only how each instance exited: `Destroy()` was called explicitly on `LifeExplicit` during play, and the editor then stopped PIE normally while `LifeStop` was still alive in the level.

Running the standalone editor twice passed both automated tests and produced the exact same callback order. Every instance recorded `BeginPlay.enter` and `BeginPlay.return` first; the table below omits those shared prefixes and lists the subsequent lifecycle events observed.

| Subsequent observations | Calling Destroy() on LifeExplicit | LifeStop when PIE is stopped |
| ---: | --- | --- |
| 1 | Enter the native environment `Destroyed()` | enter `EndPlay(EndPlayInEditor)` |
| 2 | enter `EndPlay(Destroyed)` | `OnEndPlay(EndPlayInEditor)` Broadcast to listeners |
| 3 | `OnEndPlay(Destroyed)` Broadcast to listeners | from `EndPlay` return |
| 4 | from `EndPlay` return | The recording for this instance in this round ends here. |
| 5 | `OnDestroyed` Broadcast to listeners | — |
| 6 | natively `Destroyed()` return, then `Destroy()` Call Back | — |

Routing cleanup through `EndPlay` and inspecting the exit reason is generally more informative than relying on a single "destroyed" boolean flag. For example, both ending a test session and dismantling a device during gameplay require unbinding an interaction panel, but quest progress should only update when the actual dismantling rules are met. Even when `EndPlay` receives the `Destroyed` reason, that enum value alone cannot tell you whether the device was destroyed by a player, removed by a script, or cleaned up after its lifespan expired. [List of Reasons for the End of UE 5.3](https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/Engine/EEndPlayReason__Type?application_version=5.3) [Ending Circumstances of the Actor's Lifecycle](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3)

<span id="why-is-the-order-of-entry-in-c-different-from-that-in-blueprints" aria-hidden="true"></span>
## Why C++ Entry and Blueprint Notifications Differ in Order

The key lines of the probe sit inside the `Destroyed()` override, where `Trace` simply records the instance name and tag. Placing log statements on either side of `Super` acts like starting a stopwatch at different points in the call stack.

```cpp
void ALifeProbeActor::Destroyed()
{
    Trace(TEXT("Destroyed.enter"));   // The derived class has just entered the native function.
    Super::Destroyed();               // On the explicit destruction path, EndPlay runs during this call.
    Trace(TEXT("Destroyed.return"));  // By this point the OnDestroyed listeners have also run.
}
```

Checking the matching UE 5.3.2 engine source clarifies how these logs line up. On explicit destruction, `UWorld::DestroyActor` in `LevelActor.cpp` calls the Actor's native `Destroyed()`. Inside `Actor.cpp`, the base implementation first routes end play via `RouteEndPlay`, then dispatches Blueprint `ReceiveDestroyed`, and finally broadcasts `OnDestroyed`. Within `EndPlay` itself, `ReceiveEndPlay` is dispatched before `OnEndPlay` is broadcast. By contrast, stopping PIE normally follows the editor's world cleanup path in `PlayLevel.cpp` and routes end play directly with `EndPlayInEditor`, bypassing `Destroyed()`. [Epic's Blueprint Event End Play](https://dev.epicgames.com/documentation/en-us/unreal-engine/events-in-unreal-engine?application_version=5.3#eventendplay) [Blueprint Event Destroyed](https://dev.epicgames.com/documentation/en-us/unreal-engine/events-in-unreal-engine?application_version=5.3#eventdestroyed)

The table above captures measured native overrides and delegate broadcasts, which is why `Destroyed.enter` appears before `EndPlay` begins. If you observe Blueprint events instead, Event Destroyed is dispatched after Event End Play—an order dictated by the same engine source, though the native probe class used in this test had no Blueprint subclass. Garbage collection happens in a later phase, so measuring when the object's memory is actually reclaimed requires a separate test. [Epic's Lifecycle and Garbage Collection Explanation](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3)

<span id="running-the-same-c-experiment" aria-hidden="true"></span>
## Reproducing the C++ and Blueprint Checks

To run the same C++ experiment locally, download and extract the minimal project (a 3,776-byte archive containing seven configuration and source files), compile the editor target with UE 5.3.2, and open `LifeProbe.uproject`. In the Session Frontend's Automation tab, select and run `GameDevX.ActorLifetime`, then filter the Output Log for `LogTemp: Display: LIFE` to inspect the full sequence for both instances from `BeginPlay` through exit. [Download the experimental project (ZIP)](/labs/ue53-actor-endplay-repro.zip)

<span id="verify-in-the-own-blueprint" aria-hidden="true"></span>

## Verify in your own Blueprint

You can also verify this behavior directly in your own Blueprint project:

1. Create a new Actor Blueprint and connect a Print String node (with Print to Log enabled) after Event BeginPlay, Event End Play, and Event Destroyed, printing the `End Play Reason` for End Play and including the instance name in all three logs.
2. Place two instances of this Blueprint on a blank map, wire one of them to a specific input or level event that calls Destroy Actor once PIE starts, and click Stop in the editor after that log appears to observe the remaining instance.
3. Group the Output Log entries by instance name: the explicitly destroyed instance should log BeginPlay, End Play (Destroyed), and Destroyed, whereas the instance left until Stop should log only BeginPlay and End Play (EndPlayInEditor). If your logs differ, note the engine version, play mode, whether the Actor had begun play, and whether your probe was a native override, a delegate, or a Blueprint event.

If this comes up in an interview, you can frame your answer clearly: handle subscription cleanup in `EndPlay` whenever references must be released as an Actor leaves the world, read `EndPlayReason` when the exit path matters, record specific gameplay outcomes like destruction or completed interactions at the point where the gameplay action succeeds, and always specify whether you are referring to the native `Destroyed()` entry, a Blueprint event, or a delegate broadcast when discussing callback order.
