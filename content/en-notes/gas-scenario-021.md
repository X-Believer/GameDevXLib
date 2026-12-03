---
title: "Does a zero-health read during login prove that the hero died?"
subtitle: "A convenience getter may use the same fallback value for unavailable data and a genuine zero."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::OnRep_PlayerState"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · AGDCharacterBase::GetHealth()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L150"}, {"label": "GDCharacterBase.cpp · AGDCharacterBase::IsAlive()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L37"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::OnRep_PlayerState", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L268"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-020", "gas-scenario-022", "gas-1"]
interviewScenario: "Move the first life check to just after pawn creation, before its PlayerState arrives. GetHealth() returns zero and the proposed UI immediately opens the death screen. Is that sufficient evidence?"
---

## Concepts

A convenience getter may use the same fallback value for unavailable data and a genuine zero. A life check must run when its underlying data is ready.

## Suggested answer

The base GetHealth returns zero for an invalid weak attribute-set reference. IsAlive simply compares GetHealth() with zero. On a client the hero caches AttributeSetBase from PlayerState in OnRep_PlayerState and then initializes attributes. Log set validity, current avatar identity and completion of initialization, and read again once ready. Give the UI a waiting-for-initial-data state and handle actual death through a distinguishable transition.

## Follow-up

What separate failure can arise if a health bar divides by MaxHealth while both values are zero?
