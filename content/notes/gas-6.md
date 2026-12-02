---
title: "护盾、护甲与伤害结算"
subtitle: "你要做“护盾先承伤、护甲减伤、暴击、吸血”。会把逻辑分别放在哪里？"
kind: "面试题"
year: ""
group: "场景题"
categories: ["engine","gas"]
keywords: "GAS UE5.3 暴击 吸血"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label":"伤害计算","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp"},{"label":"属性集结算","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp"},{"label":"README：Execution Calculation","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-ec"},{"label":"官方：Gameplay Effects","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-effects-for-the-gameplay-ability-system-in-unreal-engine?application_version=5.3"}]
---

## 参考回答

把需要根据攻击方、受击方属性及标签计算的伤害放进 GE 的 Execution Calculation；用 `SetByCaller` 或捕获属性传本次攻击的输入值，并明确快照时机。把“护盾先吸收、剩余伤害扣生命”的结算放在目标属性集消费 Meta Damage 的路径里，保证各种伤害来源走同一套规则。暴击的随机数和最终结算应由服务器确定；吸血可依据最终实际造成的伤害，给攻击方施加治疗 GE。视听表现交由合适的 Cue、动画或事件处理。当前项目**只实现了护甲公式和生命扣减**，没有护盾、暴击、吸血；这些是扩展设计。

## 知识点详解

UE 5.3 的 Execution Calculation 可用于瞬时 GE 或周期 GE 的执行。本例输出对目标属性的 Modifier，每一次执行都可以计算来源与目标的属性。项目先捕获目标 Armor，算出减伤后的 Damage，再把它输出到 Meta Attribute。目标 AttributeSet 在 `PostGameplayEffectExecute` 消费这个临时值。这样以后加护盾时可在同一结算入口先扣 Shield，再把余量扣 Health。暴击与吸血需要先定义设计口径：随机种子与结果由谁决定、吸血按理论伤害还是实际损血、目标已死亡时如何处理。这些并非现有代码行为。

项目代码节选（`GDDamageExecCalculation.cpp`；下方伪代码为**扩展方案**，不是仓库现有实现）：

```cpp
// 现有实现：目标 Armor 实时捕获，不在 GE Spec 创建时快照。
DEFINE_ATTRIBUTE_CAPTUREDEF(UGDAttributeSetBase, Armor, Target, false);
float MitigatedDamage = UnmitigatedDamage * (100 / (100 + Armor));
if (MitigatedDamage > 0.f) // 原函数仅对正值输出 Damage 修饰。
{
    OutExecutionOutput.AddOutputModifier(FGameplayModifierEvaluatedData(
        DamageStatics().DamageProperty, EGameplayModOp::Additive, MitigatedDamage));
}

// 扩展方案伪代码：应放在目标 AttributeSet 消费 Meta Damage 的逻辑中。
// Absorbed = min(Shield, IncomingDamage);
// Shield -= Absorbed;
// Health = clamp(Health - (IncomingDamage - Absorbed), 0, MaxHealth);
// ActualHealthLoss 可供后续服务器吸血结算使用。
```

公式中的 `Armor` 在原函数里先取非负。伪代码里的 `IncomingDamage` 特指护甲减伤后的数值。按此扩展，120 点输入经 50 点护甲减至 80，再由 60 点护盾吸收，生命损失 20。若策划要求护盾先承受原始值，再对溢出应用护甲，同样的输入会使生命损失 40。应先确定两步的顺序。

## 追问

护甲是命中时取值还是技能开始时快照？吸血按减伤前、减伤后，还是目标实际损失生命计算？

## 源码与参考

[伤害计算](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp)、[属性集结算](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp)、[README：Execution Calculation](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-ec)。[官方：Gameplay Effects](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-effects-for-the-gameplay-ability-system-in-unreal-engine?application_version=5.3)。
