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
interviewScenario: "With UseServerCooldown enabled, the button receives two -1 values just after being pressed and lights up. A later server duration makes it dark again. Which notification distinguishes a cooldown ending from one waiting for confirmation?"
---

## Concepts

A cooldown notification has an event type as well as a duration and time remaining. This sample uses negative placeholders in more than one event. A widget listening to a float alone loses that distinction.

## Suggested answer

Trace OnCooldownBegin and OnCooldownEnd independently. When using server timing with a predicted local effect, Begin sends two -1s while awaiting the authoritative timer. A later Begin path supplies actual values. End comes when the watched tag count reaches zero. The UI can keep the action disabled while pending, show time when available and enable it when End arrives.

On the owning client, with latency, log the event name, tag and both numbers together. Verify that Begin without timing and final tag removal remain distinct even though they can carry the same two values.

## Follow-up

What must you establish about replicated active effects before offering the same countdown on an observing client?
