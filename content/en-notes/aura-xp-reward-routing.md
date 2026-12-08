---
title: "When an Enemy Falls, Whose Data Supplies XP and Who Receives It?"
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

Picture the same player defeating two enemies of different levels in turn: the XP earned can differ. If that player then levels up and fights an enemy of the same type and level again, the base reward still comes from the defeated enemy's own configuration. Tracing a single defeat through the source code starts by reading the reward inputs from the fallen target, then follows the attack source to find which character should receive the XP. These checks apply to the lesson's single-source reward path; party sharing calls for a separate policy.

<span id="what-does-each-character-contribute" aria-hidden="true"></span>

## Character Roles and the XP Flow

In the experience and leveling setup, the defeated target and the attack source each supply something distinct. The defeated character provides the data used to determine the reward, while the attack source identifies which character receives that XP. [Looking up the target's reward and sending it to the source](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L324-L337)

During execution, `SendXPEvent` reads the target character's class and level and evaluates that class's XP reward curve using those values. It places the resulting amount into a Gameplay Event payload and sends the event, tagged `IncomingXP`, to the source character. [Evaluating the class and level reward curve](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemLibrary.cpp#L147-L156)

Once the event reaches the recipient, the project's listening ability and effect convert the payload into the temporary `IncomingXP` attribute. Before updating cumulative XP and level, the handler reads that temporary value and clears the slot. Ownership shifts at each stage: the original target supplies the reward data, and the attacker's character receives the event and processes progression. [Consuming incoming XP](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L201-L214)

<span id="vary-each-side-independently" aria-hidden="true"></span>

## Varying Each Side Independently and Locating Details

To spot swapped fields or miswired targets, have the same player trigger rewards from two targets of different classes or levels while logging target class, target level, payload magnitude, and recipient. Under that test, the recipient should stay the same while the reward may change; conversely, when two players separately defeat equivalent targets, the looked-up reward should match while the recipients differ.

When the looked-up reward is right but the HUD never moves, trace the event listener and the consumption of incoming XP before editing the curve. In *Experience and Leveling Up*, lesson 6 covers class reward data near `04:35` (English captions to `16:35`), lesson 7 introduces the meta attribute near `00:53` (English captions to `04:13`), and lesson 9 constructs the event near `04:23` (English captions to `14:39`).
