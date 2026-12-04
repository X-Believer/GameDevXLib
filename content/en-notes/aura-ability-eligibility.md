---
title: "Why can a skill light up at the required level and still be unavailable to equip?"
subtitle: "Follow the ability spec from reaching a level requirement to spending the first spell point."
kind: "课程对读"
group: "Aura · Spell Menu"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura skill tree Eligible Unlocked LevelRequirement GiveAbility spell points"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Granting newly eligible abilities", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L293-L309"}, {"label": "Spending a point to unlock or level an ability", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L311-L334"}, {"label": "Instructor's commit for lesson 12", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/feb9e6a916ad4f76d42347aeb5bd05ade1b2769f"}, {"label": "Instructor's commit for lesson 14", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/95423339d0ec77d230e2136d4bc4aeb4d5eca8eb"}, {"label": "Instructor's commit for lesson 15", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/c7c1117eff5a070dc26767c3604d784245a77bde"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/d759fa38a0d8b003a24eac91e757534f4c9db4ef"}]
---

At level six a dim spell icon lights up, but Equip is still unavailable. The new level lets the player choose whether to learn this spell. Spending the first point records that choice. A single learned/unlearned flag cannot express both moments.

Aura is a top-down RPG sample. Its skill panel lists abilities such as Fire Bolt, while the hotbar shows which abilities have an input slot. An ability spec is a grant record held by the ability system, with a level and runtime tags. Reaching the required character level lets the server create that record and mark it `Eligible`. Spending a point unlocks the ability, and picking a slot equips it. These steps give each symptom a different starting point. If the icon is still gray at level six, trace the same ability tag through the server grant and the client’s `Eligible` update. When the icon has lit up and the hotbar is still unchanged, follow the point-spending and equip actions.

## What does reaching the threshold grant?

Aura scans the ability data and skips entries with an invalid ability tag, an unmet level requirement or an existing spec. For a newly eligible entry it creates a level-one ability spec, adds the Eligible status tag, grants the spec and notifies the client. Running the scan again at the same level will skip the spec it just granted. Opening a menu should therefore never create a second copy through this path. [Granting newly eligible abilities](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L293-L309)

## Check three moments in the same playthrough

Set the requirement to six in test data. At level five, look for the spec. At six, inspect both the spec and its Eligible tag. Spend one point and look for Unlocked. A subsequent point takes the upgrade branch for an already unlocked or equipped ability. If the player can equip on first reaching six, inspect the state behind the button. If the menu still says the spell is available to learn after spending a point, trace the status notification back to the menu. [Spending a point to unlock or level an ability](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L311-L334)

In the English captions for *Spell Menu*, lesson 12 introduces the status terms near 03:55, lesson 14 covers the ability data near 07:56, and lesson 15 implements the eligibility update. The caption files end at 13:32, 12:09 and 12:33 respectively.
