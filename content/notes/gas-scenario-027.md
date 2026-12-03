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

README 记录这一方案按类找到首个匹配实例，重复类实例不会提供独立的寻址。先在同一 ASC 展开两个实例和 Spec 指向的对象，分别向两把枪施加同一属性修改，核对实际写入地址。若允许携带重复武器，建议用物品普通字段保存独立弹匣，角色 AttributeSet 仅保存按弹种共享的储备。本地 GD 火力能力只取角色枪组件，这部分需要新实现。

## 追问

若设计规则改为每种武器只能带一把，移除物品时还要验证哪类在途更新？
