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

The HUD subscribes to one effect tag, and the two buffs in this example share that tag. When an effect is added, the sample looks for an exact match among its asset and granted tags. It uses the matching effect’s `ActiveHandle` to listen for stack changes. The HUD receives both values, so the tag identifies the category and the handle identifies the row.

## Use an event sequence to determine which line should be hidden

Add A, add B, raise A to two stacks, then remove A. A HUD with one row per instance should leave only B. A combined counter should remove A’s record and recompute its total. The add callback reports a fixed transition from zero to one and the remove callback reports one to zero. Actual intermediate stack changes reach the HUD through their own callback. In this sequence, the last count for A came from the stack callback, not from the removal notice.

## Separate review from runtime verification

At teardown, `EndTask` uses the one most recent handle in its member field to unbind the stack listener. If the effect policy lets A and B coexist, log the handles at registration, unbinding and callback dispatch to see what happens to each subscription. Run a separate check with the host destroyed to trace the delegate lifecycle. These are runtime checks suggested by the pinned source.
