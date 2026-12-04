---
title: "A channel survives stun but cannot restart during the same stun"
subtitle: "AbilityTags classify a running ability for cancellation."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDPlayerState::StunTagChanged AGDMinionCharacter::StunTagChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · AGDPlayerState::StunTagChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L165"}, {"label": "GDGameplayAbility.cpp · ActivationBlockedTags.AddTag", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp#L14"}, {"label": "GDMinionCharacter.cpp · AGDMinionCharacter::StunTagChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L81"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-011", "gas-scenario-013", "gas-1"]
interviewScenario: "A hero is channeling an ability tagged Ability.NotCanceledByStun. It continues after the hero is stunned. The player ends the channel and tries the same ability again before the stun clears, and activation fails. Which two checks produce these results?"
---

## Concepts

Stun can act on two stages of an ability's life. A newly applied stun can trigger cancellation of abilities already running. A stun that is already present can block a later activation. These checks read different tags on different subjects.

## Suggested answer

Follow the positive count branch in PlayerState::StunTagChanged. It selects active abilities tagged Ability and ignores those matching Ability.NotCanceledByStun, so an existing channel can survive. Another press goes through activation again. The base ability's ActivationBlockedTags still contains State.Debuff.Stun. As long as that tag remains owned by the ASC, the new activation is blocked.

Run two tests and log the stun tag on the ASC and the running ability's tags independently. Start before the stun to test interruption. Start during it to test eligibility. If design calls for exemption at both stages, configure each rule and confirm an ordinary ability still responds to stun.

## Follow-up

Which independent callback must you also verify if minions need the same behavior?
