---
sourceAuthors: ["Tom Looman", "Dan Kestranek"]
title: "After a respawn, which object still remembers the player?"
subtitle: "Analyzing the three initialization sections in Tom Looman's Gameplay Framework tutorial and GASDocumentation."
kind: "教程精读"
group: "Tom Looman"
categories: ["engine", "authors", "source"]
keywords: "PlayerState, Pawn, PlayerController, GameMode, GameState, Respawn, OwnerActor, AvatarActor"
status: "全文与源码对照"
related: ["gas-4", "gas-7", "tom-looman"]
sources: [{"label": "Tom Looman · Unreal Gameplay Framework Guide for C++", "url": "https://tomlooman.com/unreal-engine-gameplay-framework/"}, {"label": "AGDPlayerState Construction", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L15"}, {"label": "AGDHeroCharacter Initialization", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L88"}, {"label": "Initialization of soldiers", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L53"}]
---

A player fires, dies, spectates and eventually controls a new character. The old Pawn is gone. The score and team still belong to the same player. Follow those actions through Looman’s framework guide to decide which state survives the respawn and which state belongs to the current character.

## From a Respawn to Framework Division of Labor

When reading this tutorial, write the four moments as "player presses the fire button," "dies," "observes," and "respawn." Ask two questions for each piece of data: Which moment does it cross before object destruction? Which machine needs to see it? Using these two lists, it's easier to find the appropriate context than memorizing four class names.

| data | Appropriate Affiliation | Design rationale |
| --- | --- | --- |
| Intent to open the menu | My PlayerController | Can be used during the respawn wait; other players do not need to be notified |
| Current gunpoint position of the body | Components on Pawn | After changing the body, re-bond it again. |
| Personal Score to be Displayed to Others | Properly declare copied properties in PlayerState | After the Pawn is destroyed, it still has significance. |
| Rules for determining the end of a game on the server and the results displayed to the client | GameMode implements rules, while GameState records the match information that needs to be synchronized. | The client can obtain the published results; decisions are made on the server side. |

This table serves as an application for discussing the lifecycle and visibility of various objects in Looman. Placing ordinary fields on the PlayerState does not automatically replicate them; handling cross-map travel and reconnection requires additional processing. [PlayerController, Pawn, and PlayerState sections in the article about game development or design](https://tomlooman.com/unreal-engine-gameplay-framework/)

## Implementing rules through a single pointer replacement

The sample constructs the ASC and property set for the hero's PlayerState. After obtaining this component, the hero assigns it a new Avatar. The following lines can be explained individually by parameter.

```cpp
// PS owns the ability component in this example. Here, this refers to the hero's current body.
// When the hero changes bodies, the ability owner and the body that executes the ability can have different lifetimes.
PS->GetAbilitySystemComponent()->InitAbilityActorInfo(PS, this);
```

On the server, check along the PossessedBy property once, and then on the client, check along the OnRep_PlayerState property once. The implementation of initialization on the server is easy to handle in a single machine, but it causes issues when the client's input binding fails to find the correct Avatar. In the case of Little Soldier, the same Actor is used to represent two roles simultaneously, thus the boundaries for cleanup and reconstruction are different. [Hero Server Path](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L88) · [Client path](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L279) · [Soldier Comparison](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L53)

## Reproducible exercises

Client = client, Respawn = respawn, Cooldown = cooldown. Record the object names and network roles of PlayerState, Pawn, and ASC before and after respawn on both clients and the independent server. Add player identifiers to each log entry. View scores and new bodies in both the owner and spectator windows. If the ASC is the same but the cooldown has expired, investigate the logic behind the active removal of effects; if the ASC is different, first investigate the creation and re-binding of objects. This is an experimental design, and there are no operational measurements for this project yet.
