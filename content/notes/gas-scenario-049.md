---
title: "生命没变，一次性“等待受伤”任务为什么还是结束了？"
subtitle: "受到一次伤害执行通知，与生命值实际减少是两种事件。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAbilitySystemComponent::ReceiveDamage UGDAT_WaitReceiveDamage::OnDamageReceived UGDAT_WaitReceiveDamage::OnDestroy"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDDamageExecCalculation.cpp · TargetASC->ReceiveDamage", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L83"}, {"label": "GDAbilitySystemComponent.cpp · UGDAbilitySystemComponent::ReceiveDamage", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDAbilitySystemComponent.cpp#L6"}, {"label": "GDAT_WaitReceiveDamage.cpp · UGDAT_WaitReceiveDamage::OnDamageReceived", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_WaitReceiveDamage.cpp#L26"}, {"label": "GDAT_WaitReceiveDamage.cpp · UGDAT_WaitReceiveDamage::OnDestroy", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_WaitReceiveDamage.cpp#L30"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-048", "gas-scenario-050", "gas-9"]
interviewScenario: "给正在监听受伤的角色应用一次裸伤为零的伤害 GE，再施加一次正伤害。第一次没扣血，第二次监听却没有响应。怎样验证？"
---

## 知识点

受到一次伤害执行通知，与生命值实际减少是两种事件。一次性监听由回调到达驱动。

## 参考回答

先沿零伤害那一击走。执行计算只在 `MitigatedDamage` 大于零时输出 `Damage` 修饰，所以这一击不扣血。但调用 `ReceiveDamage` 在判断之外，目标若使用项目的 GD ASC，`ReceivedDamage` 仍会广播。一次性监听收到事件便 `EndTask`，销毁时解绑，第二击到来时自然找不到这个监听。

+把两次执行的裸伤、减伤值、广播和销毁顺序排在一起。如果设计等的是「首次实际扣血」，在决定结束任务前过滤，或接到能比较前后生命的事件上。等事件到了 UI 再丢弃零值，任务早已退出。

## 追问

若未来护盾吸收了全部正伤害，“有效受伤”的条件应观察减伤后伤害还是实际扣血？
