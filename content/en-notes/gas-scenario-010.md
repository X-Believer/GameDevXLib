---
title: "The jump key was released, so why has StopJumping not run?"
subtitle: "While the scope is locked, the ability defers its cancellation request together with the activation context."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDGA_CharacterJump::CancelAbility UGDGA_CharacterJump::InputReleased"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_CharacterJump.cpp · UGDGA_CharacterJump::CancelAbility", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L56"}, {"label": "GDGA_CharacterJump.cpp · WaitingToExecute.Add", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L60"}, {"label": "GDGA_CharacterJump.cpp · UGDGA_CharacterJump::InputReleased", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L41"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-009", "gas-scenario-011", "gas-1"]
interviewScenario: "You break at CancelAbility during key release and ScopeLockCount is positive. The function returns before StopJumping. Should the stop call be moved to the first line?"
---

## Concepts

While the scope is locked, the ability defers its cancellation request together with the activation context. Input release, cancellation request and completion can occur at different points.

## Suggested answer

InputReleased requests cancellation when ActorInfo and the avatar are valid. Under a scope lock, CancelAbility queues a delegate with the handle, actor info, activation info and replication flag, then returns. On the later call it invokes the base cancellation and stops the appropriate character. Log matching handles at enqueue and execution before diagnosing a stuck jump. Moving the movement side effect earlier would separate it from the actual cancellation.

## Follow-up

Why might counting only entries to CancelAbility report two cancellations for a single release?
