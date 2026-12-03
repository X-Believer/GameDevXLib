---
title: "An observer sees the stun but cannot inspect its remaining duration"
subtitle: "Active effect details, tags and cues, and replicated attributes travel through different mechanisms."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation EGameplayEffectReplicationMode::Mixed EGameplayEffectReplicationMode::Minimal are replicated by their"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · EGameplayEffectReplicationMode::Mixed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L20"}, {"label": "GDMinionCharacter.cpp · EGameplayEffectReplicationMode::Minimal", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L19"}, {"label": "README.md · Attributes` are replicated by their", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L309"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-054", "gas-scenario-056", "gas-11"]
interviewScenario: "The hero's owner can list an active effect, but another client only sees the stun. Inspecting an AI minion produces yet another view. How do you tell replication policy from a broken connection?"
---

## Concepts

Active effect details, tags and cues, and replicated attributes travel through different mechanisms. Ownership determines which effect details a recipient can inspect.

## Suggested answer

Hero PlayerStates use Mixed replication and minions use Minimal. Verify the timed effect on the server, then record active handles, the stun tag and visuals on the owner and observer. An empty observer-side effect list provides no duration. If everyone needs an exact timer, explicitly replicate a server end time and define how extensions, dispels and late joins update it.

![The owner can read more active effect information. Observers can receive shared state.](/labs/gas-scenarios/replication-visibility.svg)

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L19-L21).

```cpp
// Mixed mode can give a remote observer a state tag without the active effect details.
// we won't be told about it by the Server. Attributes, GameplayTags, and GameplayCues will still replicate to us.
AbilitySystemComponent->SetReplicationMode(EGameplayEffectReplicationMode::Mixed);
```

## Follow-up

Would the same explanation cover a missing effect on the hero’s owning client?
