---
title: "属性基础值与当前值"
subtitle: "同一个角色的速度属性从 600 临时变成 750，效果结束后又回到 600。怎样用这三次读数解释 BaseValue、CurrentValue 与属性回调？"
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

假设没有其他修饰，角色的 MoveSpeed 基础值是 600。给他一份非周期、持续性的 +150 加速效果，有效期间读取的 CurrentValue 是 750，BaseValue 仍是 600。效果结束、贡献撤掉以后，CurrentValue 回到 600。换成一次瞬时 +150 的效果，执行时修改的是基础值。

接下来按修改路径找回调。样例在 PreAttributeChange 把即将呈现的 MoveSpeed 限在 150 到 1000，并在 MaxHealth 改变时处理保持血量比例。真正执行了一次伤害 GE 时，PostGameplayEffectExecute 消费临时 Damage、清零，再扣 Health 并把它钳在有效范围。审查某个写入时，先弄清它来自执行还是活动修饰的聚合，再确认有无对应的约束。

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
