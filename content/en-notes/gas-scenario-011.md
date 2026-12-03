---
title: "Grounded and airborne failures need different explanations"
subtitle: "Generic ability eligibility and the character’s movement eligibility are separate checks."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDGA_CharacterJump::CanActivateAbility"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_CharacterJump.cpp · UGDGA_CharacterJump::CanActivateAbility", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L30"}, {"label": "GDGameplayAbility.cpp · State.Debuff.Stun", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp#L15"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-010", "gas-scenario-012", "gas-1"]
interviewScenario: "A jump diagnostic HUD labels failures as cooldowns. Jumping fails while stunned on the ground and can also fail in midair after the stun clears. How would you distinguish the two?"
---

## Concepts

Generic ability eligibility and the character’s movement eligibility are separate checks. The base check can populate failure tags. The sample’s custom movement branch supplies no dedicated tag for every rejection.

## Suggested answer

Log the result of Super::CanActivateAbility and Character->CanJump() separately. Failure in the base check returns immediately. Only a successful base check reaches the avatar and movement test. Vary stun and remaining jump allowance independently. If the HUD needs specific explanations, give the custom rejection an explicit reason and avoid treating an empty reason container as a cooldown.

## Follow-up

Why does observing an airborne character alone fail to predict the result if double jump is enabled?
