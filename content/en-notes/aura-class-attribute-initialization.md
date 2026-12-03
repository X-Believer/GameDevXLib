---
title: "How can a warrior and a mage at the same level share one attribute initialization routine?"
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

Two enemies of different classes display the same starting strength at the same level. Before splitting their initialization into two Blueprints, check whether the class lookup chose the same data twice or two different effects happened to evaluate to the same number.

## Where does each class enter the calculation?

The initialization function gets the default record for the current class and takes `PrimaryAttributes` from that record. `SecondaryAttributes` and `VitalAttributes` come from the shared class information asset. It creates each effect spec at the supplied level and applies all three, in that order, to the same Ability System Component (ASC). Class choice varies the primary input while leaving the downstream calculation shared. [Building and applying the three effect specs](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemLibrary.cpp#L69-L93) · [Class defaults in CharacterClassInfo](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/AbilitySystem/Data/CharacterClassInfo.h#L18-L53)

## Change one input at a time

Hold level constant and switch class. Record the selected primary effect class and the resulting primary attributes. Next hold class constant and change only the level. If both classes picked the same effect unexpectedly, inspect the class mapping. If both the chosen effects and their primary results are correct but maximum health is wrong, inspect what the secondary and vital effects read. Applying a dependent effect before its inputs exist can make a correct data asset appear broken.

The *RPG Character Classes* captions locate the data structure in lesson 2 near 05:44, class defaults in lesson 3 near 01:17, and initialization in lesson 5 near 12:52. The files end at 07:27, 04:28 and 22:40. The two comparisons are proposed checks.
