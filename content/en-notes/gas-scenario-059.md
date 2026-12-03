---
title: "A folder cleanup removes sprint particles while movement still works"
subtitle: "Tag registration and cue-notify asset discovery are separate."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation GameplayCueNotifyPaths UGDCharacterMovementComponent::GetMaxSpeed GameplayCueManager"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultGame.ini · GameplayCueNotifyPaths", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGame.ini#L7"}, {"label": "DefaultGameplayTags.ini · GameplayCue.Hero.Sprint", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGameplayTags.ini#L38"}, {"label": "GDCharacterMovementComponent.cpp · UGDCharacterMovementComponent::GetMaxSpeed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L15"}, {"label": "README.md · GameplayCueManager", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2305"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-058", "gas-scenario-060", "gas-11"]
interviewScenario: "After moving content, a player can start and stop sprinting but sees no particles. Should you inspect ability execution or cue discovery first?"
---

## Concepts

Tag registration and cue-notify asset discovery are separate. The tag can remain registered even when the handler has moved outside the discovery path.

## Suggested answer

Confirm the movement and the actual sprint cue tag. DefaultGame.ini points GameplayCueNotifyPaths at /Game/GASDocumentation/Characters. Compare old and new virtual asset paths, then inspect the cue mapping after restart and verify that the cooked asset exists. Restore one notify inside the existing path as a control before broadening the path or moving the asset. Check for duplicate handlers for that tag.

## Follow-up

If the editor works once the asset has been opened, what two checks would you repeat in a cold packaged build?
