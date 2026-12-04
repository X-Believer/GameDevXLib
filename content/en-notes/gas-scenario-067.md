---
title: "The debug box surrounds an enemy, but the GAS overlay looks like your own"
subtitle: "The HUD's selected actor, the ASC it exposes, and the data visible on the current client are three separate things."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation NextDebugTarget AGDCharacterBase::GetAbilitySystemComponent"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultGame.ini · bUseDebugTargetFromHud=true", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGame.ini#L14"}, {"label": "README.md · NextDebugTarget", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L3011"}, {"label": "GDCharacterBase.cpp · AGDCharacterBase::GetAbilitySystemComponent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L32"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-066", "gas-scenario-068", "gas-11"]
interviewScenario: "Give two nearby players clearly different health and tags. A tester switches targets and concludes the enemy stopped replicating. How would you verify what the debugger is inspecting?"
---

## Concepts

The HUD's selected actor, the ASC it exposes, and the data visible on the current client are three separate things. A selection marker alone does not identify the source of the overlay's values.

## Suggested answer

Give the two players visibly different health and tags so identical values cannot hide the problem. The sample guide uses `NextDebugTarget` to change targets and `AbilitySystem.Debug.NextCategory` to flip pages. The repository enables `bUseDebugTargetFromHud`, which tells GAS to follow the HUD’s chosen actor. If the target command does nothing, check the GameMode’s HUD class first.

+On each target change, log the selected actor’s name, the ASC it returns and the values in the panel. Repeat with the roles reversed on the other client. Once the ASC is confirmed to belong to the opponent, use the current client’s data visibility to explain anything still missing.

## Follow-up

Why should a screenshot of the overlay include both the PIE world and the selected actor name?
