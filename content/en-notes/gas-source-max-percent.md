---
title: Equip a max-health bonus. How much current health does this GAS sample grant?
subtitle: Follow the dispatch in PreAttributeChange through the additive modifier to calculate what preserving a health percentage actually means.
kind: 源码走读
group: GASDocumentation · Unreal Engine 5.3
categories:
- engine
- gas
- source
sourceAuthors:
- Dan Kestranek
keywords: GAS, UE 5.3, AdjustAttributeForMaxChange, maximum health, percentage, attribute modifier
status: 固定版本源码走读与控制流推演
sources:
- label: Dispatch when a maximum changes
  url: https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L20-L43
- label: Calculating the delta for the current value
  url: https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L244-L257
---

## Decide which quantity the game should preserve

Suppose max health rises from 100 to 150 while current health is 40. Keeping the absolute value leaves 40 health. Filling the extra capacity gives 90. Preserving the old percentage gives 60. Each rule can serve a different design. GASDocumentation chooses the third and routes changes to maximum stamina and mana through the same helper.

## The modifier takes a delta

The sample computes a new target from the current value and the old and new maxima. It subtracts the current value, then applies the difference as an additive modifier. Here is the logic expanded for the case where the old maximum is positive.

```cpp
const float target = current * newMax / oldMax; // 40 × 150 / 100 = 60
const float delta = target - current;          // Add 20 to the current value.
```

Mix up the target and the delta and the health bar will still move, but adding 60 to 40 gives 100. The helper also checks for nearly equal maxima and an invalid ability system component. When the old maximum is nonpositive, a separate branch uses the new maximum directly as the delta. To predict whether initialization fills the bar, you also need to know the current value at that moment.

## Check the reverse change by unequipping the item

Unequip the bonus at 60/150 to restore the original maximum of 100. The new target should be 40 and the delta should be -20. Test three more cases separately: current health is zero, the old maximum is zero, and the two maxima are identical. The two zeros have different meanings, while identical maxima should skip the adjustment. These numbers follow from the formula. To examine aggregation with temporary effects and the actual order of replication, observe the project running at both ends of a network session.
