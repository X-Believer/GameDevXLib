---
title: "Why Does a Skill Light Up at the Threshold Without Being Equippable?"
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

Imagine that an unlearned spell lights up in Aura's skill panel when the player reaches level six, although Equip is still disabled. At this point, the server has just created an ability spec—the ability system's record of a grant—and marked it `Eligible`. Reaching eligibility does not mean the spell is learned yet: spending a skill point unlocks the spell, and choosing an input slot puts it on the hotbar.

If the icon stays dark at level six, trace the same ability tag through the server grant and the client's eligibility update. Once the icon lights up, follow what happens when the player spends a point and tries to assign a slot.

<span id="what-does-reaching-the-threshold-grant" aria-hidden="true"></span>
## How the Eligibility Scan Grants a Spec Without Duplicates

Aura scans the ability data and skips entries with an invalid ability tag, an unmet level requirement, or an existing spec. For a newly eligible entry, it creates a level-one ability spec, adds the `Eligible` status tag, grants the spec, and notifies the client.

Running the scan again at the same level will skip the spec it just granted. Opening a menu should therefore never create a second copy through this path. [Granting newly eligible abilities](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L293-L309)

<span id="check-three-moments-in-the-same-playthrough" aria-hidden="true"></span>
## Three Playthrough Checkpoints and Two Mismatch Checks

Set the requirement to six in test data and check three moments in the same playthrough:

* **At level five**: Look for the spec.
* **At level six**: Inspect both the spec and its `Eligible` tag.
* **After spending one point**: Look for `Unlocked`; a subsequent point takes the upgrade branch for an already unlocked or equipped ability. [Spending a point to unlock or level an ability](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L311-L334)

If behavior looks off, trace the specific mismatch. If the player can equip on first reaching six, inspect the state behind the button; if the menu still says the spell is available to learn after spending a point, trace the status notification back to the menu. In the English captions for Spell Menu, lesson 12 introduces the status terms near `03:55` (ending at `13:32`), lesson 14 covers the ability data near `07:56` (ending at `12:09`), and lesson 15 implements the eligibility update (ending at `12:33`).
