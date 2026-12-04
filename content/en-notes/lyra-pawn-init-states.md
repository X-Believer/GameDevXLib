---
title: "The pawn has spawned. What is local input still waiting for in Lyra?"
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

Open two clients and respawn one player. The new Pawn is visible on both screens, but its owner cannot move it yet. Compare the initialization states in both windows. The remote proxy does not need a local input component on this machine. The owning client has to wait for its own input dependencies.

## The Same Pawn, Three Observers

You see your teammate in the second client, and their movement seems normal, but your new character occasionally fails to respond to button presses. Adding a "waiting for local input component" to both Pawns would make the problem even harder to diagnose: the remote teammate doesn't have any local player input to wait for on this machine. This article uses Epic's Component Manager documentation to analyze the UE 5.6 local source code of LyraStarterGame, explaining why these two characters require different initialization conditions. [Epic's Initialization System Description](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-framework-component-manager-in-unreal-engine)

In the sample `Source/LyraGame/Character/LyraHeroComponent.cpp` file, look for `CanChangeInitState`. For a hero component to enter `DataAvailable`, it is necessary to ensure that the Lyra PlayerState can be found. If the Pawn is an authoritative or autonomous agent, it is also necessary to verify the ownership relationship between the controller and the PlayerState. Only non-robot characters controlled locally require both the local player and input components to exist. Therefore, "already generated" can be true at the same time, while "qualified to bind input" varies depending on the network character. [Obtain a Lyra sample of the same version](https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine)

## How two components can wait for each other while continuing to operate

in `LyraPawnExtensionComponent.cpp` find `HaveAllFeaturesReachedInitState`.Pawn extension requires integration with the relevant registered features on Pawn. `DataAvailable` It continues to initialize. Back to the hero component, it waits for the Pawn expansion to reach... `DataInitialized` The former condition only requires that the companion has prepared the data, while the latter condition requires that the initialization is complete. The two are in different stages. If the first condition is also changed to require that all companions are ready. *Initialization completed*This could lead to dependencies that are mutually irreconcilable. [The order of state progression for Lyra provided by Epic](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-framework-component-manager-in-unreal-engine)

Error Correction Pseudocode: When designing log fields using this pseudocode, two useful pieces of information can be provided in the same frame: which step needs to be crossed over, and which condition has not been met.

```text
Local human player + missing input component → remain in Spawned and log the missing InputComponent
Remote simulated proxy + PlayerState available → check DataAvailable using the remote proxy's own conditions
Hero component ready to advance to DataInitialized → query the current stage of PawnExtension
New replication or initialization event → recheck only stages that can still advance
```

## Which callbacks can be used to detect unexpected failures?

Open `LyraCharacter.cpp` and look at `OnRep_PlayerState` and `SetupPlayerInputComponent`. Then, find the corresponding methods for the Pawn extension. Both paths will recheck the initialization. When the configuration data is copied, `OnRep_PawnData` will also trigger the check. In `ULyraHeroComponent::HandleChangeInitState`, you can continue to find the binding of ASC and the initialization of local input. The core of debugging is to determine** which callback brought the missing data before**. Simply looking at the call order of BeginPlay cannot answer this question.

For a two-player PIE, record logs for both the owner and the observer. Document the network character, whether it is locally controlled, whether it is a robot, the object names of Pawn/Controller/PlayerState, the current phase, and the next phase to transition into; check the ASC's Avatar pointer after each respawn. If the client's old Pawn is destroyed later than the new Pawn, pay special attention to this. `InitializeAbilitySystem` Review of the existing Avatar `UninitializeAbilitySystem` How to confirm that you are still an Avatar before cleaning up.

This is a source code review and execution-based reproduction experiment. Epic's documentation for version 5.0 of Lyra predates this initialization process; when reviewing old projects, it is advisable to first examine the engine and sample versions. When transplanting this concept, what should be retained most is the queryable stages, the readiness conditions defined by network roles, and the entry point for rechecking upon data arrival. [Epic's Lyra Version Description](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-framework-component-manager-in-unreal-engine)
