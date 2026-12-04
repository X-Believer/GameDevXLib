---
title: "What is the difference between an attribute's base and current values?"
subtitle: "A character’s speed attribute rises from 600 to 750 temporarily and returns to 600 when the effect expires. Use those readings to explain BaseValue, CurrentValue and attribute callbacks."
kind: "面试题"
year: ""
group: "基础概念"
categories: ["engine","gas"]
keywords: "GAS UE5.3 BaseValue CurrentValue PreAttributeChange PostGameplayEffectExecute meta attribute replication"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label": "Project attribute set", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp"}, {"label": "Sample guide to attribute values", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-a-value"}, {"label": "Sample guide to meta attributes", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-a-meta"}, {"label": "Epic's guide to Gameplay Attributes and Attribute Sets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-attributes-and-attribute-sets-for-the-gameplay-ability-system-in-unreal-engine?application_version=5.3"}]
---

## Interview answer

Assume the character has a base MoveSpeed of 600 and no other modifiers. A nonperiodic duration effect that adds 150 gives a CurrentValue of 750 while active, with BaseValue still at 600. Removing the effect removes its contribution, so the current value returns to 600. An instant +150 effect instead executes a change to the base.

Follow the write path to find the callback. The sample uses PreAttributeChange to constrain the new MoveSpeed to 150–1000 and to preserve the health fraction on a MaxHealth change. When a damage effect executes, PostGameplayEffectExecute consumes the temporary Damage value, clears it and clamps the resulting Health. Check whether a particular write comes from execution or aggregation, then look for the constraint on that path.

In this sample, `PreAttributeChange` clamps movement speed to 150–1000 and adjusts health when maximum health changes. `PostGameplayEffectExecute` handles the outcome of an executed GE. It consumes the temporary `Damage` value, clears it, and subtracts positive damage from `Health`, clamping the result between zero and `MaxHealth`.

## Reading the code

`FGameplayAttributeData` stores both values. An instant effect and each execution of a periodic effect can modify a base value. Adding or removing an ordinary duration modifier can change the current value without calling `PostGameplayEffectExecute`. This distinction helps you pick the right callback. Clamping the value passed to `PreAttributeChange` leaves other evaluation and write paths to consider.

`Damage` is a meta attribute that carries the result of one calculation. Its declaration has no `ReplicatedUsing` annotation. The lasting outcome, `Health`, has an `OnRep_Health` callback. Calling `GAMEPLAYATTRIBUTE_REPNOTIFY` there keeps the Ability System Component (ASC), its attribute aggregators, and change notifications in step with replication.

These excerpts come from two callbacks in `GDAttributeSetBase.cpp`.

```cpp
if (Attribute == GetMaxHealthAttribute())
{
    // Keep the same health fraction when maximum health changes.
    AdjustAttributeForMaxChange(Health, MaxHealth, NewValue, GetHealthAttribute());
}
else if (Attribute == GetMoveSpeedAttribute())
{
    NewValue = FMath::Clamp<float>(NewValue, 150, 1000); // Clamp the resulting movement speed.
}

// The next excerpt is the Damage branch of PostGameplayEffectExecute.
const float LocalDamageDone = GetDamage();
SetDamage(0.f); // Consume the temporary value. Zero or negative damage does not heal through this path.
if (LocalDamageDone > 0.0f)
{
    // Tracking the target's prior state and playing hit feedback are omitted.
    const float NewHealth = GetHealth() - LocalDamageDone;
    SetHealth(FMath::Clamp(NewHealth, 0.0f, GetMaxHealth()));
}
```

The full damage branch records whether the target was alive before reducing health. It uses that information later for hit feedback and rewards. For the maximum-health branch, try raising the maximum from 100 to 200 while health is 50. Preserving the same fraction gives 100 health. Also inspect the helper's separate path for an old maximum of zero before applying that ratio to other cases.

## Follow-up

Why can `Damage` be temporary while `Health` needs to replicate? Which callback would you inspect if a speed boost ended and the displayed speed did not change?

## Source code and references

[Project attribute set](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp) · [Sample guide to attribute values](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-a-value) · [Sample guide to meta attributes](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-a-meta) · [Epic's guide to Gameplay Attributes and Attribute Sets](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-attributes-and-attribute-sets-for-the-gameplay-ability-system-in-unreal-engine?application_version=5.3)
