---
title: "A gameplay tag misbehaves only when old servers and new clients mix"
subtitle: "Fast replication uses a shared network mapping for tags and requires the complete tag list to agree."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation the same list of AGDPlayerState::StunTagChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultGameplayTags.ini · FastReplication=True", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGameplayTags.ini#L5"}, {"label": "README.md · the same list of `GameplayTags`", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L425"}, {"label": "GDPlayerState.cpp · AGDPlayerState::StunTagChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L165"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-061", "gas-scenario-063", "gas-11"]
interviewScenario: "Same-build multiplayer tests pass. A client carrying a revised tag dictionary joins the previous dedicated-server build, and the peers disagree about a status. What would you verify first?"
---

## Concepts

Fast replication uses a shared network mapping for tags and requires the complete tag list to agree. Seeing the same tag name in both source trees does not establish that the packaged dictionaries match.

## Suggested answer

The project enables FastReplication and its README requires matching client and server tag lists. Collect build IDs, configurations and loaded dictionaries, then query the same stun state on authority and on the receiver. Compare old/old, new/new and mixed builds to distinguish content incompatibility from packet loss. For a staged rollout, propose a compatibility check at connection time and test packaged build pairs.

## Follow-up

Why would checking only the three CommonlyReplicatedTags entries be insufficient?
