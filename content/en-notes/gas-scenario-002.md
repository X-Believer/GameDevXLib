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
interviewScenario: "Design two mutually exclusive interactions. Each ability has an Ability.Skill child as an ability tag and the parent in ActivationBlockedTags, yet the second one still starts. Which source of state is missing?"
---

## Concepts

A tag can classify an ability or be granted to its actor while that ability runs. The container consulted for blocking activation matters.

## Suggested answer

The sample skill constructor puts Ability1Tag in both AbilityTags and ActivationOwnedTags and blocks on Ability.Skill. Copying only the classification leaves no corresponding owned marker for that activation. Keep ability A running and compare its ability tags with the ASC’s owned tags before trying B. End A and repeat. If the interactions share an exclusion rule, each participant must supply the appropriate owned marker while active.

## Follow-up

What unrelated interactions might be blocked if the shared parent tag is too broad?
