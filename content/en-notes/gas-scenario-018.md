---
title: "Should stamina run OnRep when prediction and authority both say 80?"
subtitle: "An unchanged display value and GAS receiving an authoritative attribute update are separate observations."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAttributeSetBase::OnRep_Stamina REPNOTIFY_Always"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::OnRep_Stamina", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L288"}, {"label": "GDAttributeSetBase.cpp · DOREPLIFETIME_CONDITION_NOTIFY(UGDAttributeSetBase, Stamina, COND_None, REPNOTIFY_Always)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L232"}, {"label": "README.md · REPNOTIFY_Always", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L730"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-017", "gas-scenario-019", "gas-1"]
interviewScenario: "The client predicts stamina at 80, then receives an authoritative 80. A review proposes running OnRep_Stamina only when the displayed number differs to avoid a duplicate animation. Which part of prediction still needs to be checked?"
---

## Concepts

The HUD can display the same number across separate predicted and authoritative updates. RepNotify hands the network update to GAS. The widget can independently decide whether the display has changed enough to animate.

## Suggested answer

This sample registers Stamina with COND_None and REPNOTIFY_Always. OnRep_Stamina passes the old value to GAMEPLAYATTRIBUTE_REPNOTIFY so the ASC processes the server update. The README calls out notification when a local prediction already produced the same number. Preserve that synchronization, then deduplicate animations at the display layer.

Test a local prediction of 80 followed by a server confirmation of 80, then a correction to 75. Trace field receipt, OnRep, the attribute delegate and UI animation separately. The first can reconcile without an animation and the second should show the correction.

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L288-L291).

```cpp
// Keep the GAS RepNotify macro so the authoritative value enters the ASC reconciliation path.
void UGDAttributeSetBase::OnRep_Stamina(const FGameplayAttributeData& OldStamina)
{
    GAMEPLAYATTRIBUTE_REPNOTIFY(UGDAttributeSetBase, Stamina, OldStamina);
}
```

## Follow-up

Does REPNOTIFY_Always force an unchanged property that was never sent to produce a callback every frame?
