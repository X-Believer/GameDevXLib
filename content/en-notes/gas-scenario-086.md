---
title: "Why did a full dispel subtract only one stack from the HUD?"
subtitle: "Removing an effect is different from decrementing it."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation OnRemoveGameplayEffectCallback"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskEffectStackChanged.cpp · OnRemoveGameplayEffectCallback", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L19"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-085", "gas-scenario-087", "gas-7"]
interviewScenario: "A protection effect has three stacks. Removing the whole effect produces old=1 and new=0, leaving two phantom stacks in a UI that adds deltas. Where is the mismatch?"
---

## Concepts

Removing an effect is different from decrementing it. In the sample the old value of the removal broadcast is a convention rather than a measured count for every effect.

## Suggested answer

OnRemoveGameplayEffectCallback reads tags and broadcasts 0 and 1 directly. Remove that handle’s entire contribution from the view model or read the active list again. Test three stacks on one handle and two on another. Removing the first should leave precisely two. If analytics need the previous true value, record it separately from the display event.

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L57-L62).

```cpp
// Effect removal is its own notification. Interpret it with the old count instead of assuming unit decrements.
void UAsyncTaskEffectStackChanged::OnRemoveGameplayEffectCallback(const FActiveGameplayEffect & EffectRemoved)
{
    FGameplayTagContainer AssetTags;
    EffectRemoved.Spec.GetAllAssetTags(AssetTags);

    FGameplayTagContainer GrantedTags;
```

## Follow-up

Which event types should distinguish capped applications, single-stack decay, and full removal?
