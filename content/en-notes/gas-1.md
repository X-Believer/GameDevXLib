---
title: "GAS building blocks and the firing sequence"
subtitle: "What are the core GAS objects, and how do they work together when a character fires a shot that can deal damage?"
kind: "面试题"
year: ""
group: "基础概念"
categories: ["engine","gas"]
keywords: "GAS UE5.3 Gameplay Ability System ability component"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label":"Firing ability","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp"},{"label":"README · Core concepts","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts"},{"label":"Epic · Gameplay Ability System overview","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
---

Follow one shot. After the player presses Fire, the character needs to establish whether shooting is allowed. A confirmed hit still needs a damage calculation, a health update and feedback. The sample divides those jobs among GAS objects, which gives the interview answer a causal order.

Follow one shot. After the player presses Fire, the character needs to establish whether shooting is allowed. A confirmed hit still needs a damage calculation, a health update and feedback. The sample divides those jobs among GAS objects, which gives the interview answer a causal order.

## Reference answer

The `AbilitySystemComponent` (ASC) manages granted abilities, activation, attributes, effects and tags. It also participates in replication. A `GameplayAbility` coordinates one ability’s activation conditions and execution. An `AttributeSet` holds numeric attributes and applies rules to them. A `GameplayEffect` describes a change to attributes or state. A `GameplayTag` represents a state or condition that other rules can match. An `AbilityTask` handles asynchronous work during an ability. A `GameplayCue` usually supplies audiovisual feedback associated with an effect. An ability can use the subset it needs.

In this sample, `UGDGA_FireGun::ActivateAbility` calls `CommitAbility` and then waits for an animation event using a custom task. When the fire event arrives, the server spawns the projectile and puts the `Data.Damage` value into a `GameplayEffectSpec`. This code establishes the firing sequence. To trace a hit through to a health change, inspect the corresponding Blueprint assets and damage Gameplay Effect as well.

## How the objects fit together

In an interview, distinguish an ability’s definition from the data for a particular use. The GA class defines the ability’s rules. The sample constructs an `FGameplayAbilitySpec` containing the ability class, level, input ID and source object. The server passes that spec to `GiveAbility` to grant the ability. A GE defines an effect, while an `FGameplayEffectSpec` carries the level, effect context and `SetByCaller` magnitudes for an application. An AbilityTask lives during the ability and can wait for an animation or event. Registered AttributeSets hold base and current attribute values. The ASC exposes access to these values and tracks owned tags. For a firing question, walk through input, activation and effect application, then identify which machine has authority and what the player sees. The animation alone tells you little about whether damage was applied.

Project excerpt from `GDGA_FireGun.cpp`, with delegate bindings omitted:

```cpp
if (!CommitAbility(Handle, ActorInfo, ActivationInfo))
{
    EndAbility(CurrentSpecHandle, CurrentActorInfo, CurrentActivationInfo, true, true);
}

// Wait for a Gameplay Event from the montage. The sample also binds completion, cancellation and event delegates.
UGDAT_PlayMontageAndWaitForEvent* Task =
    UGDAT_PlayMontageAndWaitForEvent::PlayMontageAndWaitForEvent(
        this, NAME_None, MontageToPlay, FGameplayTagContainer(),
        1.0f, NAME_None, false, 1.0f);
Task->ReadyForActivation(); // Start the task explicitly from C++.
```

`CommitAbility` commits costs and cooldowns. Notice that the failure branch ends the ability without a `return`. Question 10 examines the subsequent control flow. Receiving a task event advances execution. The code handling it is responsible for what happens next.

## Follow-up questions

How do an Ability and an Effect differ? Why would you avoid calling `SetHealth` directly from the animation?

## Source code and references

[Firing ability](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp) · [README on core concepts](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts) · [Epic’s GAS overview](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3).
