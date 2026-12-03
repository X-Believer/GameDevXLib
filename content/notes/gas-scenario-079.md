---
title: "远端英雄的头顶条为什么以本地控制器为 Owner？"
subtitle: "观察者的本地视口、Widget 的 Owning Player、被观察角色和 ASC 的 Owner 可是不同对象。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation InitializeFloatingStatusBar"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroCharacter.cpp · InitializeFloatingStatusBar", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L121"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-078", "gas-scenario-080", "gas-7"]
interviewScenario: "第二台客户端能看见对手，但对手头顶条消失。有人把判断改成待显示角色 IsLocallyControlled，结果只剩自己的条。这里该怎么解释？"
---

## 知识点

观察者的本地视口、Widget 的 Owning Player、被观察角色和 ASC 的 Owner 可是不同对象。混用会让远端角色永远无法在本地创建 UI。

## 参考回答

初始化函数先等英雄的 ASC，再取这个 World 的本地控制器创建 Widget，并把 Widget 挂到被观察英雄的组件。先分别记录该世界是否有本地视口、WidgetClass、目标 ASC 有效性，以及 WidgetComponent 是否关联。保留观察者用于创建 UI、目标提供属性的分工。用两客户端从双方验证：两边各能看到对手的条，独服无视口无需创建。

## 追问

本地分屏时，硬编码控制器 0 会漏掉哪一类观察者？
