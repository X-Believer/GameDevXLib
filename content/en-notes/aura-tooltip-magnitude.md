---
title: "Why Does an Ability Tooltip Show \"0 Mana Cost\" When It Actually Drains Mana in Combat?"
subtitle: "A static preview can resolve some effect magnitudes from level alone. A runtime-dependent cost needs more context."
kind: "课程对读"
group: "Aura · Spell Menu"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura FireBolt mana cost cooldown GetStaticMagnitudeIfPossible tooltip rich text"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Evaluating static magnitudes in the cost and cooldown effects", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraGameplayAbility.cpp#L23-L47"}, {"label": "Displaying the current Fire Bolt cost", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraFireBolt.cpp#L8-L36"}, {"label": "Instructor's commit for lesson 25", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/431fa6bcdd6800cf3ef9b35aaefc4abc9e049cc1"}, {"label": "Instructor's commit for lesson 26", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/c52ccdef74fb736f39a5c57e70f01b1319968772"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/d759fa38a0d8b003a24eac91e757534f4c9db4ef"}]
---

An ability is configured properly and deducts the expected amount of mana when cast in combat, yet the UI tooltip stubbornly displays a zero cost. Faced with this mismatch, it is easy to assume the UI is reading from a separate, out-of-sync data table. In practice, however, the tooltip system is often querying the exact Gameplay Effect intended—it is simply asking a question during the UI preview that cannot be answered from the ability's level alone.

<span id="what-can-a-static-preview-evaluate" aria-hidden="true"></span>

## What Can a Static Preview Actually Evaluate?

When gathering numbers for the UI, `GetManaCost` scans the cost effect's modifiers looking for the Mana attribute. Upon hitting the first match, it attempts to evaluate that modifier's magnitude at the supplied ability level and immediately stops scanning; similarly, the cooldown preview performs a static query against the effect's duration magnitude. Because the local result variable starts at zero and the helper function returns no separate success flag to the UI, a failed static evaluation quietly falls back to zero. Consequently, investigating a zero-cost tooltip requires checking three distinct possibilities: whether a cost effect actually exists on the ability, whether the scan located the intended Mana modifier, and whether the modifier's calculation type supports static evaluation at all. [Evaluating static magnitudes in the cost and cooldown effects](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraGameplayAbility.cpp#L23-L47)

<span id="why-does-the-tooltip-use-an-absolute-value" aria-hidden="true"></span>

## Handling Sign Conventions and Runtime Contexts in the UI

Underlying gameplay mechanics and player-facing descriptions express resource deductions differently. A Gameplay Effect typically represents a 12-mana cost as a negative change to the attribute, whereas “costs 12 mana” is the natural phrasing to show the player—which is why the Fire Bolt description takes the absolute value of the evaluated cost. [Displaying the current Fire Bolt cost](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraFireBolt.cpp#L8-L36)

To verify how your cost setup behaves, start by comparing two different levels of a statically scalable cost to confirm the baseline preview works, then switch to a cost configuration that requires runtime context, recording both the tooltip preview and the actual value charged when the effect is applied. If a product requires displaying dynamic costs that depend on runtime state, the preview UI must either be supplied with the relevant context or present an explicit description of the condition, because reporting a fallback zero as “free” makes a technical limitation look like a design promise.

For a closer look at these implementations in the Spell Menu, refer to lesson 25 near 04:51 for level-specific descriptions (with captions running through 12:36) and lesson 26 near 13:32 for cost display and cooldown lookup (through 33:40). Because zero is merely the default fallback returned by the current preview helpers, actual in-combat values for dynamic calculations should always be verified on the effect application side.
