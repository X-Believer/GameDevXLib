---
title: "Tracing attribute changes through a single damage calculation"
subtitle: "Given 120 total incoming damage, 50 armor and 70 current health, what does the sample actually write?"
kind: "面试题"
year: ""
group: "项目追问"
categories: ["engine","gas","source"]
keywords: "GAS UE5.3 Armor Health Damage Source Target attribute capture snapshot SetByCaller"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label": "Damage execution calculation", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp"}, {"label": "Target attribute set", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp"}, {"label": "Sample guide to SetByCaller", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-spec-setbycaller"}, {"label": "Epic's guide to Gameplay Effects", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-effects-for-the-gameplay-ability-system-in-unreal-engine?application_version=5.3"}]
---

## Interview answer

The damage execution adds the captured source `Damage` to the nonnegative `Data.Damage` supplied on the spec. The question gives **120 as the total**, so with 50 armor the multiplier is `100/150` and the calculation returns `120 × 100 / (100 + 50) = 80`. It outputs 80 to the target's temporary `Damage` attribute. The attribute set reads and clears that value, subtracts it from 70 health and clamps the result to zero.

The remaining 10 points are overkill. The three numbers alone cannot establish whether a kill reward is granted. The later code also considers whether the target was previously alive and whether the appropriate source is available.

## Reading the code

The source/target capture choice identifies whose attribute to evaluate. Snapshotting decides whether it is fixed at capture time. A source snapshot can be taken when the spec is created. Even a snapshotted target attribute must wait until the effect is applied to a particular target. [Source and target capture timing in the sample guide](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-ec)

Here the source damage is snapshotted, while target armor is evaluated without a snapshot. A target that gains armor while the projectile is in flight can therefore reduce the damage when the effect executes. A later change to source damage normally leaves the value already captured on the spec intact. `SetByCaller` supplies an additional value in this sample. If only `Data.Damage=120` were specified and the captured damage were unknown, the total would still be unknown.

These excerpts span the execution calculation and the target attribute set. The assignment to `UnmitigatedDamage` and the positive-damage guard are omitted here.

```cpp
DEFINE_ATTRIBUTE_CAPTUREDEF(UGDAttributeSetBase, Damage, Source, true);  // Snapshot the source attribute.
DEFINE_ATTRIBUTE_CAPTUREDEF(UGDAttributeSetBase, Armor, Target, false);  // Evaluate the target attribute without a snapshot.

Damage += FMath::Max<float>(Spec.GetSetByCallerMagnitude(
    FGameplayTag::RequestGameplayTag(FName("Data.Damage")), false, -1.0f), 0.0f);
float MitigatedDamage = UnmitigatedDamage * (100 / (100 + Armor)); // The full calculation first clamps Armor to zero or above.

// Inside the target attribute set.
const float LocalDamageDone = GetDamage(); // Temporary meta attribute.
SetDamage(0.f);                            // Clear it after reading.
const float NewHealth = GetHealth() - LocalDamageDone;
SetHealth(FMath::Clamp(NewHealth, 0.0f, GetMaxHealth()));
```

If the `Data.Damage` key is missing, this call supplies a default of −1 and the surrounding `Max` turns its contribution into zero. Any captured source damage still contributes. That is a useful test case alongside the 120/50/70 example.

## Follow-up

Which mid-flight changes to the attacker and target should affect this hit? How would you distinguish a missing `SetByCaller` value from a legitimate zero-damage result?

## Source code and references

[Damage execution calculation](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp) · [Target attribute set](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp) · [Sample guide to SetByCaller](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-spec-setbycaller) · [Epic's guide to Gameplay Effects](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-effects-for-the-gameplay-ability-system-in-unreal-engine?application_version=5.3)
