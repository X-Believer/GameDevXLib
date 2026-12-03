---
title: "Two buffs share a tag. Should the HUD show a stack or two effects?"
subtitle: "Track the ActiveGameplayEffectHandle along with the addition, change in layer count, and removal of these three callbacks."
kind: "源码走读"
group: "GASDocumentation · Unreal Engine 5.3"
categories: ["engine", "gas", "source"]
sourceAuthors: ["Dan Kestranek"]
keywords: "GAS UE5.3 EffectHandle, Number of Layers, Gain, GameplayEffect, ASC"
status: "固定版本源码走读与控制流推演"
sources: [{"label": "Adding, layers, and removing broadcasts", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L41-L74"}, {"label": "Listening Registration and Cleanup", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L6-L39"}]
---

## The same tag can appear on two instances.

The sample receives an effect tag, and in the new callback, it checks whether the asset tag matches the granted tag precisely. Once the match is confirmed, it registers a listener for the layer change on the specific ActiveHandle. The broadcast includes both the tag and the handle. The tag answers "What type of effect is this?", and the handle answers "Which activity instance does this change belong to?". Together, these responses determine how the UI interprets the information.

## Use an event sequence to determine which line should be hidden

The teaching sequence of this archive involves the addition of instance A, the addition of instance B, the change of A's layer count to two, and the removal of instance A. If the product wishes to display instances separately, only instance B should remain at the end; if a total count is desired, the count of instance A should be deleted first before summarizing the remaining instances. The new addition broadcast in the example always provides the difference between the old and new layer counts, 1 or 0. The removal is indicated as 0 or 1, while the actual layer changes are transmitted through dedicated callbacks. Treating the "old value removed from the broadcast" directly as the amount to subtract in the total might not accurately reflect the latest layer count of instance A.

## Separate review from runtime verification

This implementation saves the most recently added handle in a member field, which is used by EndTask to unbind the layer events of the specific instance. When using two handles with the same label, it is necessary to check whether the registration and deregistration processes are symmetric, as well as the impact of the host's destruction on the delegate's lifecycle. It is possible to print the handle for the start, end, and various callbacks. First, confirm whether the stacking strategy will result in two instances, and then check the ledger. This article analyzes the fixed submitted code; it does not describe the UE failure that was reproduced.
