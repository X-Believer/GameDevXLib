---
title: "Why Can Same-Level Warriors and Mages Share One Attribute Initialization Flow?"
subtitle: "Class-specific primary attributes feed shared secondary and vital attribute effects in a defined order."
kind: "课程对读"
group: "Aura · RPG Character Classes"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura GAS CharacterClassInfo primary secondary vital attributes initialization Gameplay Effect level"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Building and applying the three effect specs", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemLibrary.cpp#L69-L93"}, {"label": "Class defaults in CharacterClassInfo", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/AbilitySystem/Data/CharacterClassInfo.h#L18-L53"}, {"label": "Instructor's commit for lesson 2", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/16c72c3fe0a00d3ce1712583252102bd09bde94d"}, {"label": "Instructor's commit for lesson 3", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/773288d87a84a49e17100fbd25dc0d4eb82c7703"}, {"label": "Instructor's commit for lesson 5", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/29f571c3e5a11e6d131511ed4a1998ba0d5a10c0"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/bb54da9c3c6966204b700e85357671700ea450c7"}]
---

When two enemies of the same level but different classes appear in a level and both display the same starting strength, it is tempting to assume the initialization flow is misbehaving or to split the setup into separate Blueprints per class. Before duplicating logic across classes, it helps to check whether the lookup returned the same class data twice or two distinct configurations happened to evaluate to the same number. Keeping class variation isolated at the lookup boundary lets the rest of the setup stay unified.

<span id="where-does-each-class-enter-the-calculation" aria-hidden="true"></span>
## Isolate Class Choice at Primary Input and Share Downstream Application

In one personal implementation, the initialization function fetches the default record for the current class and takes `PrimaryAttributes` from that record to build the primary effect spec. It then pulls `SecondaryAttributes` and `VitalAttributes` from the shared class information asset, creates each effect spec at the supplied level, and applies all three specs in order to the same Ability System Component (ASC). That structure concentrates class differences in the initial primary lookup while allowing downstream calculations to run through a common sequence. [Building and applying the three effect specs](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemLibrary.cpp#L69-L93) · [Class defaults in CharacterClassInfo](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/AbilitySystem/Data/CharacterClassInfo.h#L18-L53)

<span id="change-one-input-at-a-time" aria-hidden="true"></span>
## Narrow Down Mappings and Input Order with Two Controlled Checks

When a stat or maximum health looks off, testing one change at a time helps separate lookup mistakes from downstream or ordering issues. First, hold level constant and switch class while recording both the selected primary effect class and the resulting primary attributes; next, hold class constant and change only the level to see how the same effect evaluates across levels. If both classes pick the same effect class right away, inspect the class mapping; if the chosen effects and primary results look right but maximum health is wrong, check what the secondary and vital effects read, keeping in mind that applying a dependent effect before its inputs exist can make a valid data asset look broken. In the RPG Character Classes captions, the data structure appears in lesson 2 near 05:44, class defaults in lesson 3 near 01:17, and initialization in lesson 5 near 12:52 (with files ending at 07:27, 04:28, and 22:40), and these two comparisons are proposed checks.
