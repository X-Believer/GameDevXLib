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
interviewScenario: "Force a commit failure and a breakpoint still reaches the montage task factory. Which control flow should change?"
---

## Concepts

EndAbility changes ability state. C++ keeps executing the current function unless control explicitly leaves the branch. Activation and commitment are distinct.

## Suggested answer

In ActivateAbility the failure branch calls EndAbility(..., true, true) without returning. The next statements still choose a montage and construct a task. Return immediately after failure rather than suppressing only the eventual notify. Test one denied commit and one accepted commit. Count task creation, subscriptions, and authoritative projectiles. All three should be zero on denial.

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
