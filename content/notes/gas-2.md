---
title: "属性基础值与当前值"
subtitle: "Attribute 的 BaseValue 和 CurrentValue 有何区别？PreAttributeChange 与 PostGameplayEffectExecute 应各处理什么？"
kind: "面试题"
year: ""
group: "基础概念"
categories: ["engine","gas"]
keywords: "GAS UE5.3 PostGameplayEffectExecute PreAttributeChange"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label":"属性集实现","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp"},{"label":"README：属性值","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-a-value"},{"label":"README：Meta Attribute","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-a-meta"},{"label":"官方：Attributes 与 Attribute Sets","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-attributes-and-attribute-sets-for-the-gameplay-ability-system-in-unreal-engine?application_version=5.3"}]
---

## 参考回答

BaseValue 是属性的基础值；CurrentValue 是叠加当前有效修饰后的使用值。持续性加速可改变当前计算结果，Instant GE 通常改基础值。`PreAttributeChange` 适合约束即将呈现的值，例如本项目把 `MoveSpeed` 限在 150～1000，并在最大生命值变化时按比例调整当前生命值；它并不能代替对所有写入路径的校验。`PostGameplayEffectExecute` 用来处理 GE 执行后的结果：本项目读取临时 `Damage` 属性，将它清零，再扣 `Health` 并钳制到 `[0, MaxHealth]`。

## 知识点详解

`FGameplayAttributeData` 同时维护 BaseValue 和 CurrentValue。无周期的持续修饰可以在生效期间改变 CurrentValue。瞬时 GE 的执行和周期 GE 的每次执行都可能修改 BaseValue。`PreAttributeChange` 在值即将变化时触发，常用于当前值钳制或关联属性调整；`PostGameplayEffectExecute` 在 GE 执行并修改基础值后触发。仅添加或移除一个持续加速修饰，不会因 CurrentValue 改变而调用它。`Damage` 是本项目的“计算中转站”，不是长期生命状态；其头文件没有 `ReplicatedUsing`，而 `Health` 有 `OnRep_Health`。复制后的 `GAMEPLAYATTRIBUTE_REPNOTIFY` 还用于让 ASC 内部聚合器及变化回调得到正确更新。

项目代码节选（`GDAttributeSetBase.cpp`，仅保留相关分支）：

```cpp
if (Attribute == GetMaxHealthAttribute())
{
    // 最大生命值变化时，项目通过辅助函数维持原有生命百分比。
    AdjustAttributeForMaxChange(Health, MaxHealth, NewValue, GetHealthAttribute());
}
else if (Attribute == GetMoveSpeedAttribute())
{
    NewValue = FMath::Clamp<float>(NewValue, 150, 1000); // 限制显示/使用的移动速度
}

// 以下是另一个回调 PostGameplayEffectExecute 中处理 Damage 的分支。
const float LocalDamageDone = GetDamage();
SetDamage(0.f); // 先消费临时值，零值或负值不会沿这条路径治疗目标。
if (LocalDamageDone > 0.0f)
{
    // 省略目标状态记录及后续表现。
    const float NewHealth = GetHealth() - LocalDamageDone;
    SetHealth(FMath::Clamp(NewHealth, 0.0f, GetMaxHealth()));
}
```

原函数先记录目标此前是否存活，更新 Health 后再用该记录决定是否处理受击表现和奖励。若最大生命从 100 增到 200 且原生命为 50，按此项目的比例调整意图应到 100；面试时还应说明最大值为 0、属性来源不同等边界条件。

## 追问

为什么 `Damage` 可以是非持久的 Meta Attribute，而 `Health` 要同步？最大生命值从 100 变 200 时，原来 50 点生命值在本项目中会怎样？

## 源码与参考

[属性集实现](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp)、[README：属性值](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-a-value)、[README：Meta Attribute](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-a-meta)。[官方：Attributes 与 Attribute Sets](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-attributes-and-attribute-sets-for-the-gameplay-ability-system-in-unreal-engine?application_version=5.3)。
