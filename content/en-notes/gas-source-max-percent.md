---
title: "How Much Current Health Does This Sample Grant When You Equip a Max-Health Item?"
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

<span id="decide-which-quantity-the-game-should-preserve" aria-hidden="true"></span>

## Start with the Design Rule: What Should Be Preserved?

Suppose a character has 40 current health out of a maximum of 100, and equipping a new piece of gear raises the maximum health to 150. How much current health the character ends up with depends on which quantity the game design chooses to preserve:

*   **Keep the absolute value:** Current health stays at 40, leaving the bar proportionally lower.
*   **Fill the extra capacity:** The 50 points of newly added capacity are added directly to the current pool, bringing current health to 90.
*   **Preserve the old percentage:** Because 40 is 40% of 100, scaling proportionally to the new 150 cap sets current health to 60.

Each of these rules can serve a different gameplay design. GASDocumentation chooses the third approach and routes changes to maximum stamina and maximum mana through the exact same helper function.

<span id="the-modifier-takes-a-delta" aria-hidden="true"></span>

## Watch the Modifier Semantics: The Helper Applies a Delta

Once the target value is determined, the implementation requires careful handling of how that value is applied. When the old maximum is positive, the sample computes a new target from the current value along with the old and new maxima, then subtracts the original current value so it can apply the difference as an additive modifier.

```cpp
const float target = current * newMax / oldMax; // 40 × 150 / 100 = 60
const float delta = target - current;          // Add 20 to the current value.
```

If you mix up the target and the delta and pass 60 directly into the additive modifier, the health bar will still move, but adding 60 to 40 leaves the character at 100 health instead of 60.

Before running that proportional calculation, the helper also guards against nearly equal maxima and an invalid ability system component. When the old maximum is nonpositive, execution takes a separate branch that uses the new maximum directly as the delta. To predict whether initialization completely fills the bar under that branch, you also need to know what the current value happens to be at that exact moment.

<span id="check-the-reverse-change-by-unequipping-the-item" aria-hidden="true"></span>

## Verify the Logic by Unequipping and Testing Edge Cases

Reversing the equipment change gives a quick sanity check on the math. If the character unequips the bonus while sitting at 60/150 to restore the original maximum of 100, the formula yields a new target of 40 and a delta of -20.

Beyond standard equip-and-unequip cycles, you should test three additional edge cases separately: current health is zero, the old maximum is zero, and the two maxima are identical. The two zero-value scenarios carry different meanings and should not be conflated, while identical maxima should simply skip the adjustment altogether.

All of these numbers follow directly from the formula itself. To examine how attributes aggregate alongside temporary effects and observe the actual order of replication, run the project and inspect the behavior at both ends of a network session.
