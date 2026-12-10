---
title: "Deconstructing UE 5.6 Lyra Respawn Initialization: Why the New Pawn Appears Before Local Input Is Ready"
subtitle: "Trace PlayerState replication, the Pawn Extension Component and the Hero Component in UE 5.6 to see which dependency holds up local input."
kind: "教程精读"
group: "Gameplay Framework"
categories: ["engine", "source"]
sourceAuthors: ["Epic Games"]
status: "全文与源码对照"
keywords: ["Lyra", "Game Framework Component Manager", "DataAvailable", "DataInitialized", "GameplayReady", "OnRep_PlayerState", "PawnData", "Enhanced Input", "Initialization", "Respawn", "Network Replication"]
related: ["gas-1", "looman-framework-lifetime", "ue-gameplay-timer-cadence"]
sources: [{"label": "Epic · Game Framework Component Manager · Initialization and Lyra Example", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/game-framework-component-manager-in-unreal-engine"}, {"label": "Epic · Lyra Sample Game · Access Point and System Instructions for Sample Acquisition", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine"}]
---

Imagine a fast-paced multiplayer match: a player falls in combat, and seconds later, the respawn timer hits zero. On screen in a two-player session, both the local player's client and a remote teammate's viewport clearly render the newly spawned character standing at the spawn point. Yet, when the owning player mashes the movement keys, nothing happens—the character is visually present in the world, while local input lags a beat behind.

To examine the hypothetical respawn scenario outlined above—where both sides can already see the newly spawned character, yet the owning player's local input remains temporarily unresponsive—the following analysis performs a static walkthrough of the local LyraStarterGame (UE 5.6) source code. The goal is to trace which unmet dependencies within the initialization state machine can legally hold back state progression. To be clear, this code-level walkthrough offers a structured diagnostic path for multiplayer timing issues rather than proving a single exclusive root cause for the scenario; it relies neither on captured network traces nor on claims about the actual runtime arrival order of replicated objects. Concrete verification of how these conditions behave under live replication is left to a two-player PIE (Play In Editor) test that has yet to be executed. [Epic's Initialization System Description](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-framework-component-manager-in-unreal-engine)



## The Same Pawn, Three Observers

In a networked context, the mere visibility of a character's mesh on screen does not demonstrate that its local control dependencies are in place. We should not assume that a Pawn's mesh typically arrives over the network ahead of its Controller, PlayerState, or Ability System Component, nor treat full replication of every state property as a universal prerequisite for input readiness. A remote Simulated Proxy does not require local input binding on the current machine at all; locally controlled characters and remote proxies are governed by distinct readiness thresholds, and local control is not restricted to a client's Autonomous Proxy—a local player on a Listen Server also requires local input handling while holding Authority.

Looking at CanChangeInitState in LyraHeroComponent.cpp as it evaluates the transition from Spawned to DataAvailable, the gating checks tighten progressively based on network role. First, the Pawn's `GetPlayerState<ALyraPlayerState>()` must already resolve to a valid pointer. Next, whenever `Pawn->GetLocalRole() != ROLE_SimulatedProxy`, the check additionally requires a non-null Controller, a valid Controller->PlayerState, and ownership consistency verified via `Controller->PlayerState->GetOwner() == Controller`. Finally, if the Pawn is locally controlled and not a bot, the gate further requires a valid InputComponent, a valid ALyraPlayerController, and its associated LocalPlayer. If any applicable condition remains unmet, the component cannot advance into DataAvailable and must wait for subsequent replication events or initialization callbacks to re-evaluate the transition. [Obtain a Lyra sample of the same version](https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine)



## How two components can wait for each other while continuing to operate

To coordinate multiple components in an asynchronous environment, Lyra leverages the GameFrameworkComponentManager state machine, assigning distinct target stages to different components. In LyraPawnExtensionComponent.cpp, HaveAllFeaturesReachedInitState instructs the Pawn extension component to wait until all registered feature components on that Pawn reach the DataAvailable state. Conversely, LyraHeroComponent waits for LyraPawnExtensionComponent to advance further to DataInitialized before completing its own initialization. The two components intentionally wait on different stages to prevent a deadlock—altering the former to wait until all peer feature components are fully initialized would create a circular dependency where the extension component waits on the hero component while the hero component waits on the extension component. When debugging stalls like this, logging the current stage, the target next stage, and the specific missing conditions provides far more clarity than guessing execution order. [The order of state progression for Lyra provided by Epic](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-framework-component-manager-in-unreal-engine)

```text
Local human player + missing input component → remain in Spawned and log the missing InputComponent
Remote simulated proxy + PlayerState available → check DataAvailable using the remote proxy's own conditions
Hero component ready to advance to DataInitialized → query the current stage of PawnExtension
New replication or initialization event → recheck only stages that can still advance
```



## Which callbacks can be used to detect unexpected failures?

Because the arrival order of replicated properties is non-deterministic, inspecting BeginPlay order alone cannot explain the full initialization picture; instead, scattered event callbacks drive the state machine forward. Tracing through LyraCharacter.cpp, both OnRep_PlayerState and SetupPlayerInputComponent forward calls to trigger a state re-evaluation on the Pawn extension component. Likewise, the extension component's own OnRep_PawnData triggers the same re-check once asset data replicates. Only when all prerequisites align and the state machine enters HandleChangeInitState inside LyraHeroComponent do we hit the core ASC binding and local input setup. Consequently, logging exactly which callback delivered the final missing piece of data is essential to pinpointing input delays.

To validate these static walkthrough findings at runtime, we can set up an unexecuted two-player PIE test plan to capture synchronized snapshots across both the Owner and Observer clients during respawn. The logs should record each side's NetRole, local control flag, bot status, the exact object names and initialization stages of the Pawn, Controller, and PlayerState, and immediately verify the ASC's Avatar reference post-respawn. The critical timing question here is whether the cleanup of the old Pawn occurs after the new Pawn has already become the ASC Avatar. Inspecting LyraPawnExtensionComponent reveals that InitializeAbilitySystem checks for an existing Avatar prior to binding, while UninitializeAbilitySystem verifies that its owning Pawn is still the current Avatar before clearing it, preventing late teardown callbacks from corrupting the new character's ability system. Note that this source walkthrough does not directly compare the low-level engine destruction order of the two Pawn instances.

As Epic's documentation notes, the initial 5.0 release of Lyra predated this unified state machine flow. For developers architecting resilient multiplayer frameworks today, the most transferable takeaways are not specific Lyra classes, but three foundational patterns: breaking component lifecycles into queryable discrete stages, partitioning readiness conditions strictly by network role and local ownership, and re-evaluating state transitions whenever asynchronous data arrives. [Epic's Lyra Version Description](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-framework-component-manager-in-unreal-engine)
