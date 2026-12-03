---
title: "The target gains armour after launch. Which moment determines damage?"
subtitle: "Spec creation, source snapshots, and evaluating current target attributes happen at different stages."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation SetSetByCallerMagnitude"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · SetSetByCallerMagnitude", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L88"}, {"label": "GDDamageExecCalculation.cpp · DEFINE_ATTRIBUTE_CAPTUREDEF(UGDAttributeSetBase, Armor, Target, false)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L24"}, {"label": "GDDamageExecCalculation.cpp · DEFINE_ATTRIBUTE_CAPTUREDEF(UGDAttributeSetBase, Damage, Source, true)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L21"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-042", "gas-scenario-044", "gas-9"]
interviewScenario: "The target had no armour at launch and gains 100 before impact. One shot carries 12 SetByCaller damage with no other modifiers. What health loss do you expect?"
---

## Concepts

Spec creation, source snapshots, and evaluating current target attributes happen at different stages. A SetByCaller value is already stored on this particular spec.

## Suggested answer

FireGun writes 12 into the spec before passing it to the projectile. The execution declares a snapshot source Damage capture and a non-snapshot target Armor capture. If this spec is applied at impact and the armour gain has taken effect before execution, the result is 12 × 100 / (100 + 100) = 6. Move the armour gain after execution and the same shot deals 12. Timestamp spec creation, armour application, and execution on the server. Give the target enough health to observe the full difference.

![The spec carries damage at launch, while target armor participates when resolving the hit.](/labs/gas-scenarios/damage-flow.svg)

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L87-L89).

```cpp
// Firing writes the base magnitude to the spec. The damage execution captures target armor separately.
// Pass the damage to the Damage Execution Calculation through a SetByCaller value on the GameplayEffectSpec
DamageEffectSpecHandle.Data.Get()->SetSetByCallerMagnitude(FGameplayTag::RequestGameplayTag(FName("Data.Damage")), Damage);
```

## Follow-up

If a new attack buff gained by the shooter in mid-flight should affect this shot, which value would you evaluate later?
