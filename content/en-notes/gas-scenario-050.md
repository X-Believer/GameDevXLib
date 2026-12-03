---
title: "A training crate has an ASC and health. Can it use the hero’s damage path unchanged?"
subtitle: "An attribute set can serve different avatar types while particular reactions still depend on a project character class."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation TargetCharacter if"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · TargetCharacter = Cast<AGDCharacterBase>(TargetActor)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L63"}, {"label": "GDAttributeSetBase.cpp · if (!TargetCharacter->IsAlive())", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L123"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-049", "gas-9"]
interviewScenario: "The game is extending the shared attribute set to ordinary actors. After supplying an ASC and a valid avatar, what assumption remains in the damage callback?"
---

## Concepts

An attribute set can serve different avatar types while particular reactions still depend on a project character class. Owning health and supporting character animation are separate capabilities.

## Suggested answer

Follow TargetCharacter in PostGameplayEffectExecute. It is a cast from the avatar to AGDCharacterBase. The first WasAlive query checks the pointer, but a later TargetCharacter->IsAlive() is unguarded even though its branch contains only a comment. Define who can take damage. If crates should lose health, make health resolution independent of character type, keep character-specific reactions and reward checks behind appropriate guards, and give the crate its own destruction behaviour. Exercise a live hero, a dead hero, and a crate, checking bounty eligibility as well as health.

## Follow-up

If destructible props should also award loot, what capability would you extract without coupling it to character animation?
