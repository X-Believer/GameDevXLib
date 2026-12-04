---
title: "登录时偶发看到零生命，该判死亡还是等属性绑定？"
subtitle: "便捷 getter 可以把“数据暂不可用”和“数据确实为零”编码成同一个默认值。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::OnRep_PlayerState"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · AGDCharacterBase::GetHealth()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L150"}, {"label": "GDCharacterBase.cpp · AGDCharacterBase::IsAlive()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L37"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::OnRep_PlayerState", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L268"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-020", "gas-scenario-022", "gas-1"]
interviewScenario: "客户端刚创建英雄 Pawn，PlayerState 还没到，界面第一次读 GetHealth() 得到 0。等复制走完再看，英雄明明是满血。该怎样决定什么时候允许转入死亡界面？"
---

## 知识点

这个样例的属性数据来自 PlayerState，Pawn 可以先出现。便捷读取函数会用默认值表示数据还未就绪，零也同时是实际生命值可能达到的结果。

## 参考回答

在基类 GetHealth 里，弱属性集引用无效直接返回 0，IsAlive 又只是比较 GetHealth() > 0。继续追客户端 OnRep_PlayerState，它从正确的 PlayerState 取属性集并重建 ActorInfo。界面需要知道当前 Pawn 的属性什么时候准备好，再使用健康状态。实际死亡可沿权威状态变化验证。

打印 Pawn、属性集、ActorInfo 的 Avatar、属性初始化阶段和 Health。用网络延迟模拟首次登录，再让已绑定英雄真的死亡，要求前一种仅等待初值，后者才打开死亡界面。

## 追问

若 Health 和 MaxHealth 都是 0，直接计算血条比例还会引入哪一个独立问题？
