---
title: "角色复活与 ASC 初始化"
subtitle: "角色死亡后重新生成，旧 ASC 上的技能、冷却和属性还在；你如何设计复活流程？"
kind: "面试题"
year: ""
group: "场景题"
categories: ["engine","gas"]
keywords: "GAS UE5.3 重生 复活"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label":"英雄角色","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp"},{"label":"角色基类","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp"},{"label":"README：ASC 初始化","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-asc-setup"},{"label":"官方：ASC 与 Actor","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-component-and-gameplay-attributes-in-unreal-engine?application_version=5.3"}]
---

## 参考回答

英雄死亡后，先看哪一部分还存在。ASC 挂在 `PlayerState` 上，Pawn 换了，组件可以继续用。服务器在 `PossessedBy` 用原 Owner 和新 Avatar 刷新 `InitAbilityActorInfo`。客户端则在收到 `PlayerState` 后走 `OnRep_PlayerState`，也包括收到它的模拟代理。两个时机会分开到达，所以要在各自拿齐对象时完成绑定。

输入、动画和当前身体的引用要指向新 Pawn。接管时要不要补血，死亡后是否继承冷却，哪些效果和技能留下，则是游戏的重生规则。可以从下方两个入口分别查，确认实际改动符合预期。

## 知识点详解

以死亡后再次接管为例，先在服务器和客户端分别打印 `OwnerActor` 与 `AvatarActor`。Owner 仍应是 `PlayerState`，Avatar 则是当前 Hero。接着核对三个资源复位的时机。样例把 possession 当作出生或重生，注释里另行提到断线重连。若同一个存活英雄也会重新被接管，复用这条路径前要逐项检查哪些状态确实该重置。

项目代码节选（`GDHeroCharacter.cpp` 与 `GDCharacterBase.cpp`）：

```cpp
// 服务器：新 Pawn 被 Controller 控制后，刷新 ASC 的 Owner / Avatar 对应关系。
PS->GetAbilitySystemComponent()->InitAbilityActorInfo(PS, this);
InitializeAttributes();
AbilitySystemComponent->SetTagMapCount(DeadTag, 0); // 样例强制清死亡 Tag
SetHealth(GetMaxHealth());                          // 样例复活时补满血
AddStartupEffects();
AddCharacterAbilities();

// 角色基类的授予入口：仅服务器执行，且有“已授予”保护。
if (GetLocalRole() != ROLE_Authority || !AbilitySystemComponent.IsValid() ||
    AbilitySystemComponent->bCharacterAbilitiesGiven)
{
    return;
}
```

上半段出自服务器 `PossessedBy`。客户端的 `OnRep_PlayerState` 也初始化 ActorInfo 和属性、清除 DeadTag 计数、补满三项资源，并尝试绑定输入。有有效 InputComponent 且尚未绑定时才会实际绑定。死亡时服务器按来源 Pawn 和启动技能列表移除技能，清除授予标志，复活后可重新授予。启动 GE 使用 ASC 上独立的 `bStartupEffectsApplied`，样例的死亡清理没有重置这个标志。[客户端回调](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L268-L322) · [技能移除](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L47-L70) · [启动效果](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L315-L335)

## 追问

玩家断线重连与普通复活是否应重置属性？本项目注释对这个问题作了什么假设？

## 源码与参考

[英雄角色](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp)、[角色基类](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp)、[README：ASC 初始化](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-asc-setup)。[官方：ASC 与 Actor](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-component-and-gameplay-attributes-in-unreal-engine?application_version=5.3)。
