---
title: "Gameplay Tags 如何描述角色状态"
subtitle: "英雄在准备开火时被眩晕。眩晕由效果维持，期间其他技能可能被停止或无法开始。用这次过程解释 GE、GA 和 Gameplay Tag 怎样分工。"
kind: "面试题"
year: ""
group: "基础概念"
categories: ["engine","gas"]
keywords: "GAS UE5.3 眩晕 标签 阻挡"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label":"开火技能","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp"},{"label":"角色基类","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp"},{"label":"README：Gameplay Tags","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-gt"},{"label":"官方：使用 Gameplay Abilities","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/using-gameplay-abilities-in-unreal-engine?application_version=5.3"}]
---

## 参考回答

先看状态怎么产生。Gameplay Effect（GE）可以在生效期间给角色的能力系统组件 ASC 授予状态标签，例如 State.Debuff.Stun。角色现有的 Gameplay Ability（GA）能否继续，由项目在眩晕出现时筛选需要取消的能力。此后再次按开火键，能力的启动条件会检查 ASC 当前是否仍持有眩晕。这个过程分别经过效果授予、活动能力取消和新激活的资格判断。

标签让几套规则共享同一个可查询的状态。若 A 和 B 两份独立效果都给眩晕，A 结束后 B 仍能维持它。简单的布尔开关要额外记录是谁设的、哪些来源已撤回。使用标签也要明确同步与权威，伤害和能力授予仍各走自己的权威路径。

项目中 `UGDGA_FireGun` 使用 `Ability.Skill.Ability1` 和 `Ability.Skill` 标签，并按 `State.AimDownSights` 选择蒙太奇；角色死亡时取消技能并添加 `State.Dead`。在 UE 5.3 样例中，基类 `UGDGameplayAbility` 的 `ActivationBlockedTags` 包含眩晕，阻止下一次激活。正在运行的技能由另一处逻辑打断。玩家的 `AGDPlayerState::StunTagChanged` 在眩晕计数由零变为正数时调用 `CancelAbilities`，匹配 `Ability` 并排除 `Ability.NotCanceledByStun`。[基类默认标签](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp#L9-L17) · [玩家眩晕回调](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L390-L401)

## 知识点详解

`AbilityTags` 标记“这是什么技能”，`ActivationOwnedTags` 在技能激活期间加到 ASC 上，`ActivationBlockedTags` 则描述“当 ASC 有哪些标签时不能激活”。这些集合语义不同，不能因为名字接近而混用。标签层级使 `Ability.Skill` 一类父标签可组织多个子技能；实际匹配行为要按所用查询 API 的父子匹配规则确认。多个系统可通过标签计数共同影响同一状态，因此解除状态时要考虑来源，不应简单把计数清零。Tag 判断只负责规则表达，GE 或服务器逻辑仍负责权威状态变更。

项目代码节选（`GDGA_FireGun.cpp`）：

```cpp
FGameplayTag Ability1Tag = FGameplayTag::RequestGameplayTag(FName("Ability.Skill.Ability1"));
AbilityTags.AddTag(Ability1Tag);          // 标识这项技能
ActivationOwnedTags.AddTag(Ability1Tag); // 激活期间 ASC 拥有该标签
ActivationBlockedTags.AddTag(
    FGameplayTag::RequestGameplayTag(FName("Ability.Skill"))); // 有该阻挡标签时不能激活

if (GetAbilitySystemComponentFromActorInfo()->HasMatchingGameplayTag(
        FGameplayTag::RequestGameplayTag(FName("State.AimDownSights"))))
{
    MontageToPlay = FireIronsightsMontage; // 示例节选；原条件还排除 Removal 标签
}
```

最后的 `if` 是便于讲解的节选，完整条件还检查 `State.AimDownSights.Removal`；回答项目题必须说出这个附加条件。

## 追问

如果眩晕要打断开火，你会在哪里配置取消/阻挡条件？怎样验证多个来源的眩晕叠加和解除？

## 源码与参考

[开火技能](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp)、[角色基类](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp)、[README：Gameplay Tags](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-gt)。[官方：使用 Gameplay Abilities](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-gameplay-abilities-in-unreal-engine?application_version=5.3)。
