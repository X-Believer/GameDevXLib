---
title: "The listen host hears two stun loops from a single application"
subtitle: "A persistent cue has activation, ongoing and removal events."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation EGameplayEffectReplicationMode::Mixed events will still only fire once"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultGameplayTags.ini · GameplayCue.Shared.Stun", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGameplayTags.ini#L39"}, {"label": "GDPlayerState.cpp · EGameplayEffectReplicationMode::Mixed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L20"}, {"label": "README.md · WhileActive` events will still only fire once", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2320"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-056", "gas-scenario-058", "gas-11"]
interviewScenario: "A single stun sounds doubled for the listen host but normal for a remote player. How do you distinguish duplicate effects, cue callbacks and audio instances?"
---

## Concepts

A persistent cue has activation, ongoing and removal events. A listen host is both server and local player. Count callbacks and live audio components separately.

## Suggested answer

The README identifies stun as an Actor cue and describes a possible double Add/Remove path on a listen host outside Full mode. Record the active effect handle, tag count, cue event, component identity and role on the same target. If one effect starts two sounds, make loop initialization idempotent and release the component owned by that cue instance. Repeat on a dedicated-server client and over two consecutive stuns.

## Follow-up

How would you stop delayed cleanup from the first stun from silencing the second one?
