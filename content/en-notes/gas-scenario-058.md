---
title: "A late joiner sees a stunned target without its persistent visual"
subtitle: "The instant an effect begins is historical."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation MinimalReplicationGameplayCues AGDMinionCharacter::StunTagChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultGameplayTags.ini · GameplayCue.Shared.Stun", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGameplayTags.ini#L39"}, {"label": "README.md · MinimalReplicationGameplayCues", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2515"}, {"label": "GDMinionCharacter.cpp · AGDMinionCharacter::StunTagChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L81"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-057", "gas-scenario-059", "gas-11"]
interviewScenario: "Join after a timed stun is already active. The target is still impaired, but the new client has no stun loop. How should the visual distinguish an onset from an ongoing state?"
---

## Concepts

The instant an effect begins is historical. Its continued presence is current state. A newly observing client needs a way to reconstruct the loop.

## Suggested answer

Following the documented Actor cue lifecycle, check whether OnActive is limited to a one-shot burst, whether WhileActive can establish the loop on its own and whether OnRemove cleans it up. Record when the client sees the tag, receives the ongoing callback and gains access to the attachment component. Join shortly after application, just before expiration and after expiration. The last case should stay quiet.

## Follow-up

Why would replaying the initial flash alone fail for a player who regains relevancy?
