---
title: "Why does sprinting rubber-band on a remote client while the host appears fine?"
subtitle: "CharacterMovement has its own compressed move flags and prediction replay."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UpdateFromCompressedFlags GetCompressedFlags"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · UpdateFromCompressedFlags", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L47"}, {"label": "GDCharacterMovementComponent.cpp · GetCompressedFlags", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L103"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-089", "gas-scenario-091", "gas-7"]
interviewScenario: "A remote player accelerates when sprint is pressed, then gets pulled back. The listen host rarely reproduces it. What do you log at each endpoint?"
---

## Concepts

CharacterMovement has its own compressed move flags and prediction replay. GAS owns gameplay attributes and abilities, while this sprint request must also be available to the server replaying the same move.

## Suggested answer

Trace SetMoveFor, GetCompressedFlags, and server-side UpdateFromCompressedFlags. Log the sprint and ADS bits for the same timestamp plus each resulting GetMaxSpeed. If only the client sees sprint, verify FLAG_Custom_0 encoding and decoding. If both see it, compare MoveSpeed and stun. Reproduce both paths on a dedicated server with simulated latency.

![Sprint and ADS flags need consistent meaning across saved moves, network transfer and replay.](/labs/gas-scenarios/saved-move.svg)

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L53-L55).

```cpp
// The receiver restores sprint and ADS requests from the same bit assignments used by the sender.
//It basically just resets the movement component to the state when the move was made so it can simulate from there.
RequestToStartSprinting = (Flags & FSavedMove_Character::FLAG_Custom_0) != 0;
```

## Follow-up

How would you prove another plugin is reusing FLAG_Custom_0?
