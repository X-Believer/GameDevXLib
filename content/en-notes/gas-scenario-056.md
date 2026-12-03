---
title: "Does raising the hero’s network update frequency fix a lagging health bar?"
subtitle: "Movement comes from the pawn, while a hero’s attributes are associated with its PlayerState."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation NetUpdateFrequency bAlwaysRelevant true UGDAttributeSetBase::GetLifetimeReplicatedProps"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · NetUpdateFrequency = 100.0f", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L30"}, {"label": "GDCharacterBase.cpp · bAlwaysRelevant = true", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L21"}, {"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::GetLifetimeReplicatedProps", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L222"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-055", "gas-scenario-057", "gas-11"]
interviewScenario: "Remote heroes move smoothly under load, but their health bars sometimes trail a hit. Where should you take measurements before tuning an actor?"
---

## Concepts

Movement comes from the pawn, while a hero’s attributes are associated with its PlayerState. Relevancy, scheduling, notification and widget update time all affect what a player sees.

## Suggested answer

This project already sets PlayerState NetUpdateFrequency to 100 and marks the base character always relevant. Identify the same hit when health changes on the server, when the client receives its attribute notification and when the widget changes. Correlate events or align clocks before comparing machines. Vary frequency under identical player count and network conditions only after locating the largest gap. Measure bandwidth too. A configured rate does not guarantee a packet every 10 ms.

## Follow-up

If the attribute notification is timely but the overhead bar is late, what would a frequency change tell you?
