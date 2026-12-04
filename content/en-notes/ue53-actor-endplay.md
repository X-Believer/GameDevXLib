---
title: "Does an Actor receive Destroyed when you stop Play in Editor?"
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

Consider an Actor that binds a delegate during a Play In Editor session. Its cleanup needs to undo the connections created during play. Explicitly destroying it in the level and pressing Stop both remove it from the current world. The experiment changes only how the Actor leaves and records which cleanup hooks actually run.

**In this UE 5.3.2 test, stopping PIE normally called `EndPlay(EndPlayInEditor)` and broadcast `OnEndPlay` on the actor still in the level.** Its native `Destroyed()` override and its `OnDestroyed` listener did not run. Both ran for the other instance after an explicit call to `Destroy()` during the same session, and its end reason was `Destroyed`. [Epic's Lifecycle Description](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3) · [Scope of Native Destroyed Calls](https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/GameFramework/AActor/Destroyed?application_version=5.3)

For event order, start by naming the probe. A log at the first line of the native C++ override marks entry into `Destroyed()`. Blueprint Event Destroyed is dispatched later from inside that call. The two logs measure different points in the same path.

## Two identical Actors, only differ in the way they exit

The experiment ran in one PIE world on the default map of a blank project using the Windows Launcher build of UE **5.3.2, CL 29314046**. Once play begins, spawn two instances of one native Actor class. Both bind their own dynamic delegates in `BeginPlay` and log on either side of the `Super` calls in `BeginPlay`, `EndPlay` and `Destroyed`.

+Call `Destroy()` on `LifeExplicit` first. Then stop PIE normally from the editor, with `LifeStop` still in the level.

The standalone editor was run twice, and both automated tests passed. The callback logs from both runs were in the same order. The common prefixes have been omitted in the table below. Each instance was first recorded with `BeginPlay.enter` and `BeginPlay.return`.

| Subsequent observations | Calling Destroy() on LifeExplicit | LifeStop when PIE is stopped |
| ---: | --- | --- |
| 1 | Enter the native environment `Destroyed()` | enter `EndPlay(EndPlayInEditor)` |
| 2 | enter `EndPlay(Destroyed)` | `OnEndPlay(EndPlayInEditor)` Broadcast to listeners |
| 3 | `OnEndPlay(Destroyed)` Broadcast to listeners | from `EndPlay` return |
| 4 | from `EndPlay` return | The recording for this instance in this round ends here. |
| 5 | `OnDestroyed` Broadcast to listeners | — |
| 6 | natively `Destroyed()` return, then `Destroy()` Call Back | — |

The reason for `EndPlay` is more useful than a "destroyed" boolean value. For example, when exiting the current session, it's necessary to unbind the interaction panel. Similarly, when actively removing a device, it's important to update the task progress. Both scenarios require unbinding, and the task count should only be affected if the removal rules are actually met. Even if the `Destroyed` reason is received, it's not enough to determine whether the device was removed by the player, by a script, or due to its natural lifespan expiration. [List of Reasons for the End of UE 5.3](https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/Engine/EEndPlayReason__Type?application_version=5.3) · [Ending Circumstances of the Actor's Lifecycle](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3)

## Why is the order of entry in C++ different from that in Blueprints?

Here are the key lines in the probe: `Trace` simply records the instance name and tags. By placing the logs on different sides, it's like setting the stopwatch at different locations.

```cpp
void ALifeProbeActor::Destroyed()
{
    Trace(TEXT("Destroyed.enter"));   // The derived class has just entered the native function.
    Super::Destroyed();               // On the explicit destruction path, EndPlay runs during this call.
    Trace(TEXT("Destroyed.return"));  // By this point the OnDestroyed listeners have also run.
}
```

The matching 5.3.2 source explains those logs. On explicit destruction, `UWorld::DestroyActor` in `LevelActor.cpp` calls the actor’s native `Destroyed()`. In `Actor.cpp`, the base method uses `RouteEndPlay` first, then dispatches Blueprint `ReceiveDestroyed` and broadcasts `OnDestroyed`. Within `EndPlay`, it dispatches `ReceiveEndPlay` before broadcasting `OnEndPlay`. Stopping PIE normally follows the editor’s world cleanup path in `PlayLevel.cpp` and routes end play with `EndPlayInEditor`. [Epic's Blueprint Event End Play](https://dev.epicgames.com/documentation/en-us/unreal-engine/events-in-unreal-engine?application_version=5.3#eventendplay) · [Blueprint Event Destroyed](https://dev.epicgames.com/documentation/en-us/unreal-engine/events-in-unreal-engine?application_version=5.3#eventdestroyed)

The table reports measured native overrides and delegate calls. `Destroyed.enter` precedes entry into `EndPlay`, while Blueprint Event Destroyed is dispatched after Event End Play. The Blueprint order follows from the same engine source; the probe had no Blueprint subclass. Garbage collection is a later phase, so use a separate measurement for when the object’s memory is reclaimed. [Epic's Lifecycle and Garbage Collection Explanation](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3)

## Running the Same C++ Experiment

Download and unzip the minimal project. Compile the editor target with UE 5.3.2 and open `LifeProbe.uproject`. On the Automation page of the Session Frontend, select `GameDevX.ActorLifetime` to run it. In the Output Log, filter for `LogTemp: Display: LIFE` to see the complete sequence of two instances from BeginPlay to their respective end. The compressed package contains seven configuration and source code files, with a size of 3,776 bytes. [Download the experimental project (ZIP)](/labs/ue53-actor-endplay-repro.zip)

## Verify in the own blueprint

1. Create a new Actor blueprint. After the Event BeginPlay, Event EndPlay, and Event Destroyed events, add a Print String statement each. Turn on **Print to Log**. Also, print the `End Play Reason` in the EndPlay event. Include the instance names for all three entries.
2. Place two instances of this type on a blank map. Configure one of them with a specific input or level event, and only call the Destroy Actor method after PIE execution. Once a log message appears, click **Stop** in the editor to observe the other instance.
3. In the Output Log, categorize the logs by instance name. The group with explicit removals will include BeginPlay, End Play (Destroyed), and Destroyed. The group left for Stop will include BeginPlay, End Play (EndPlayInEditor). If there are differences in the logs, record the engine version, running mode, whether the Actor has started the game, and whether the observation point is a native override, delegation, or blueprint event.

During an interview, you can answer like this: "I am prepared to release subscriptions when the Actor leaves the world, and I will handle this in `EndPlay`. It is necessary to distinguish between exit methods in Reason. Specific gameplay outcomes such as being destroyed or completing interactions are recorded at the successful business actions. To discuss the order, it is necessary to first clarify whether I observed the native `Destroyed()` entry, blueprint events, or delegate methods."
