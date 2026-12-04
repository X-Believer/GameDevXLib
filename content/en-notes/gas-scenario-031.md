---
title: "Why can a failed CommitAbility still create a firing task?"
subtitle: "EndAbility changes ability state."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDGA_FireGun::ActivateAbility UGDAT_PlayMontageAndWaitForEvent::PlayMontageAndWaitForEvent"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · UGDGA_FireGun::ActivateAbility", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L25"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::PlayMontageAndWaitForEvent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L93"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-030", "gas-scenario-032", "gas-9"]
interviewScenario: "Configure a test resource cost for Fire, then spend the resource after the ability enters activation and before it commits. CommitAbility returns false, but the montage task factory breakpoint still hits. How can you verify the failure exits cleanly after a fix?"
---

## Concepts

Activation brings execution into the C++ function. CommitAbility then attempts the cost and cooldown. EndAbility changes the GAS ability state. Exiting the C++ function is a separate step.

## Suggested answer

Step through the failing branch of ActivateAbility. After CommitAbility returns false, the sample calls EndAbility(..., true, true) and falls through into aiming and task creation. Return immediately after the call. Check more than whether the player sees an animation: allocation and event registration can occur before playback.

Run the same hero with failing and passing commits. Count task creations, montage gameplay-event listeners and authoritative projectile spawns. All three counts should be zero after refusal. The passing case should still spawn once when the correct fire event arrives.

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L27-L33).

```cpp
// A failed commit ends the ability and returns before commit-dependent work.
if (!CommitAbility(Handle, ActorInfo, ActivationInfo))
{
    EndAbility(CurrentSpecHandle, CurrentActorInfo, CurrentActivationInfo, true, true);
}

UAnimMontage* MontageToPlay = FireHipMontage;
```

## Follow-up

Why measure task creation even if the failed attempt never visibly plays an animation?
