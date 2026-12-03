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
interviewScenario: "把英雄的首次存活检查提前到创建 Pawn 后、拿到 PlayerState 之前。日志显示 GetHealth() == 0，于是有人计划立即打开死亡界面。这个证据足够吗？"
---

## 知识点

便捷 getter 可以把“数据暂不可用”和“数据确实为零”编码成同一个默认值。存活判定的调用时机需要和数据的就绪条件对齐。

## 参考回答

基类 GetHealth 在弱属性集引用无效时直接返回 0，而 IsAlive 只比较 GetHealth() > 0。英雄在客户端 OnRep_PlayerState 才从 PS 缓存 AttributeSetBase 并初始化属性。记录 AttributeSet 是否有效、ActorInfo 是否指向当前 Pawn、属性初始化是否已完成；准备好后再读一次。建议 UI 明确表示等待初值，实际死亡则沿可识别的状态转换处理。

## 追问

若 Health 和 MaxHealth 都是 0，直接计算血条比例还会引入哪一个独立问题？
