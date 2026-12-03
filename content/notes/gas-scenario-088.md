---
title: "小兵的名字不显示，为什么先查 Widget 蓝图类？"
subtitle: "头顶组件、负责呈现的 Widget 类和最后填入的数据是三层。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDMinionCharacter.cpp · SetCharacterName(CharacterName)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L72"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-087", "gas-scenario-089", "gas-7"]
interviewScenario: "远端客户端能看到小兵，也能看到英雄头顶条。只有小兵漏掉名字，另一个开发分支还把敌人 Widget 资产迁移过。如何排查两个症状？"
---

## 知识点

头顶组件、负责呈现的 Widget 类和最后填入的数据是三层。用硬编码资源路径装载类时，打包或迁移后还需确认目标资产可找到。

## 参考回答

小兵构造里 StaticLoadClass 使用具体内容路径，找不到会记日志。BeginPlay 在本地控制器可用、WidgetClass 有效时创建 Widget 并 SetCharacterName。先检查是否创建并关联了预期类，再让名字 setter 的蓝图打印参数值。对包体客户端复测迁移后的路径与空名字，避免把小兵的 UI 问题当成属性复制失败。

## 追问

如果不同队伍对同一个小兵要看到不同名字，显示层应接哪一份数据？
