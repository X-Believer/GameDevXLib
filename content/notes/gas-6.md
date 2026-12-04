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

先请策划确认一次击中到底该扣多少血。比如 120 点伤害打中有 50 护甲和 60 护盾的敌人，护甲先算时先减到 80，扣掉护盾后，生命少 20。若让护盾先吞 60 点原始伤害，再给剩下的 60 减伤，生命少 40。先定出这个预期，才知道该把两条规则放在哪。

样例已经把护甲放进伤害 GE 的 Execution Calculation，把暂存的 `Damage` 交给目标属性集消耗。按第一种顺序加护盾，就可以在消费这笔 `Damage` 时先扣盾，再扣血。暴击和吸血同样属于扩展设计，可由服务器决定暴击结果，等受击方算出实际损失后，再按规则给攻击方施加治疗 GE。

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

原函数先把 `Armor` 限制为非负。按伪代码所用的护甲优先规则，记录三笔账就能查出顺序有没有写反：执行计算输出 80，属性集消费 60 点护盾，最终扣 20 点生命（假设生命充足）。要验证吸血口径，再用同一击测试只剩少量生命的目标，检查治疗所读的是实际损血还是理论伤害。

## 追问

护甲是命中时取值还是技能开始时快照？吸血按减伤前、减伤后，还是目标实际损失生命计算？

## 源码与参考

[伤害计算](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp)、[属性集结算](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp)、[README：Execution Calculation](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-ec)。[官方：Gameplay Effects](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-effects-for-the-gameplay-ability-system-in-unreal-engine?application_version=5.3)。
