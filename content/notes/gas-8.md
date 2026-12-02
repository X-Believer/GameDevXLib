---
title: "从 UGDGA_FireGun 追踪开火链路"
subtitle: "从 UGDGA_FireGun 入口开始，把本项目的开火链路逐步讲清楚，并指出权威边界。"
kind: "面试题"
year: ""
group: "项目追问"
categories: ["engine","gas","source"]
keywords: "GAS UE5.3 服务器权威 投射物"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label":"开火技能","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp"},{"label":"投射物基类","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDProjectile.cpp"},{"label":"自定义 AbilityTask","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp"},{"label":"官方：Ability Tasks","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-tasks-in-unreal-engine?application_version=5.3"}]
related: ["gas-5","gas-10"]
---

## 参考回答

技能按 `InstancedPerActor` 实例化；激活时 `CommitAbility`，按瞄准 Tag 选腰射/机瞄蒙太奇；自定义 `UGDAT_PlayMontageAndWaitForEvent` 监听动画和 Gameplay Event。收到 `Event.Montage.SpawnProjectile` 后，只有服务器按枪口和相机方向计算出生变换，构造携带 `Data.Damage` 的 GE Spec，再 `SpawnActorDeferred` 创建投射物，设置 Spec 与射程后 `FinishSpawning`。正常淡出时 `OnBlendOut` 已绑定技能的 `OnCompleted`，可以在蒙太奇完全播完前结束技能。中断或取消走 `OnCancelled`。`Event.Montage.EndAbility` 也能提前结束，创建 Task 时传入的 `bStopWhenAbilityEnds=false` 允许动画继续播放。`AGDProjectile` 设置 `bReplicates = true` 和投射物运动组件；至于命中时如何应用伤害，要继续检查资源中的蓝图子类/GE 配置，不能从这个 C++ 文件臆断。

## 知识点详解

这道题要按时间顺序讲：技能激活 → Commit → 选择动画 → Task 订阅动画/事件 → 发射事件 → 服务器生成投射物 → 技能结束。自定义 Task 把动画播放和 Gameplay Event 合到一个异步节点；`ReadyForActivation()` 是 C++ 中的显式启动。`SpawnActorDeferred` 允许在 `FinishSpawning` 前把 GE Spec 和 Range 放进 Actor，避免 `BeginPlay` 或蓝图逻辑先于必要数据运行。`bReplicates` 让服务器生成的投射物复制给客户端，但它本身不代表客户端预测生成。镜头与枪口分离是第三人称瞄准常见处理；近墙时应检查枪口到目标的遮挡，防止视觉准星与弹丸碰撞不一致。

项目代码节选（`GDGA_FireGun.cpp`，省略若干构造参数与检查）：

```cpp
FVector Start = Hero->GetGunComponent()->GetSocketLocation(FName("Muzzle")); // 弹丸从枪口出
FVector End = Hero->GetCameraBoom()->GetComponentLocation() +
              Hero->GetFollowCamera()->GetForwardVector() * Range;             // 按相机方向取瞄准点
FRotator Rotation = UKismetMathLibrary::FindLookAtRotation(Start, End);        // 枪口朝向目标点

FGameplayEffectSpecHandle DamageEffectSpecHandle =
    MakeOutgoingGameplayEffectSpec(DamageGameplayEffect, GetAbilityLevel());
DamageEffectSpecHandle.Data.Get()->SetSetByCallerMagnitude(
    FGameplayTag::RequestGameplayTag(FName("Data.Damage")), Damage);           // 本次发射伤害

AGDProjectile* Projectile = GetWorld()->SpawnActorDeferred<AGDProjectile>(
    ProjectileClass, MuzzleTransform, GetOwningActorFromActorInfo(), Hero,
    ESpawnActorCollisionHandlingMethod::AlwaysSpawn);
Projectile->DamageEffectSpecHandle = DamageEffectSpecHandle; // 生成完成前注入数据
Projectile->Range = Range;
Projectile->FinishSpawning(MuzzleTransform);
```

这段只展示“发射”；真实命中回调与 GE 应用需要继续追踪投射物蓝图及资源配置。原代码缺少部分空值保护，第 10 题讨论。

## 追问

为什么枪口作为起点、镜头前方作为瞄准方向？近墙开火时可能出现什么问题？

## 源码与参考

[开火技能](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp)、[投射物基类](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDProjectile.cpp)、[自定义 AbilityTask](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp)。[官方：Ability Tasks](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-tasks-in-unreal-engine?application_version=5.3)。
