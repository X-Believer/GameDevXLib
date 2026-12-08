---
sourceAuthors: ["Tom Looman", "Dan Kestranek"]
title: "After Respawning, Who Still Remembers This Player?"
subtitle: "Analyzing the three initialization sections in Tom Looman's Gameplay Framework tutorial and GASDocumentation."
kind: "教程精读"
group: "Tom Looman"
categories: ["engine", "authors", "source"]
keywords: "PlayerState, Pawn, PlayerController, GameMode, GameState, Respawn, OwnerActor, AvatarActor"
status: "全文与源码对照"
related: ["gas-4", "gas-7", "tom-looman"]
sources: [{"label": "Tom Looman · Unreal Gameplay Framework Guide for C++", "url": "https://tomlooman.com/unreal-engine-gameplay-framework/"}, {"label": "AGDPlayerState Construction", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L15"}, {"label": "AGDHeroCharacter Initialization", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L88"}, {"label": "Initialization of soldiers", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L53"}]
---

During a match, a player presses the fire button to finish a burst, gets eliminated, watches the battle as a spectator, and eventually takes control of a brand-new character. By that point, the previous Pawn has been completely destroyed, yet the player's score and team affiliation must remain intact. Tracing this exact sequence of actions through Looman’s framework guide makes it straightforward to separate state that must survive a respawn from data tied strictly to the current physical body.



## From a Respawn to Framework Division of Labor

When working through Looman's tutorial, break the gameplay loop down into four distinct moments: pressing the fire button, dying, spectating, and respawning. Rather than memorizing the names of four core framework classes, evaluate every piece of gameplay data against two practical questions: which object destruction event must this data survive, and which machine in the network needs visibility into it? Filtering state through these two lenses makes class ownership much easier to determine.

| data | Appropriate Affiliation | Design rationale |
| --- | --- | --- |
| Intent to open the menu | My PlayerController | Can be used during the respawn wait; other players do not need to be notified |
| Current gunpoint position of the body | Components on Pawn | After changing the body, re-bond it again. |
| Personal Score to be Displayed to Others | Properly declare copied properties in PlayerState | After the Pawn is destroyed, it still has significance. |
| Rules for determining the end of a game on the server and the results displayed to the client | GameMode implements rules, while GameState records the match information that needs to be synchronized. | The client can obtain the published results; decisions are made on the server side. |

This breakdown applies Looman's principles regarding object lifecycles and network visibility. Keep in mind that simply placing standard fields on a PlayerState will not automatically replicate them across the network; moreover, scenarios like cross-map travel and client reconnection require separate handling logic. [PlayerController, Pawn, and PlayerState sections in the article about game development or design](https://tomlooman.com/unreal-engine-gameplay-framework/)



## Implementing Rules Through a Single Pointer Replacement

In the reference implementation for heroes, the PlayerState constructs both the Ability System Component (ASC) and the attribute set. Once the newly spawned hero character obtains this component, it registers itself as the new Avatar. Examining the arguments in the initialization call below highlights how ownership and execution are decoupled:

```cpp
// PS owns the ability component in this example. Here, this refers to the hero's current body.
// When the hero changes bodies, the ability owner and the body that executes the ability can have different lifetimes.
PS->GetAbilitySystemComponent()->InitAbilityActorInfo(PS, this);
```

Because the hero switches physical bodies upon respawning, the entity owning the abilities and the body executing them operate on different lifecycles. In a networked environment, you should trace this initialization once along `PossessedBy` on the server, and again along `OnRep_PlayerState` on the client. [Hero Server Path](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L88) · [Client path](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L279) Initializing solely on the server might pass in a standalone session, but it leaves client input bindings unable to locate the proper Avatar in multiplayer. By contrast, minion actors act as both owner and physical body simultaneously, meaning their boundaries for cleanup and reconstruction follow a different set of rules. [Soldier Comparison](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L53)



## Reproducible Exercises

To verify how these lifecycles and pointer rebindings behave in practice, set up an observation test across a dedicated server and two clients. Tag every log entry with a player identifier, and record the object names and network roles of the PlayerState, Pawn, and ASC both before and after a respawn, while monitoring scores and the new character body from both the owning client and spectator viewports.

Use the resulting logs to narrow down potential issues: if the ASC instance remains identical after respawning but active cooldowns have vanished, inspect the death handling logic to see which gameplay effects are being explicitly stripped. Conversely, if the ASC resolves to a different instance, investigate object creation and component rebinding first. Note that this procedure is outlined as an experimental design, with no operational measurements recorded for this project yet.
