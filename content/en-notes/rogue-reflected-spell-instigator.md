---
title: "Who gets credit when a reflected spell hits an enemy?"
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

A reflected magic projectile changes direction on screen. The interaction also changes who can be hit next, who gets credit for that damage, and whose action caused the subsequent burn.

## One early return changes the meaning of the contact

An action adds its granted tags to the component when it starts and removes them when it stops. On a valid hit against another actor, the projectile checks the actor's action component for the parry tag. Inside that window it changes flight direction, makes the defender the new `Instigator`, and returns before the ordinary hit path. That contact therefore skips ordinary damage, the burn, and the base impact behavior that destroys the projectile. [Adding and removing action tags](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L8-L36) · [Transferring the projectile instigator on a parry](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMagicProjectile.cpp#L23-L45) · [Normal impact presentation and destruction](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueProjectileBase.cpp#L54-L63)

The next ordinary hit reads the current instigator. The projectile can now hit its original caster and carry the new source into later effects. Simply reversing direction would leave the original caster eligible for the old self-hit exclusion. The project also checks network authority before adding the burn action. Track the source of immediate damage, the ongoing effect and the visual response separately. [Transferring the projectile instigator on a parry](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMagicProjectile.cpp#L23-L45)

## Trace the handoff

Let A cast, B parry during the window, and the projectile return to A. Record the instigator before and after the first contact, whether the projectile survives, and the damage and burn sources on the second contact. Repeat after the parry window ends. Ordinary destruction on the first contact points toward the tag lifetime or early return; a correct trajectory with incorrect credit points toward attribution.

## Where to follow along

Lecture 17, lesson 4 covers attack outcomes at 09:21 and the action component lookup at 11:13. The source links point to Shuyang Xing’s learning commit `be43c84`.
