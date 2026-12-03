---
title: "Why does a minus-one cooldown start still need a disabled button?"
subtitle: "The event channel carries semantics as well as its values."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UAsyncTaskCooldownChanged::OnActiveGameplayEffectAddedCallback UAsyncTaskCooldownChanged::CooldownTagChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskCooldownChanged.cpp · UAsyncTaskCooldownChanged::OnActiveGameplayEffectAddedCallback", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L19"}, {"label": "AsyncTaskCooldownChanged.cpp · UAsyncTaskCooldownChanged::CooldownTagChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L26"}, {"label": "README.md · concepts-ge-cooldown-listen", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L70"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-015", "gas-scenario-017", "gas-1"]
interviewScenario: "A UI rewrite interprets any duration of -1 as the end of cooldown. With UseServerCooldown enabled the owner’s button lights up immediately and darkens again when server data arrives. Which notification was misread?"
---

## Concepts

The event channel carries semantics as well as its values. A negative duration can mark a wait for authoritative timing and can also accompany an end notification. A float alone cannot represent those states.

## Suggested answer

Log OnCooldownBegin and OnCooldownEnd separately on the owner. When server timing is requested and the node sees a locally predicted effect, it broadcasts two -1 values on Begin, allowing a pending state. A corrective effect can trigger a later Begin with the measured duration. End comes from the monitored tag count reaching zero and also carries two -1 values. Drive the UI using the event type and pending state, then test predicted start, authoritative timing and final removal separately.

## Follow-up

What must you establish about replicated active effects before offering the same countdown on an observing client?
