---
title: "直接给 Health 减 10，为何有掉血却没有受击动作？"
subtitle: "Damage 是一次结算用的中间属性。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation const float LocalDamageDone"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · const float LocalDamageDone = GetDamage()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L109"}, {"label": "GDAttributeSetBase.cpp · SetDamage(0.f)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L110"}, {"label": "GDAttributeSetBase.cpp · Data.EvaluatedData.Attribute == GetHealthAttribute()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L204"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-045", "gas-scenario-047", "gas-9"]
interviewScenario: "关卡陷阱用瞬时 GE 给 Health 加 -10，血条下降了，但少了武器命中时出现的反馈。怎样沿属性结算找出差异？"
---

## 知识点

Damage 是一次结算用的中间属性。对 Health 的直接修饰与通过 Damage 写入的伤害，会走属性集回调中的不同分支。

## 参考回答

先查看 Data.EvaluatedData.Attribute。如果是 Damage，回调把累计值保存到 LocalDamageDone，清零 Damage，随后对正伤害扣减并钳制 Health，检查受击方向、伤害数字与击杀奖励。直接修改 Health 则只经过该回调的生命钳制分支；其他监听生命变化的系统仍可能响应。用同一活靶分别执行两种 -10 等价扣血，分别观察属性、动作、数字和来源信息，再决定陷阱是否应复用伤害流程。

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L109-L112)。

```cpp
// 读出并清空中间属性。直接修改 Health 的 GE 不会进入这个分支。
const float LocalDamageDone = GetDamage();
SetDamage(0.f);

if (LocalDamageDone > 0.0f)
```

## 追问

若毒雾应当正常扣血和记击杀、却不希望每跳都播放硬直，你会把可配置条件放在哪里？
