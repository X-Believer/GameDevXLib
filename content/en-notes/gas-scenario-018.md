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
interviewScenario: "A client already shows predicted stamina of 80. The server later confirms 80. An engineer wants notifications only when the local number differs because nothing on screen changes. What must be checked?"
---

## Concepts

An unchanged display value and GAS receiving an authoritative attribute update are separate observations. RepNotify passes the previous attribute data back into GAS. Animation policy belongs to the presentation layer.

## Suggested answer

GetLifetimeReplicatedProps declares Stamina with COND_None and REPNOTIFY_Always. OnRep_Stamina passes OldStamina to GAMEPLAYATTRIBUTE_REPNOTIFY. The README calls out confirmations that equal a predicted value. Record property delivery, OnRep and the attribute delegate for both a confirmation at 80 and a correction to 75. Suppress a redundant visual animation based on its displayed delta while keeping the GAS notification path intact.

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
