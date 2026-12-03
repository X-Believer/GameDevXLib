---
title: "Why does a 12-damage shot take 20 health from an unarmoured target?"
subtitle: "An execution can evaluate a captured magnitude and look up a tagged SetByCaller on the same spec."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation SetSetByCallerMagnitude"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDDamageExecCalculation.cpp · DamageStatics().DamageDef", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L36"}, {"label": "GDDamageExecCalculation.cpp · Spec.GetSetByCallerMagnitude", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L66"}, {"label": "GDGA_FireGun.cpp · SetSetByCallerMagnitude", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L88"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-043", "gas-scenario-045", "gas-9"]
interviewScenario: "A designer adds an execution CalculationModifier contributing 8 Damage. The ability still passes 12. Is one value overwriting the other?"
---

## Concepts

An execution can evaluate a captured magnitude and look up a tagged SetByCaller on the same spec. Their combination is explicit code.

## Suggested answer

Inspect Damage immediately after the DamageDef capture evaluation, then inspect Data.Damage separately. The execution adds the two, giving 8 + 12 = 20. Zero armour leaves that unchanged. A missing tag returns the supplied default of -1, which is clamped to zero for that term, leaving the captured 8 intact. Enable only the GE contribution, only the caller contribution, and then both. Expect 8, 12, and 20. Agree with design whether these are base plus bonus or two competing sources for the same number.

## Follow-up

Could a negative caller value represent healing in this calculation? Explain the result.
