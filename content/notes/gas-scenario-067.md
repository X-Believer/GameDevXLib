---
title: "调试框已选中敌人，GAS 面板为何还像是在显示自己？"
subtitle: "调试 HUD 的当前对象、该对象返回的 ASC 和这台客户机可见的数据范围是三层。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation NextDebugTarget AGDCharacterBase::GetAbilitySystemComponent"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultGame.ini · bUseDebugTargetFromHud=true", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGame.ini#L14"}, {"label": "README.md · NextDebugTarget", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L3011"}, {"label": "GDCharacterBase.cpp · AGDCharacterBase::GetAbilitySystemComponent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L32"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-066", "gas-scenario-068", "gas-11"]
interviewScenario: "两名玩家相互靠近，其中一人的生命和状态特意设为不同。调试人员切换目标后仍以为敌人的数值没有同步。怎样检验调试工具观察的是谁？"
---

## 知识点

调试 HUD 的当前对象、该对象返回的 ASC 和这台客户机可见的数据范围是三层。选中框本身不能证明面板使用了同一对象。

## 参考回答

README 说明 NextDebugTarget 切换对象，AbilitySystem.Debug.NextCategory 只翻页，GAS 跟随 HUD 选择依赖 bUseDebugTargetFromHud。仓库配置已经启用它。先用明显不同的生命和标签做哨兵值，同时打印所选角色名与 GetAbilitySystemComponent() 返回的对象，再分别在两台客户机复验。若连命令都不可用，检查 GameMode 的 HUD 类，再继续查属性复制。

## 追问

两个人都截同一帧的调试面板，为什么截图上还要记下运行世界和所选角色名？
