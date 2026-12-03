---
title: "Why does an unequipped weapon’s old ability still respond to input?"
subtitle: "CharacterAbilities is a startup list."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDCharacterBase::RemoveCharacterAbilities this"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · AGDCharacterBase::RemoveCharacterAbilities", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L47"}, {"label": "GDCharacterBase.cpp · Spec.SourceObject == this", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L58"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-029", "gas-scenario-031", "gas-9"]
interviewScenario: "A new equipment grant reuses RemoveCharacterAbilities on swap, but the old weapon’s ability remains in the list. Where do you look?"
---

## Concepts

CharacterAbilities is a startup list. Class, ability spec, and grant source have different identities, and two items can grant the same class.

## Suggested answer

The native cleanup requires both Spec.SourceObject == this and a class in CharacterAbilities. It collects handles before calling ClearAbility. A new weapon-sourced spec fails the character-source condition. Keep the actual authority-granted handles per item, settle its active tasks according to the design, and revoke that specific grant on unequip. Compare both same-class specs and their sources before and after a swap. Verify the retained one still fires.

## Follow-up

How do you prevent a delayed cleanup from removing a fresh grant after the same item is dropped and picked up?
