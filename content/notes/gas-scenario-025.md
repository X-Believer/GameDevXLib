---
title: "移植旧项目时，要不要在每个 ASC 上补调 InitGlobalData？"
subtitle: "TargetData 的脚本结构缓存属于进程级 GAS 全局数据。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDEngineSubsystem::Initialize"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDEngineSubsystem.cpp · UGDEngineSubsystem::Initialize", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/GDEngineSubsystem.cpp#L7"}, {"label": "GASDocumentation.uproject · \"EngineAssociation\": \"5.3\"", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/GASDocumentation.uproject#L3"}, {"label": "README.md · concepts-asg-initglobaldata", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L116"}, {"label": "GDHeroCharacter.cpp · InitAbilityActorInfo(PS, this)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L88"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-024", "gas-1"]
interviewScenario: "把一份面向 UE 5.2 的 TargetData 教程用到这个工程。项目的 EngineSubsystem 引入了 AbilitySystemGlobals.h，却只调用父类 Initialize。有人由此认定少初始化一次，每创建一个英雄都要手动补调。你会如何核实？"
---

## 知识点

TargetData 的脚本结构缓存属于进程级 GAS 全局数据。InitAbilityActorInfo 建立的是某个 ASC 与 Owner、Avatar 的关系。两者的生命周期和故障症状不同，版本还决定全局初始化由谁触发。

## 参考回答

先核对 .uproject 指定 5.3，再读 README 的 InitGlobalData 小节，其说明 UE 4.24–5.2 需要安排一次项目级调用，自 5.3 起引擎会自动调用。项目 UGDEngineSubsystem::Initialize 确实只调用 Super。可在 5.3 引擎的 GetAbilitySystemGlobals、InitTargetDataScriptStructCache 和角色的 InitAbilityActorInfo 分别设断点，观察首次获取全局对象与连续生成两个英雄。若全局缓存已建而某个英雄的 Avatar 不对，应查该英雄的 ActorInfo 路径。

## 追问

若同一插件还必须支持 5.2，你会将旧版本的一次性初始化放在哪一层，并怎样验证切换地图不会重复安排？
