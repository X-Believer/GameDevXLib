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

先记住弹出膛时带走了什么。`FireGun` 把 12 写进投射物携带的 Spec，执行计算把源 `Damage` 声明为快照，目标 `Armor` 则在结算时求值。题目让其他伤害修饰都为零，所以关键就是结算时能不能读到这 100 点护甲。

护甲先于执行生效，结果是 `12 × 100 / (100 + 100) = 6`。把加甲挪到执行之后，同一发应扣 12。给靶子充足的生命值，在服务器分别记录建 Spec、加甲生效和执行伤害的时间。这样即使两次在画面上都像是「命中时加甲」，也能知道哪一步真正改变了结算。

<figure class="archive-figure">
  <img src="../../labs/archive-figures/gas-scenario-043-zh.svg" width="960" height="320" loading="lazy" decoding="async" alt="两条时间线共用开火值 12。加甲先于命中结算时扣 6，晚于结算时扣 12。">
  <figcaption>同一个伤害 Spec，交换加甲和执行的先后。</figcaption>
</figure>

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L87-L89)。

```cpp
// 开火时把基础数值写进 Spec。目标护甲另由伤害执行计算读取。
// Pass the damage to the Damage Execution Calculation through a SetByCaller value on the GameplayEffectSpec
DamageEffectSpecHandle.Data.Get()->SetSetByCallerMagnitude(FGameplayTag::RequestGameplayTag(FName("Data.Damage")), Damage);
```

## 追问

如果设计要求投射物发出后仍受射手新获得的攻击加成影响，你会调整哪个取值时机？
