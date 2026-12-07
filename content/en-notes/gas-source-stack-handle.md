---
title: "Two Buffs Share One Tag: Should the HUD Show One Stack or Two Effects?"
subtitle: "Track the ActiveGameplayEffectHandle along with the addition, change in layer count, and removal of these three callbacks."
kind: "源码走读"
group: "GASDocumentation · Unreal Engine 5.3"
categories: ["engine", "gas", "source"]
sourceAuthors: ["Dan Kestranek"]
keywords: "GAS UE5.3 EffectHandle, Number of Layers, Gain, GameplayEffect, ASC"
status: "固定版本源码走读与控制流推演"
sources: [{"label": "Adding, layers, and removing broadcasts", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L41-L74"}, {"label": "Listening Registration and Cleanup", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L6-L39"}]
---

When a character sequentially receives two buff effects carrying the same Gameplay Tag, should the HUD split them into two separate rows or merge them into a single combined stack counter? When implementing asynchronous listeners on top of Unreal Engine's Gameplay Ability System (GAS), subscribing solely to a tag at the UI layer is often insufficient to distinguish concurrent instances—each effect's lifecycle must be tracked alongside its handle.

<span id="the-same-tag-can-appear-on-two-instances" aria-hidden="true"></span>

## Tag Categorization and Handle-Based Row Lookup

In the sample architecture, the HUD subscribes to a single target effect tag on the underlying async task, while the two buffs in the scenario (instances A and B) share that exact tag. Whenever a new effect is applied and fires the add callback, the sample searches the effect's asset tags and granted tags for an exact match. Once matched, it extracts that specific instance's `ActiveHandle` and binds a stack-change listener directly to it. Because the HUD receives both parameters on every notification, the tag identifies which effect category the update belongs to, while the handle pinpoints the exact row that needs updating.

<span id="use-an-event-sequence-to-determine-which-line-should-be-hidden" aria-hidden="true"></span>

## Tracking Instance Removal and Stack Transitions via Event Sequences

To verify how the UI should update under concurrent instances, consider a concrete sequence of events: first add buff A, then add buff B, next raise A from one stack to two stacks, and finally remove A.

*   **Per-instance row layout:** Once A is removed, the HUD should drop A's row and leave only B visible.
*   **Combined counter layout:** The system must delete A's underlying record before recomputing the total stack count across remaining active entries.

Pay close attention to the payload semantics of each callback: the sample's add callback always reports a fixed transition from 0 to 1, and its remove callback always reports a fixed transition from 1 to 0. All actual intermediate stack changes reach the HUD exclusively through the dedicated stack-change callback. Consequently, when A is removed, you cannot rely on the `1` reported in the removal notice to infer how many stacks A held right before expiring—its final stack count of 2 was already delivered by the preceding stack callback.

<span id="separate-review-from-runtime-verification" aria-hidden="true"></span>

## Separating Code Review from Runtime Verification

Reviewing the pinned source code highlights an important teardown detail: when the listener finishes and executes `EndTask`, the cleanup routine reads only the single most recent handle stored in its member field to unbind the stack listener.

If your effect policy permits instances A and B with the same tag to coexist simultaneously, the pinned commit suggests running two separate runtime checks to trace delegate behavior:

1.  **Log handles across lifecycle events:** Print the active handle values at every listener registration, unbinding, and callback dispatch site to verify where each concurrent subscription goes and whether both are cleanly released.
2.  **Test host destruction:** Run an isolated test case where the owning host is destroyed while effects are active to observe how the underlying delegates are terminated during teardown.
