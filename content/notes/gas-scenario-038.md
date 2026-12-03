---
title: "为什么要先填伤害数据，再调用 FinishSpawning？"
subtitle: "延迟生成将分配实例与完成构造分开，提供了初始化实例数据的窗口。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation FGameplayEffectSpecHandle DamageEffectSpecHandle"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · Projectile->FinishSpawning(MuzzleTransform)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L101"}, {"label": "GDProjectile.h · FGameplayEffectSpecHandle DamageEffectSpecHandle", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Characters/GDProjectile.h#L23"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-037", "gas-scenario-039", "gas-9"]
interviewScenario: "重构时有人把给投射物赋值移到了 FinishSpawning 后面。若碰撞体在生成时就与目标重叠，哪些假设需要重新验证？"
---

## 知识点

延迟生成将分配实例与完成构造分开，提供了初始化实例数据的窗口。资产配置错误也可能让这个窗口提前失效。

## 参考回答

原顺序是创建出站 EffectSpec，写入 Data.Damage，再 SpawnActorDeferred，给投射物设置 DamageEffectSpecHandle 与 Range，最后 FinishSpawning。构造脚本或早期游戏逻辑由此有机会读取完整数据。实际蓝图碰撞回调的先后要测，不要仅凭 API 名推断。用枪口与目标重叠的场景记录构造、BeginPlay、第一次命中时句柄有效性。再测试缺少伤害 GE 或 ProjectileClass 的配置，建议在解引用句柄或生成结果前检查并退出。

## 追问

如果一次发射产生多个投射物，哪些每枚独有的数据必须在完成生成前写好？
