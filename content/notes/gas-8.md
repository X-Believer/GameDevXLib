---
title: "从 UGDGA_FireGun 追踪开火链路"
subtitle: "玩家按下开火键，先看到枪口动作，随后服务器生成投射物。沿样例找到决定能否继续、何时真正生成、动画与技能何时结束的代码。"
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

先沿 UGDGA_FireGun::ActivateAbility 走。该技能按 Actor 实例化，进入时调用 CommitAbility，并根据 ASC 上的瞄准与移除标签选择腰射或机瞄动画。它创建 UGDAT_PlayMontageAndWaitForEvent，接上淡出、完成、中断、取消和事件回调，再显式调用 ReadyForActivation。样例的提交失败分支少了 return，审查运行状态时要考虑它也会继续走到这段。

开火的权威分支在事件回调里。只有 Owner 有服务端权威且收到精确的 Event.Montage.SpawnProjectile 时，代码才从枪口和相机方向得到变换，在伤害 Spec 写入 Data.Damage，用 SpawnActorDeferred 建立投射物，填好 Spec 与 Range 再 FinishSpawning。投射物 Actor 已开启复制，命中时怎样应用伤害仍要看实际蓝图类及 GE 资源。

最后看收尾。自然淡出和正常结束都绑定 OnCompleted，中断或取消各自走取消路径，Event.Montage.EndAbility 也可以提前结束技能。创建任务时把 bStopWhenAbilityEnds 设为 false，解释了有些自然结束后收枪动画仍在播的情况。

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
