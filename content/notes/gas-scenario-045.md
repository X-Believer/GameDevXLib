---
title: "100 护甲减半，200 护甲会不会免伤？"
subtitle: "护甲在分母里改变伤害倍率。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation 100 Armor UGDAttributeSetBase::PostGameplayEffectExecute"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDDamageExecCalculation.cpp · 100 / (100 + Armor)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L70"}, {"label": "GDDamageExecCalculation.cpp · Armor = FMath::Max<float>(Armor, 0.0f)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L60"}, {"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::PostGameplayEffectExecute", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L45"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-044", "gas-scenario-046", "gas-9"]
interviewScenario: "平衡表把“每 100 点少一半”理解为线性递减。如何用三组输入解释样例公式，并区分护甲与可消耗护盾？"
---

把这道题当作一次战斗数值验收。先令攻击者每次打出同样的裸伤，只改变同一个目标的护甲。观察本次输出的伤害和下一次开始前的护甲，就能同时看清倍率曲线与可消耗资源的区别。

把这道题当作一次战斗数值验收。先令攻击者每次打出同样的裸伤，只改变同一个目标的护甲。观察本次输出的伤害和下一次开始前的护甲，就能同时看清倍率曲线与可消耗资源的区别。

## 知识点

护甲在分母里改变伤害倍率。护盾通常指一个可以被伤害消耗的资源，采用何种结算顺序要单独定义。

## 参考回答

执行先把负护甲钳到零，再乘 100/(100+Armor)。固定裸伤 12，护甲为 0、100、200 时依次得到 12、6、4。再将护甲设为 -20，结果回到 12。代码输出的是对 Damage 的加法修饰，没有扣减 Armor。若设计要加可消耗护盾，先约定护盾吸收减伤前还是减伤后的数，再通过一次击穿护盾的案例检查溢出到生命的部分。

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L70-L70)。

```cpp
// 100 是公式参数。相同护甲增量在不同起点对减伤比例的影响不同。
float MitigatedDamage = (UnmitigatedDamage) * (100 / (100 + Armor));
```

## 追问

伤害表若显示两位小数而生命 UI 只显示整数，你如何确认偏差是在计算还是显示层？
