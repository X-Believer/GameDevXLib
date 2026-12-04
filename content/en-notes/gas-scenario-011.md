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
interviewScenario: "You are designing a debug HUD for the jump ability. A grounded but stunned character cannot start it. After the stun ends, a character already in their only allowed jump also cannot activate it. Both cases show Cooldown on the HUD. Where do you distinguish the causes?"
---

## Concepts

The sample first applies GAS's general activation criteria, then asks the current character whether it may jump. Either layer can return false, and the movement check reads the current jumping and movement state. When no reason was recorded, the final boolean only reports a refusal.

## Suggested answer

Look at Super inside the jump's CanActivateAbility first. Stun is a blocked tag on the base ability, so a failure in that check returns early. After a pass, the code fetches the avatar and calls Character->CanJump(). The sample's check returns the result directly without tagging movement-specific failures in OptionalRelevantTags. Supply a clear reason in the custom failure branch if the HUD needs one, and keep a generic message for failures that arrive without a reason.

Reproduce a grounded eligible player, a grounded stunned player and an airborne player with no jumps left. Log the parent result, the character result and the collected tags. Repeat the airborne test with a double jump enabled to check that the HUD reflects actual eligibility.

## Follow-up

Why does observing an airborne character alone fail to predict the result if double jump is enabled?
