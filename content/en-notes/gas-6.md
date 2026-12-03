---
title: "How do shields, armor and damage resolution fit together?"
subtitle: "Where would you implement shield absorption, armor mitigation, critical hits and life steal?"
kind: "面试题"
year: ""
group: "场景题"
categories: ["engine","gas"]
keywords: "GAS UE5.3 damage execution shield absorption armor mitigation critical hit life steal"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label": "Damage execution calculation", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp"}, {"label": "Target attribute set", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp"}, {"label": "Sample guide to execution calculations", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-ec"}, {"label": "Epic's guide to Gameplay Effects", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-effects-for-the-gameplay-ability-system-in-unreal-engine?application_version=5.3"}]
---

## Interview answer

The sample implements armor mitigation and health loss. Shields, critical hits and life steal are extensions to design. Start with a Gameplay Effect execution calculation for inputs that depend on the attacker, the target, or their tags. Capture the attributes you need and use a `SetByCaller` value for data particular to this attack. Decide when each input should be sampled.

On the target, consume the temporary `Damage` attribute in the attribute set. That gives damage from different sources a common shield and health policy. The server can roll critical hits, resolve damage, then apply a healing effect to the attacker if the outcome qualifies for life steal. Gameplay Cues, animation and events can convey that outcome to players.

## Reading the code

In UE 5.3, execution calculations run for instant effects or on executions of periodic effects. Here the calculation reads target armor and outputs a positive, mitigated amount as an additive modifier to `Damage`. The target consumes this meta attribute in `PostGameplayEffectExecute`.

The executable lines below are excerpts from `GDDamageExecCalculation.cpp`. The commented pseudocode describes the proposed shield extension in the target attribute set.

```cpp
// The target's Armor capture does not take a snapshot.
DEFINE_ATTRIBUTE_CAPTUREDEF(UGDAttributeSetBase, Armor, Target, false);
float MitigatedDamage = UnmitigatedDamage * (100 / (100 + Armor));
if (MitigatedDamage > 0.f) // The sample only emits a Damage modifier for positive results.
{
    OutExecutionOutput.AddOutputModifier(FGameplayModifierEvaluatedData(
        DamageStatics().DamageProperty, EGameplayModOp::Additive, MitigatedDamage));
}

// Proposed target-side pseudocode for consuming meta damage.
// Absorbed = min(Shield, IncomingDamage);
// Shield -= Absorbed;
// Health = clamp(Health - (IncomingDamage - Absorbed), 0, MaxHealth);
// The server can base life steal on ActualHealthLoss.
```

The full calculation first clamps armor to a nonnegative value. With 120 incoming damage and 50 armor, the armor formula produces 80. In the proposed pseudocode `IncomingDamage` is that **post-armor** amount. A 60-point shield absorbs 60, leaving 20 health damage, assuming enough health remains. A design that absorbs 60 raw damage first and applies armor to the remaining 60 instead deals 40 health damage. The same numbers make different promises to the player.

## Follow-up

When is armor read for an attack already in flight? Is life steal based on raw damage, damage after mitigation, or health actually lost? Decide what a dead target or an overkill hit should contribute before choosing a trigger.

## Source code and references

[Damage execution calculation](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp) · [Target attribute set](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp) · [Sample guide to execution calculations](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-ec) · [Epic's guide to Gameplay Effects](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-effects-for-the-gameplay-ability-system-in-unreal-engine?application_version=5.3)
