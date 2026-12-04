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
interviewScenario: "服务器已给出生的英雄授予冲刺等初始能力。随后在调试菜单把“采集”数组项追加到 CharacterAbilities 并再次调用 AddCharacterAbilities。数组能读到新值，ASC 仍找不到采集。该在发放流程的哪一段取证？"
---

## 知识点

CharacterAbilities 在这个样例里是启动时的配置清单。ASC 维护另外一张运行时列表，条目是每次实际授予的 FGameplayAbilitySpec。能力能不能用要查运行时列表，修改配置不会主动把新条目推过去。

## 参考回答

到 AddCharacterAbilities 入口检查三个条件。即使调用者具备服务器权限、ASC 也有效，bCharacterAbilitiesGiven 已为真时还是会提前返回。这标记在第一次遍历初始清单后置位。采集追加在清单里，却一直没有走到构造 Spec 并授予的那一行。运行时解锁应有独立的授予入口，把技能唯一标识与返回的 Handle 一起保存。

测试时同时记录清单、入口守卫值和 ASC 中同类 Spec 的数量。让第一次生成发一次旧技能，再重复提交两次采集解锁。期望旧技能数量保持不变，采集只有一条授予记录。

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
