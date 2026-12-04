---
title: "Both interaction abilities are classified as skills. Why can they still overlap?"
subtitle: "A tag can classify an ability or be granted to its actor while that ability runs."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · ActivationOwnedTags.AddTag(Ability1Tag)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L17"}, {"label": "GDGA_FireGun.cpp · ActivationBlockedTags.AddTag", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L19"}, {"label": "GDGA_FireGun.cpp · AbilityTags.AddTag(Ability1Tag)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L16"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-001", "gas-scenario-003", "gas-1"]
interviewScenario: "Two interaction abilities are in the Ability.Skill family. Ability A is opening a door and its animation is still playing when you press the search input for B. Both specify Ability.Skill as an activation block, yet B still starts. Which tag container should you inspect?"
---

## Concepts

An ability tag describes the ability's category. ActivationBlockedTags checks the tags the activator owns at that moment. An active ability or a gameplay effect can supply those tags. In this case A's running state has to reach the ASC both abilities consult.

## Suggested answer

Inspect the GDGA_FireGun constructor in the sample. It adds the same Ability1Tag to AbilityTags and ActivationOwnedTags, then sets a block for the Ability.Skill parent. Copying AbilityTags carries over the category. While A is active, its activation-owned tag or an explicit state effect has to supply a matching tag on the ASC for B to find. A narrower shared state tag may better fit a rule that only applies to opening and searching.

Keep A active, log its ability tags and the owning ASC's tags separately, then attempt B. End A and repeat. Test one ability expected to coexist with A as well. This tells you where the lockout begins and whether the chosen tag also blocks an unrelated action.

## Follow-up

What unrelated interactions might be blocked if the shared parent tag is too broad?
