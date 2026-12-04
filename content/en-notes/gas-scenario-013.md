---
title: "Why does adding a second stun source produce no second cancellation?"
subtitle: "Tag presence answers whether an action is eligible."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation EGameplayTagEventType::NewOrRemoved AGDPlayerState::StunTagChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · EGameplayTagEventType::NewOrRemoved", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L165"}, {"label": "GDPlayerState.cpp · AGDPlayerState::StunTagChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L165"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-012", "gas-scenario-014", "gas-1"]
interviewScenario: "A hero is already stunned when another enemy applies an independent gameplay effect granting the same stun tag. The icon stays on and the cancellation callback only ran at first. How would you play a visual for each application?"
---

## Concepts

A Gameplay Tag count can have several sources. Whether the hero is stunned follows the transition into and out of a positive count. A visual for each hit also needs an observable application event.

## Suggested answer

The PlayerState subscribes with NewOrRemoved, and StunTagChanged cancels abilities when the new count is positive. A second effect takes the count from 1 to 2 without changing tag presence, so this subscription skips it. Choose effect application or any-count-change events for the visual. If stacks of one effect must be distinguished, use its active effect handle and stack notifications.

Apply two independent effects, then remove them separately. Log the 0→1→2→1→0 count, callbacks and visual plays. The state should only clear when the last source is gone.

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L165-L165).

```cpp
// NewOrRemoved reports presence transitions, rather than every count change.
AbilitySystemComponent->RegisterGameplayTagEvent(FGameplayTag::RequestGameplayTag(FName("State.Debuff.Stun")), EGameplayTagEventType::NewOrRemoved).AddUObject(this, &AGDPlayerState::StunTagChanged);
```

## Follow-up

Should adding one stack to an existing effect look the same as receiving a second independent effect?
