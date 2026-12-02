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

先确定 ASC 属于谁：放在 `PlayerState` 上时，它可能跨 Pawn 的死亡/复活持续存在；更换 Pawn 后，样例在服务器以及收到新 PlayerState 的客户端（包括模拟代理）重新调用 `InitAbilityActorInfo(OwnerActor, AvatarActor)`。只重建表现、输入绑定和 Avatar 相关引用；哪些属性、GE、冷却、技能应保留或清除，要写成明确规则。避免重复授予启动技能和重复应用启动 GE。此项目在 `PossessedBy` 中初始化角色信息、恢复资源、加启动效果和技能，在 `OnRep_PlayerState` 中做客户端初始化和输入绑定；角色基类用标志位避免重复授予。它还通过 `SetTagMapCount(DeadTag, 0)` 清死标签，这需要特别检查标签来源是否可能不止一种。

## 知识点详解

ASC 在 PlayerState 上时，OwnerActor 是 PlayerState，当前供技能执行的 AvatarActor 是被控制的 Hero。服务器 `PossessedBy` 和客户端 `OnRep_PlayerState` 触发时机不同，所以不能只在 `BeginPlay` 初始化；旧 ASC 指向新 Avatar 后，技能中取 Avatar、动画实例和输入绑定才有正确对象。复活策略至少分别定义：哪些启动技能继续存在、哪些持续 GE 清掉、冷却是否继承、Health/Mana/Stamina 是否补满。项目代码当前把 possession 当作生成/复活，并明确注明断线重连需要另外处理；这属于样例假设。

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
