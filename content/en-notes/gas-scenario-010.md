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
interviewScenario: "You release jump and break in CancelAbility while ScopeLockCount is above zero. The call returns before StopJumping appears in the trace. How can you tell whether the cancellation was queued or never acted upon?"
---

## Concepts

Releasing a key produces an input event. Cancellation is a request against the current ability, and StopJumping is an eventual effect on movement. A scope lock can make those events occur at different points in the call trace.

## Suggested answer

InputReleased calls CancelAbility after checking ActorInfo and the avatar. With a positive scope lock, the method first binds the cancellation to WaitingToExecute, capturing its handle, actor context, activation info and replication flag, then returns. Once the lock clears, the queued delegate re-enters with that context. The method calls the parent cancellation path and then stops the character jumping.

Log the same handle and a timestamp at enqueue, parent cancellation and StopJumping. A normal deferral gives an enqueue followed by one execution. If the next step never appears, look for the held lock and whether release dispatched the queue. Moving StopJumping to the entry would change movement earlier and obscure whether cancellation finished.

## Follow-up

Why might counting only entries to CancelAbility report two cancellations for a single release?
