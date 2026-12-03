---
title: "运行中往初始能力数组追加一项，为何始终没有新 Spec？"
subtitle: "角色配置数组描述要发放的类别，ASC 中的 ActivatableAbilities 才是此刻能用的授予记录。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDCharacterBase::AddCharacterAbilities bCharacterAbilitiesGiven"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · AGDCharacterBase::AddCharacterAbilities", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L274"}, {"label": "GDAbilitySystemComponent.h · bCharacterAbilitiesGiven", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Characters/Abilities/GDAbilitySystemComponent.h#L20"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-003", "gas-scenario-005", "gas-1"]
interviewScenario: "调试菜单在英雄出生后把“采集”追加到 CharacterAbilities，再让服务器重新调用 AddCharacterAbilities。数组内容正确，角色却一直没有采集能力。应如何定位？"
---

## 知识点

角色配置数组描述要发放的类别，ASC 中的 ActivatableAbilities 才是此刻能用的授予记录。改动数组不会自动与运行中的列表做差异同步。

## 参考回答

检查 AddCharacterAbilities 的入口守卫。除了权威和 ASC 有效性，bCharacterAbilitiesGiven 为真也会直接返回；第一次循环后它就置真。分别打印数组内容、进入循环的次数和 ASC 中采集 Spec 的数量。运行时解锁可走独立的单项授予路径并保存 Handle，不要重置标志把整套已有技能再发一遍。

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L277-L280)。

```cpp
// 进入函数时就检查是否已授予，本次新增数组元素可能直接被跳过。
if (GetLocalRole() != ROLE_Authority || !AbilitySystemComponent.IsValid() || AbilitySystemComponent->bCharacterAbilitiesGiven)
{
    return;
}
```

## 追问

在同一网络帧收到两次相同解锁通知时，你会用什么记录判断此次解锁已处理？
