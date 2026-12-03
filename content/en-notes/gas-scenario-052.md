---
title: "An enemy hero loses all abilities after an AI controller swap"
subtitle: "AI describes how a pawn is controlled."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation bWantsPlayerState true AGDHeroCharacter::PossessedBy AGDMinionCharacter::BeginPlay"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroAIController.cpp · bWantsPlayerState = true", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/AI/GDHeroAIController.cpp#L8"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::PossessedBy", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L77"}, {"label": "GDMinionCharacter.cpp · AGDMinionCharacter::BeginPlay", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L47"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-051", "gas-scenario-053", "gas-11"]
interviewScenario: "Replacing the enemy hero’s controller leaves it unable to use any ability, while minions still work. How would you explain the difference from the ownership setup?"
---

## Concepts

AI describes how a pawn is controlled. Heroes and minions can run similar AI behavior while using different GAS ownership and initialization paths.

## Suggested answer

The hero AI controller requests a PlayerState. The hero initializes actor info, attributes and abilities only after PossessedBy finds an AGDPlayerState. A minion owns its ASC and passes itself as both owner and avatar in BeginPlay. Check the replacement controller’s PlayerState class, then record owner, avatar and granted spec count for each pawn. Restore the hero’s PlayerState contract before investigating its behavior tree.

## Follow-up

If you attach an extra ASC to the hero, which initialization path still looks for its PlayerState?
