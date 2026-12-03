---
title: "Two heroes charging a jump overwrite each other’s start times"
subtitle: "The common ability defaults to one instance per actor, but the jump constructor overrides it to NonInstanced."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation EGameplayAbilityInstancingPolicy::NonInstanced UGDGA_CharacterJump::InputReleased EGameplayAbilityInstancingPolicy::InstancedPerActor"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_CharacterJump.cpp · EGameplayAbilityInstancingPolicy::NonInstanced", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L11"}, {"label": "GDGA_CharacterJump.cpp · UGDGA_CharacterJump::InputReleased", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L41"}, {"label": "GDGameplayAbility.cpp · EGameplayAbilityInstancingPolicy::InstancedPerActor", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp#L11"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-008", "gas-scenario-010", "gas-1"]
interviewScenario: "A new member on the jump ability stores the start time on press and calculates charge on release. Two players interleave their inputs on one server and read each other’s timestamps. Which instancing assumption broke?"
---

## Concepts

The common ability defaults to one instance per actor, but the jump constructor overrides it to NonInstanced. A member on the shared ability object cannot hold per-user session state.

## Suggested answer

Verify the final policy in the jump constructor and log the ability object, spec handle and avatar on each call. The original reads the character from the supplied ActorInfo and stops jumping on that avatar at release, so it needs no stored start time. Put the new timestamp on per-character state or select an appropriate instancing policy and define re-entry and cancellation cleanup. Test by interleaving two players’ presses and releases.

## Follow-up

If one actor can have overlapping charges, what further identity would an instance-per-actor implementation need?
