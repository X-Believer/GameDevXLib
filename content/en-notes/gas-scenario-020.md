---
title: "Why do two spawn effects on the same minion use rank-one and rank-three curve values?"
subtitle: "CharacterLevel is an attribute."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDMinionCharacter::BeginPlay"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDMinionCharacter.cpp · AGDMinionCharacter::BeginPlay", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L47"}, {"label": "GDCharacterBase.cpp · MakeOutgoingSpec(DefaultAttributes, GetCharacterLevel(), EffectContext)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L308"}, {"label": "GDCharacterBase.cpp · MakeOutgoingSpec(GameplayEffect, GetCharacterLevel(), EffectContext)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L327"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-019", "gas-scenario-021", "gas-1"]
interviewScenario: "Give a test minion an initial CharacterLevel of 1. Its instant DefaultAttributes effect overrides CharacterLevel to 3 and sets MaxMana from an effect-level curve. A subsequent startup effect reads the same curve. Why could the two specs sample that curve at different levels?"
---

## Concepts

CharacterLevel is an attribute. The level on a gameplay effect spec is an argument supplied when that spec is created. Updating the character attribute does not retroactively update an existing spec.

## Suggested answer

Follow the minion’s BeginPlay on the server. InitializeAttributes reads GetCharacterLevel(), passes 1 to MakeOutgoingSpec and then applies that spec. Although it changes the character to level 3, magnitudes evaluated from that spec’s level still use 1. AddStartupEffects creates its own spec afterward and reads 3. Give the curve distinct values such as 100 and 300, then record character level, spec level and evaluated magnitude at each creation point. If initialization itself should use 3, establish or pass the intended spawn level first instead of depending on modifier order.

## Follow-up

If a factory constructs both specs before either is applied, would applying the second later automatically make it level 3?
