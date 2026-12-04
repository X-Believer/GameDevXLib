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
interviewScenario: "A minion starts with CharacterLevel 1. The first default effect raises that to 3 and sets MaxMana from a curve evaluated at effect level. A later startup effect uses the same curve. Why might the first choose row one and the second choose row three?"
---

## Concepts

CharacterLevel is an attribute on the character. Each FGameplayEffectSpec also has a Level supplied when it was created, and a curve that uses effect level reads that value. Creation order can leave those two values temporarily different.

## Suggested answer

Follow the minion's server BeginPlay. InitializeAttributes passes the current GetCharacterLevel(), which is 1, into MakeOutgoingSpec. The spec is then applied. Writing 3 into the character does not rebuild the first spec's level, so any effect-level calculation on it still uses 1. AddStartupEffects asks for the character level again when it builds a later spec, now potentially getting 3.

Set the curve values to easy-to-spot numbers such as 100 and 300. At both creation points record the character attribute, spec level and evaluated magnitude. If initialization should already use 3, choose the spawn level before constructing the spec and pass it explicitly.

## Follow-up

If a factory constructs both specs before either is applied, would applying the second later automatically make it level 3?
