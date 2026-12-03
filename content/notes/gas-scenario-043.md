---
title: "投射物还在空中，目标临时加甲，该按哪一刻结算？"
subtitle: "Spec 创建、源属性快照和目标当前属性求值属于不同阶段；SetByCaller 则是已经写在具体 Spec 上的数值。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation SetSetByCallerMagnitude"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · SetSetByCallerMagnitude", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L88"}, {"label": "GDDamageExecCalculation.cpp · DEFINE_ATTRIBUTE_CAPTUREDEF(UGDAttributeSetBase, Armor, Target, false)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L24"}, {"label": "GDDamageExecCalculation.cpp · DEFINE_ATTRIBUTE_CAPTUREDEF(UGDAttributeSetBase, Damage, Source, true)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L21"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-042", "gas-scenario-044", "gas-9"]
interviewScenario: "发射时目标没有护甲，命中前获得 100 护甲。假设一发只有 12 点 SetByCaller 伤害，其他修饰均为零，预期扣多少血？"
---

## 知识点

Spec 创建、源属性快照和目标当前属性求值属于不同阶段；SetByCaller 则是已经写在具体 Spec 上的数值。

## 参考回答

FireGun 在创建投射物前把 12 写进该枚投射物携带的 Spec。执行计算的捕获声明把源 Damage 设为快照，把目标 Armor 设为非快照。若命中时应用这份 Spec，且加甲在执行前已经生效，则为 12×100/(100+100)=6。把加甲改放在执行后，其他条件相同则为 12。用服务端的 Spec 创建、加甲生效、执行三处时间戳检查顺序，预先给靶子足够血量。

![出膛值在 Spec 中传递，目标护甲在命中结算时参与计算。](/labs/gas-scenarios/damage-flow.svg)

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L87-L89)。

```cpp
// 开火时把基础数值写进 Spec。目标护甲另由伤害执行计算读取。
// Pass the damage to the Damage Execution Calculation through a SetByCaller value on the GameplayEffectSpec
DamageEffectSpecHandle.Data.Get()->SetSetByCallerMagnitude(FGameplayTag::RequestGameplayTag(FName("Data.Damage")), Damage);
```

## 追问

如果设计要求投射物发出后仍受射手新获得的攻击加成影响，你会调整哪个取值时机？
