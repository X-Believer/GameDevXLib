---
title: "基础伤害明明是 12，为什么零护甲靶子掉了 20 血？"
subtitle: "执行计算既能读取捕获的属性大小，又能从同一 Spec 按标签读取 SetByCaller。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation SetSetByCallerMagnitude"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDDamageExecCalculation.cpp · DamageStatics().DamageDef", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L36"}, {"label": "GDDamageExecCalculation.cpp · Spec.GetSetByCallerMagnitude", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L66"}, {"label": "GDGA_FireGun.cpp · SetSetByCallerMagnitude", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L88"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-043", "gas-scenario-045", "gas-9"]
interviewScenario: "策划给伤害 GE 的 Execution 增加了一个贡献 8 点 Damage 的 CalculationModifier，技能照旧传 12。这里是不是同一个字段被覆盖了？"
---

## 知识点

执行计算既能读取捕获的属性大小，又能从同一 Spec 按标签读取 SetByCaller。如何组合两条输入由代码决定。

## 参考回答

在 Execute_Implementation 观察 DamageDef 求值完成的数，再单独观察 Data.Damage。样例显式相加，因此 8+12 得 20；零护甲不再衰减。标签缺失时读取默认 -1，随后只把这一项与零取大，因此缺标签时仍会保留前面的 8。分别只开 GE 输入、只开调用方输入、两者同开，预期为 8、12、20。让设计明确两项是“基础加附加”还是只能留一个来源。

## 追问

按同样的代码，调用方传负数能否用来表示治疗？为什么？
