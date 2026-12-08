---
title: "Who Gets Credit When a Reflected Magic Projectile Hits?"
subtitle: "Reflecting a spell transfers its instigator as well as its trajectory. That choice affects the next hit and any burn it grants."
kind: "课程对读"
group: "ActionRoguelike · 动作设计"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "Unreal spell projectile parry gameplay tags Instigator burn damage attribution"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Adding and removing action tags", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L8-L36"}, {"label": "Transferring the projectile instigator on a parry", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMagicProjectile.cpp#L23-L45"}, {"label": "Normal impact presentation and destruction", "url": "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueProjectileBase.cpp#L54-L63"}, {"label": "Tom Looman's public course outline", "url": "https://tomlooman.com/courses/unrealengine-cpp/"}]
---

When a player times a parry to send an incoming magic projectile flying back, the directional flip is only the most visible part of the interaction. Under the hood, that single contact has to answer three gameplay questions: whether the projectile survives the impact, who gets credit if it hits the original caster on the return trip, and whose action triggers the subsequent burn.

<span id="one-early-return-changes-the-meaning-of-the-contact" aria-hidden="true"></span>

## One Early Return Changes Attribution and Survival

The parry state is tied directly to the lifecycle of a character action, which adds its granted tags to the action component upon starting and removes them when it stops. Whenever the projectile registers a valid hit against another actor, it immediately inspects that actor's action component for the parry tag.

If the impact lands inside the active parry window, the projectile bypasses standard combat resolution. Instead, it reverses its flight direction, reassigns the `Instigator` property to the defending character, and returns early before reaching the ordinary hit path. [Adding and removing action tags](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L8-L36) · [Transferring the projectile instigator on a parry](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMagicProjectile.cpp#L23-L45) · [Normal impact presentation and destruction](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueProjectileBase.cpp#L54-L63) Because of that early exit, the deflection skips immediate damage, avoids applying the burn effect, and prevents the base impact logic from destroying the projectile on contact.

On the subsequent ordinary hit, the damage pipeline reads the updated `Instigator`. Reassigning this reference is just as critical as flipping the velocity vector: if the projectile only reversed direction without updating its source, the original caster would still be filtered out by the self-hit exclusion check. With the defender now set as the `Instigator`, the reflected projectile can validly strike its original caster and carry that new attribution into downstream effects. The project also verifies network authority before adding the burn action, so when debugging multi-stage projectiles, it helps to track the source of immediate damage, ongoing effects, and visual responses separately. [Transferring the projectile instigator on a parry](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMagicProjectile.cpp#L23-L45)

<span id="trace-the-handoff" aria-hidden="true"></span>

## Tracing the Handoff in Three Steps

To verify that both the deflection window and ownership transfer work as intended, run a controlled sequence with two characters:

1. Have character A cast the magic projectile, let character B intercept it inside the parry window, and allow the reflected projectile to travel back into character A.
2. Record the `Instigator` value before and after the first contact, verify whether the projectile remains active, and check both the immediate damage and burn sources upon the second contact.
3. Repeat the exact same test after character B's parry window expires to establish a baseline.

When diagnosing issues from these runs, the failure mode points directly to the culprit. If both contacts trigger ordinary impact destruction, the deflection branch was never taken—check the parry tag's active lifetime and the early return condition first. Conversely, if the projectile bounces back along the right trajectory but assigns credit to the wrong actor, inspect the `Instigator` handoff logic.



## Where to Follow Along

For the exact implementation context, refer to Lecture 17, lesson 4, which covers attack outcomes at 09:21 and the action component lookup at 11:13. The corresponding source code is located in Shuyang Xing’s learning commit `be43c84`.
