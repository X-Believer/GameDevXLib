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
interviewScenario: "A client creates the hero Pawn before the PlayerState arrives. Its first GetHealth() call returns zero. After replication finishes, the hero is visibly at full health. When should the UI be allowed to show the death screen?"
---

## Concepts

The sample's attribute data comes from the PlayerState, and the Pawn can appear first. The read helper uses a fallback while data is unavailable. Zero is also a valid health result after initialization.

## Suggested answer

The base GetHealth returns zero if its weak attribute set reference is invalid, and IsAlive tests whether that returned number is above zero. OnRep_PlayerState on the client obtains the attribute set and rebuilds ActorInfo. Give the UI a readiness point for the current Pawn before using health, and track an actual death through the authoritative state change.

Log the Pawn, attribute set, ActorInfo avatar, initialization stage and health. Delay the first replicated PlayerState, then separately kill a fully initialized hero. Only the latter should display death.

## Follow-up

What separate failure can arise if a health bar divides by MaxHealth while both values are zero?
