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

**In this UE 5.3.2 test, when the PIE is stopped normally, the still-online Actor receives `EndPlay(EndPlayInEditor)` and `OnEndPlay`. Its `Destroyed()` method overrides the `OnDestroyed` listener, but it does not run.** If the same Actor actively calls `Destroy()` on another instance within the same game session, both methods will run, and the reason for exiting is `Destroyed`. [Epic's Lifecycle Description](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3) · [Scope of Native Destroyed Calls](https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/GameFramework/AActor/Destroyed?application_version=5.3)

The easily mistaken question is another follow-up: "Which comes first, `Destroyed` or `EndPlay`?" Someone logged a message in the first line of the native C++ override, while another logged a message on the red event in the blueprint. The answers were completely opposite. The following records will indicate which layer each observation was made from.

## Two identical Actors, only differ in the way they exit

The experiment uses Launcher UE on Windows. **5.3.2, CL 29314046**Launch a single Play In Editor world on the default engine map of an independent blank project. Test by waiting for the world to start running, then generate two instances of the same native Actor class. Both of them are... `BeginPlay` Bind two dynamic delegates to oneself, and `BeginPlay`, `EndPlay`, `Destroyed` the `Super` Record the function name before and after calling. The first operation is performed on the instance. `LifeExplicit` call `Destroy()` The second operation request to the editor successfully halted this PIE. `LifeStop` Survived until this point.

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

Explanable logs corresponding to the native 5.3.2 source code. The explicit termination path is... `LevelActor.cpp` the `UWorld::DestroyActor` Native Call to Actor `Destroyed()` parent class `AActor::Destroyed` in `Actor.cpp` Zhong Xianjing `RouteEndPlay` Dispatch completed, ready for further implementation in the blueprint `ReceiveDestroyed` then broadcast `OnDestroyed`.The parent class mentioned in the previous paragraph `EndPlay` Inside, allocate first `ReceiveEndPlay` rebroadcast `OnEndPlay` Normal stop PIE with the editor `PlayLevel.cpp` Clean up the path of the world `EndPlayInEditor` Reason assignment completed. [Epic's Blueprint Event End Play](https://dev.epicgames.com/documentation/en-us/unreal-engine/events-in-unreal-engine?application_version=5.3#eventendplay) · [Blueprint Event Destroyed](https://dev.epicgames.com/documentation/en-us/unreal-engine/events-in-unreal-engine?application_version=5.3#eventdestroyed)

Therefore, the native override was observed to occur before `Destroyed.enter`, while the Event Destroyed in the blueprint was dispatched after Event End Play. The table shows **the actual native overrides and delegate logs measured**. The relative position of the two events in the blueprint was confirmed by comparing the engine source code of the same version. The experimental Actor did not have any blueprint subclasses. Epic also listed garbage collection of UObject as a subsequent step; therefore, this table cannot be used to determine the exact moment an object is released. [Epic's Lifecycle and Garbage Collection Explanation](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3)

## Running the Same C++ Experiment

Download and unzip the minimal project. Compile the editor target with UE 5.3.2 and open `LifeProbe.uproject`. On the Automation page of the Session Frontend, select `GameDevX.ActorLifetime` to run it. In the Output Log, filter for `LogTemp: Display: LIFE` to see the complete sequence of two instances from BeginPlay to their respective end. The compressed package contains seven configuration and source code files, with a size of 3,776 bytes. [Download the experimental project (ZIP)](/labs/ue53-actor-endplay-repro.zip)

## Verify in the own blueprint

1. Create a new Actor blueprint. After the Event BeginPlay, Event EndPlay, and Event Destroyed events, add a Print String statement each. Turn on **Print to Log**. Also, print the `End Play Reason` in the EndPlay event. Include the instance names for all three entries.
2. Place two instances of this type on a blank map. Configure one of them with a specific input or level event, and only call the Destroy Actor method after PIE execution. Once a log message appears, click **Stop** in the editor to observe the other instance.
3. In the Output Log, categorize the logs by instance name. The group with explicit removals will include BeginPlay, End Play (Destroyed), and Destroyed. The group left for Stop will include BeginPlay, End Play (EndPlayInEditor). If there are differences in the logs, record the engine version, running mode, whether the Actor has started the game, and whether the observation point is a native override, delegation, or blueprint event.

During an interview, you can answer like this: "I am prepared to release subscriptions when the Actor leaves the world, and I will handle this in `EndPlay`. It is necessary to distinguish between exit methods in Reason. Specific gameplay outcomes such as being destroyed or completing interactions are recorded at the successful business actions. To discuss the order, it is necessary to first clarify whether I observed the native `Destroyed()` entry, blueprint events, or delegate methods."
