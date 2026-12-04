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
interviewScenario: "Two players control different heroes on the same server. You add ChargeStart as a member of the sample jump ability. When the first player releases the button, the value belongs to the other player. How do you distinguish the player in the call from the identity of the ability object?"
---

## Concepts

The instancing policy determines who shares C++ member state. The sample base ability chooses InstancedPerActor, and the jump constructor overrides it with NonInstanced. A non-instanced activation uses the class default object, so each user does not get their own copy of that member.

## Suggested answer

Trace the ability object, avatar and spec handle at press and release. The original jump reads the character out of the ActorInfo passed into each call, then applies StopJumping to that character. It has no need to store a press timestamp. A charge timer can live in per-character state or an appropriate ability instance. Decide how to clear it on release, cancellation and avatar changes.

Interleave presses and releases for the two players at different intervals. Log the input time, state object receiving the timestamp and associated avatar. Verify each release uses that player's recorded press before checking the charge result. The interleaved test exposes sharing more readily than a sequence with one player.

## Follow-up

If one actor can have overlapping charges, what further identity would an instance-per-actor implementation need?
