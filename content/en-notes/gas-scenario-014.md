---
title: "A delayed predicted buff appears to run twice"
subtitle: "An activation prediction key has a validity window."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation HasAuthorityOrPredictionKey WaitDelay"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_CharacterJump.cpp · HasAuthorityOrPredictionKey", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L18"}, {"label": "README.md · concepts-p-windows", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L119"}, {"label": "README.md · WaitDelay", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2618"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-013", "gas-scenario-015", "gas-1"]
interviewScenario: "A temporary speed boost was applied at the start of a locally predicted ability. After moving it into a WaitDelay callback, the client shows the boost and later looks as though it gets a second one from the server. How do you tell if those effects are part of the same prediction?"
---

## Concepts

A prediction key helps GAS reconcile provisional results with the server. Predicted work needs a valid window. When a delayed task resumes, the scope in which the ability first executed may have closed.

## Suggested answer

The sample jump checks HasAuthorityOrPredictionKey at its entry point. The sample README explains that WaitDelay does not open a new window for its callback. On both peers, trace activation, the task callback and each effect application with its key and active handle. If the later step must be predicted, create a new window at an appropriate synchronization point and apply the effect inside it. A server-applied effect with a local visual is also useful when waiting is acceptable.

Compare the immediate and delayed branches under the same latency. Label effect operations and visual callbacks separately. Two active effects are a different finding from two UI animations.

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L18-L23).

```cpp
// A valid prediction key can admit the client, and CommitAbility can still fail.
if (HasAuthorityOrPredictionKey(ActorInfo, &ActivationInfo))
{
    if (!CommitAbility(Handle, ActorInfo, ActivationInfo))
    {
        EndAbility(Handle, ActorInfo, ActivationInfo, true, true);
    }
```

## Follow-up

Why does saving the old activation key and reusing it one second later fail to recreate its prediction window?
