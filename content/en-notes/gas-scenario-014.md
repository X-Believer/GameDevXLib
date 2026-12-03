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
interviewScenario: "Move a temporary speed buff from the activation body of a locally predicted ability into a WaitDelay callback. The client shows the buff once and again when server state arrives. How would you test whether both applications share a valid prediction scope?"
---

## Concepts

An activation prediction key has a validity window. By the time latent work finishes, the original window may have closed. Moving the application changes how its predicted and authoritative copies can be reconciled.

## Suggested answer

The sample jump checks HasAuthorityOrPredictionKey at entry. That establishes only what this particular entry checks. The README explains that a normal WaitDelay callback does not open another prediction window. For the proposed ability, compare roles, keys, active effects and arrival times in immediate and delayed branches, and rule out duplicate subscriptions. If the delayed operation needs prediction, establish a new window at a suitable synchronization point. Otherwise the server can apply the effect while the client supplies presentation feedback.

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
