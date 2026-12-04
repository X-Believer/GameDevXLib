---
title: "把回复生命改为持续加成，满血上限为何要重新审查？"
subtitle: "已执行的效果对基础值的修改，与持续 Modifier 在聚合器里的贡献有不同回调边界。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAttributeSetBase::PostGameplayEffectExecute UGDAttributeSetBase::PreAttributeChange"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::PostGameplayEffectExecute", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L45"}, {"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::PreAttributeChange", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L20"}, {"label": "README.md · concepts-as-postgameplayeffectexecute", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L43"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-018", "gas-scenario-020", "gas-1"]
interviewScenario: "角色 90/100 生命。原治疗效果会瞬时加 30 再钳制。设计把它改成十秒持续、无周期的 Health 加成。十秒内和到期时，该检查哪些值和回调才能判断它仍然符合治疗规则？"
---

## 知识点

GAS 属性有基础值和当前值。瞬时效果可以执行一次基础值修改，非周期持续 Modifier 则参与当前值聚合，移除时撤掉自身贡献。持续时间只规定效果保留多久。

## 参考回答

项目在 PostGameplayEffectExecute 对已执行效果带来的 Health 修改钳制到 MaxHealth。样例的 PreAttributeChange 则覆盖 MaxHealth 等上限属性与 MoveSpeed。让十秒内的临时加成作用到 Health 后，要按新的当前值评估路径审查上限。若产品要每秒治疗，设计相应周期并单独验证。

用 90/100 起始，分别应用瞬时 +30 和非周期持续 +30，记录基础值、当前值、两个回调是否进过，以及到期后的值。观察点能把一次治疗和十秒加成的行为直接比较出来。

## 追问

为什么把持续时间设为十秒本身，并不等价于“每秒执行一次治疗”？
