---
title: "When an enemy dies, whose stats determine the XP reward and who receives it?"
subtitle: "Use the defeated target to price the XP reward, then follow the event to the character that receives it."
kind: "课程对读"
group: "Aura · Experience and Leveling Up"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura experience reward GameplayEvent IncomingXP source target character class level"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Looking up the target's reward and sending it to the source", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L324-L337"}, {"label": "Evaluating the class and level reward curve", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemLibrary.cpp#L147-L156"}, {"label": "Consuming incoming XP", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L201-L214"}, {"label": "Instructor's commit for lesson 6", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/ce12b0424b93f75c854130754482ace099eb2e66"}, {"label": "Instructor's commit for lesson 7", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/4880f0ff704f3fa4e99bb603b68f1631b880ee27"}, {"label": "Instructor's commit for lesson 9", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/b438affa3175305a866a67cb57b49ed77ed9a3c0"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/18a2b3501cf558f6480d141b33fb8c4fa6ef5d61"}]
---

Have the same player defeat two enemies of different levels and compare the XP they earn. Then level up the player and repeat the fight against the same enemy type and level. The defeated character supplies the data used to calculate the reward. The attack source identifies which character receives that XP.

## What does each character contribute?

`SendXPEvent` reads the target character's class and level and evaluates that class's XP reward curve. It puts the amount in a Gameplay Event payload and sends the event, tagged IncomingXP, to the source character. On the recipient, the listening ability and its effect convert that payload into the temporary `IncomingXP` attribute. The handler reads and clears the temporary value before updating the character's cumulative XP and level. The original target supplies the reward data; the attacker's character receives the event. [Looking up the target's reward and sending it to the source](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L324-L337) · [Evaluating the class and level reward curve](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemLibrary.cpp#L147-L156) · [Consuming incoming XP](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L201-L214)

## Vary each side independently

Have the same player defeat two targets of different classes or levels. Log target class, target level, payload magnitude and recipient. The recipient should stay constant while the reward may change. Next, have two players separately defeat equivalent targets. The lookup should produce the same reward but deliver it to different recipients. If the lookup is correct and the HUD never moves, trace the event listener and the consumption of incoming XP before editing the curve.

In *Experience and Leveling Up*, lesson 6 covers class reward data near 04:35, lesson 7 introduces the meta attribute near 00:53, and lesson 9 constructs the event near 04:23. The English captions end at 16:35, 04:13 and 14:39 respectively. These checks cover the sample's single-source reward path. Party sharing would need its own policy.
