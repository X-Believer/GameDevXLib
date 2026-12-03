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

执行计算只在 MitigatedDamage 大于零时输出 Damage 修饰，但调用目标 ASC 的 ReceiveDamage 位于该判断之外。目标是项目的 GD ASC 时会广播 ReceivedDamage。任务 OnDamageReceived 收到它，只要 TriggerOnce 为真便 EndTask，销毁时解绑。记录两次执行的原伤、减伤值、广播与销毁顺序。若需求是“等到第一次有效扣血”，可在结束任务之前过滤，或改用有前后生命值的事件；在外层 UI 丢弃零值来不及保留任务。

## 追问

若未来护盾吸收了全部正伤害，“有效受伤”的条件应观察减伤后伤害还是实际扣血？
