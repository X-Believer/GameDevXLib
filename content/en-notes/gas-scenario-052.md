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
interviewScenario: "A map has both AI-controlled heroes and minions. After assigning a generic AIController to one enemy hero, the actor appears but has no startup abilities. The minions keep working. Which dependency would you check first?"
---

## Concepts

A controller drives the character. In this sample the ability system also has different homes for heroes and minions. The hero relies on the PlayerState for its ASC and attributes. The minion builds its ASC on its own Character, so changing controllers may only affect the hero's setup.

## Suggested answer

Inspect the sample's hero AIController and bWantsPlayerState. Follow the hero's PossessedBy and check whether it obtains an AGDPlayerState. The sample connects the ASC, sets ActorInfo, initializes attributes and grants abilities inside that branch. The minion uses its own BeginPlay and passes itself as both owner and avatar, independently of that dependency.

Use the original and generic controllers with the same hero on the server. Log the PlayerState class, ASC host, owner, avatar and actual grant count. Once that setup is working, compare the behavior-tree ability requests.

## Follow-up

If you attach an extra ASC to the hero, which initialization path still looks for its PlayerState?
