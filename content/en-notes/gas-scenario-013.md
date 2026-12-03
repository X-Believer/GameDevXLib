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
interviewScenario: "Apply two independent effects granting the same stun tag, then remove them one at a time. A designer wants a visual for every contribution. Can the existing cancellation callback drive it directly?"
---

## Concepts

Tag presence answers whether an action is eligible. The tag count, the lifetime of an individual effect and the stack count on one effect describe different events.

## Suggested answer

Check that PlayerState registers NewOrRemoved in BeginPlay and that StunTagChanged issues cancellation only for a positive count. Track two separate effects through 0→1→2→1→0. This subscription observes the first contribution appearing and the final one disappearing. To present each contribution, choose an effect or count notification suited to that quantity and keep the final-source check for clearing the stun.

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L165-L165).

```cpp
// NewOrRemoved reports presence transitions, rather than every count change.
AbilitySystemComponent->RegisterGameplayTagEvent(FGameplayTag::RequestGameplayTag(FName("State.Debuff.Stun")), EGameplayTagEventType::NewOrRemoved).AddUObject(this, &AGDPlayerState::StunTagChanged);
```

## Follow-up

Should adding one stack to an existing effect look the same as receiving a second independent effect?
