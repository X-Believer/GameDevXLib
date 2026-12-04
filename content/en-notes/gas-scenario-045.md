---
title: "Does 200 armour grant immunity if 100 armour halves damage?"
subtitle: "Armour changes a damage multiplier through its denominator."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation 100 Armor UGDAttributeSetBase::PostGameplayEffectExecute"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDDamageExecCalculation.cpp · 100 / (100 + Armor)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L70"}, {"label": "GDDamageExecCalculation.cpp · Armor = FMath::Max<float>(Armor, 0.0f)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L60"}, {"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::PostGameplayEffectExecute", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L45"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-044", "gas-scenario-046", "gas-9"]
interviewScenario: "A balance sheet treats “half at 100” as a linear decrease. Explain the sample formula with three inputs and distinguish armour from a depletable shield."
---

Treat this as a combat tuning check. Keep the attacker's raw damage constant and change the same target's armor. Observe the damage result and the armor present before the next hit. Those observations distinguish a damage multiplier from a resource consumed by the hit.

Treat this as a combat tuning check. Keep the attacker's raw damage constant and change the same target's armor. Observe the damage result and the armor present before the next hit. Those observations distinguish a damage multiplier from a resource consumed by the hit.

## Concepts

Armour changes a damage multiplier through its denominator. A shield usually represents a pool that can be depleted, with an explicit place in the resolution order.

## Suggested answer

The execution floors negative armour at zero and multiplies by 100 / (100 + Armor). At 12 raw damage, armour of 0, 100, and 200 yields 12, 6, and 4. An additional test at -20 returns 12. The output adds to Damage without reducing Armor. To add a shield pool, first choose whether it absorbs raw or mitigated damage. Test a hit that breaks the shield and measure exactly how much carries into health.

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L70-L70).

```cpp
// The constant 100 sets the scaling curve. Equal armor gains change the reduction ratio by different amounts.
float MitigatedDamage = (UnmitigatedDamage) * (100 / (100 + Armor));
```

## Follow-up

If the balance sheet displays two decimals but the HUD shows whole health points, how would you isolate calculation from presentation rounding?
