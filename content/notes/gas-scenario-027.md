---
title: "为什么给背包里的两把枪挂同类 AttributeSet 仍然串弹？"
subtitle: "属性标识描述的是某个 AttributeSet 类的属性。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::GetGunComponent"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "README.md · concepts-as-design-itemattributes-attributeset", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L38"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::GetGunComponent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L150"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-026", "gas-scenario-028", "gas-9"]
interviewScenario: "扩展评审：两个武器实例各有一份同类 AmmoSet，都加入角色 ASC。通过 GE 修改弹匣时如何判断会写到谁？"
---

## 知识点

属性标识描述的是某个 AttributeSet 类的属性。实例数组装得下两个对象，不等于属性查找能按背包槽指定其中一个。

## 参考回答

选中背包里的第二把枪，只表示玩家选了一个物品实例。GE 要改的是 `AmmoSet` 上的某个属性，README 记录的查找会取第一个同类实例。这就是为什么两把枪都登记在 ASC 里，第二把的费用仍有可能写到第一把。

+给两份 `AmmoSet` 不同的起始弹量，开火时分别记录实际装备的物品和属性被写入的地址。若产品允许同型号武器并存，可以把独立弹匣放在物品实例上，把按弹种共享的储备留在角色属性集。本地开火目前只读角色的枪组件，独立弹匣要另行接入。

## 追问

若设计规则改为每种武器只能带一把，移除物品时还要验证哪类在途更新？
