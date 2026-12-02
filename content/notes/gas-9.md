---
title: "用一次伤害计算追踪属性变化"
subtitle: "面试官给出本项目伤害代码：输入伤害 120、目标 Armor 为 50、当前 Health 为 70，会发生什么？"
kind: "面试题"
year: ""
group: "项目追问"
categories: ["engine","gas","source"]
keywords: "GAS UE5.3 Armor Health 减伤"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label":"伤害计算","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp"},{"label":"属性集结算","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp"},{"label":"README：SetByCaller","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-spec-setbycaller"},{"label":"官方：Gameplay Effects","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-effects-for-the-gameplay-ability-system-in-unreal-engine?application_version=5.3"}]
---

## 参考回答

`UGDDamageExecCalculation` 将捕获的 Damage 与 `Data.Damage` 的非负值相加，Armor 取非负值，然后算 `MitigatedDamage = UnmitigatedDamage × 100 / (100 + Armor)`。若本次输入总伤害确为 120 且没有其他修饰，结果是 80。Execution 把 80 加到目标的临时 `Damage`；`PostGameplayEffectExecute` 读出并清零它，最后把 Health 钳制为 `max(70 − 80, 0) = 0`。实际“击杀奖励”还要满足死亡前存活、存在有效 Source 等条件；不能仅由这三个数字断言一定发奖。

## 知识点详解

捕获定义中的 `Source/Target` 决定从谁取属性，`bSnapshot` 决定是否固定捕获的数值。来源属性启用快照时在创建 Spec 时固定；目标属性即使启用了快照，也要到应用给该目标时才能捕获。[项目文档的四种组合](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-ec)

这里 Source Damage 是快照，Target Armor 不快照，所以投射物飞行时目标护甲变化会影响命中时的计算，而已捕获的来源 Damage 通常不会随之后变化。`SetByCaller` 是这次 Spec 携带的额外数值，不会自动替代捕获值；本例把两者相加。计算例子必须说明“总输入是 120”，否则若捕获 Damage 也有值，就不能把 `Data.Damage=120` 直接当总伤害。Armor=50 时系数是 `100/150`，故 120 → 80；再扣当前 70 血，最终 Health=0，溢出 10 没有继续扣成负数。

项目代码节选（`GDDamageExecCalculation.cpp` 与 `GDAttributeSetBase.cpp`）：

```cpp
DEFINE_ATTRIBUTE_CAPTUREDEF(UGDAttributeSetBase, Damage, Source, true);  // 来源，快照
DEFINE_ATTRIBUTE_CAPTUREDEF(UGDAttributeSetBase, Armor, Target, false);  // 目标，实时

Damage += FMath::Max<float>(Spec.GetSetByCallerMagnitude(
    FGameplayTag::RequestGameplayTag(FName("Data.Damage")), false, -1.0f), 0.0f);
float MitigatedDamage = UnmitigatedDamage * (100 / (100 + Armor)); // 原代码先把 Armor 限为非负

// 进入目标属性集后：
const float LocalDamageDone = GetDamage(); // Meta Damage
SetDamage(0.f);                            // 消费后清零
const float NewHealth = GetHealth() - LocalDamageDone;
SetHealth(FMath::Clamp(NewHealth, 0.0f, GetMaxHealth()));
```

上面是跨文件节选，`UnmitigatedDamage` 的赋值和 `LocalDamageDone > 0` 等原有条件已略去。`GetSetByCallerMagnitude` 缺失时这里给默认 `-1`，再被 `Max(..., 0)` 处理成 0；是否还存在捕获 Damage 需另行检查。

## 追问

`Damage` 捕获设为 Source + snapshot，`Armor` 设为 Target + non-snapshot，对投射物飞行途中属性变化有什么影响？缺少 `Data.Damage` 时默认值如何处理？

## 源码与参考

[伤害计算](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp)、[属性集结算](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp)、[README：SetByCaller](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-spec-setbycaller)。[官方：Gameplay Effects](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-effects-for-the-gameplay-ability-system-in-unreal-engine?application_version=5.3)。
