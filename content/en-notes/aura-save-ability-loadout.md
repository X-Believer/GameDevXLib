---
title: "Character Level Restored: Why Is the Action Bar Still Empty?"
subtitle: "Rebuild an ability spec from the saved ability identity, level, input slot and equipped status."
kind: "课程对读"
group: "Aura · Checkpoints"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura GAS checkpoint ability loadout FSavedAbility GameplayTag ability spec input slot"
status: "课程字幕与个人实现对读"
related: ["aura-passive-restore"]
sources: [{"label": "Building the saved ability snapshot", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraCharacter.cpp#L236-L259"}, {"label": "Save record and equality definition", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/Game/LoadScreenSaveGame.h#L55-L81"}, {"label": "Reconstructing an ability spec from the save", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L20-L46"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/9f8ac6a77dc40d6a8787e327fc0abf01c6ff10fb"}, {"label": "Instructor's commit for lesson 11", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/78f19b6ce40621066a7e1cea21c63a8ddc4a0e79"}]
---

Consider two saves containing the same level-two Fireball. One player equipped it in input slot one. The other learned it and left it unequipped. Keeping only the spell and its level would give both players the same loadout after a restart.

Aura’s Ability System Component holds ability specs at runtime. A spec is created when the character is granted an ability. It connects an ability class and level to a record that the project also tags with slot and status information. Distinguish the character’s level, the ability’s own level and the player’s loadout before reading the save path. They appear together in the UI and can be restored at separate times.

<span id="what-choices-can-you-recover-from-a-running-spec" aria-hidden="true"></span>
## Extracting Player Choices from Specs and Watching Uniqueness Rules

Aura clears the ability array it is about to save, then visits the granted abilities. It reads each ability tag and level from the spec, looks up the ability class and type in the data asset, and records the current slot and status. Rebuilding the array matters: a stale equipped state from the previous snapshot is easy to overlook when a player has just removed a spell from the bar. [Building the saved ability snapshot](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraCharacter.cpp#L236-L259)

`FSavedAbility` compares records by an exact ability-tag match, and the array uses `AddUnique`. That fits Aura's one-record-per-ability loadout. If two items can grant independent instances of the same ability at different levels, decide whether your save merges them or records the granting item too. The current equality rule would collapse the two entries. [Save record and equality definition](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/Game/LoadScreenSaveGame.h#L55-L81)

For a fireball, record the ability identity and rank alongside the input slot the player selected. After loading, compare the new spec’s slot tag with the displayed icon. If the character owns a rank-two Fireball and the icon is in the right place but pressing the button does nothing, follow the lookup from input tag to spec. The successful progress restore has already answered a different question.

<span id="will-the-old-key-binding-find-the-new-spec" aria-hidden="true"></span>
## Key Bindings After Re-Granting and Cross-Version Migration

Loading constructs a fresh spec from the saved class and level, then restores the slot and status tags. An active-type spell goes through `GiveAbility`. The previous process's spec handle can disappear while the input tag once again identifies the right ability. Cross-version saves still need a migration strategy for classes and tags that change. [Reconstructing an ability spec from the save](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L20-L46)

Try three saves: level one and unequipped, level two in slot A, and level two moved to B. After restarting, check the level, icon position, and what both keys actually do. Looking for a Fireball icon alone would miss a binding that still uses A.

The Checkpoints captions cover field collection in lesson 10 around 07:19–13:37 (ending at 14:46) and the load entry point in lesson 11 near 13:30 (ending at 29:42).
