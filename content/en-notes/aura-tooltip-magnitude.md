---
title: "Why does a spell that lists a cost of zero mana still drain mana in combat?"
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

The ability charges mana correctly, yet its tooltip says zero. The tooltip may be reading the intended Gameplay Effect and still be asking a question it cannot answer from level alone.

## What can a static preview evaluate?

`GetManaCost` scans the cost effect's modifiers for Mana. At the first match it tries to evaluate that modifier's magnitude at the supplied level, then stops. The cooldown preview makes a similar static query against the effect's duration magnitude. The result starts at zero, and the helper returns no separate success flag to the UI. When investigating a zero, check whether an effect exists, whether the search found a Mana modifier, and whether the calculation supports static evaluation at all. [Evaluating static magnitudes in the cost and cooldown effects](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraGameplayAbility.cpp#L23-L47)

## Why does the tooltip use an absolute value?

An effect can represent a 12-mana cost as a negative change; “costs 12 mana” is the natural amount to show the player. The Fire Bolt description takes the absolute value. Compare two levels of a statically scalable cost, then switch to a cost requiring runtime context. Record both the tooltip and the value charged when the effect is applied. A preview for that second case needs the relevant context or an explicit description of the condition. Reporting “free” would make the fallback zero look like a design promise. [Displaying the current Fire Bolt cost](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraFireBolt.cpp#L8-L36)

In *Spell Menu*, see lesson 25 near 04:51 for level-specific descriptions (captions through 12:36), and lesson 26 near 13:32 for cost display and cooldown lookup (through 33:40).
