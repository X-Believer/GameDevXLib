---
title: "120 ms 延迟下的开火手感"
subtitle: "120 ms 延迟下，玩家点击开火后感觉很慢；怎样改善手感，同时保证伤害不由客户端说了算？"
kind: "面试题"
year: ""
group: "场景题"
categories: ["engine","gas"]
keywords: "GAS UE5.3 120ms 开火 客户端预测 PredictionKey"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label":"开火技能","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp"},{"label":"README：预测","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-p"},{"label":"官方：GAS 总览与网络职责","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-the-unreal-engine-gameplay-ability-system?application_version=5.3"}]
related: ["gas-8","gdc-2017-overwatch","fiedler-snapshot-interpolation"]
---

## 参考回答

先区分可预测表现和权威结果。客户端可先进行符合 GAS 预测规则的技能启动、动画、准星或音效表现；服务器校验激活、消耗、命中与伤害，再同步结果。预测必须能在服务器拒绝时回滚或纠正；不能因为客户端先显示命中就直接信任客户端发来的伤害数字。本示例的投射物只在 `ROLE_Authority` 分支生成，源码注释明确说**没有实现预测投射物**，因此可以把预测投射物与服务端对账作为改进方案，而不能说项目已经实现了它。测试应模拟延迟和丢包，分别观察按键响应、弹道一致性、重复投射物及伤害次数。

## 知识点详解

延迟问题要拆成“本地何时反馈”和“权威结果何时确认”。Local Predicted 技能可在本地尽早启动预测允许的部分，使用 PredictionKey 把客户端预测与服务器确认/拒绝关联；但预测不意味着信任客户端的命中或伤害。本项目在服务器动画事件到来后才生成真实投射物；因此玩家本地虽然可能先看到动画，弹丸出现仍受网络时序影响。改进时可增加纯表现的本地弹道，再与服务器投射物匹配或平滑纠正，且必须保证只有服务器投射物负责最终命中结算。这个方案需要额外实现和联机验证。

项目代码节选（`GDGA_FireGun.cpp`）：

```cpp
// 源码注释指出：只在服务器生成投射物；这里没有预测投射物。
if (GetOwningActorFromActorInfo()->GetLocalRole() == ROLE_Authority &&
    EventTag == FGameplayTag::RequestGameplayTag(FName("Event.Montage.SpawnProjectile")))
{
    // MakeOutgoingGameplayEffectSpec 与 SpawnActorDeferred 都在权威分支内。
    FGameplayEffectSpecHandle DamageEffectSpecHandle =
        MakeOutgoingGameplayEffectSpec(DamageGameplayEffect, GetAbilityLevel());
    // 后续把 Data.Damage 写入 Spec，并把它交给投射物。
}
```

还应区分“GA 的网络执行策略”和“投射物预测”这两层：初始 PredictionKey 对应技能激活时的预测窗口。异步动画事件到来时，不能假定这个窗口仍有效。本例的普通 Actor 生成也不会因为 GA 支持本地预测而获得自动回滚。[样例文档的预测窗口说明](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-p-windows)

## 追问

如果客户端看到命中而服务器判未命中，如何处理 UI 与弹道？`PredictionKey` 能解决哪些事，不能代替哪些服务器校验？

## 源码与参考

[开火技能](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp)、[README：预测](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-p)。[官方：GAS 总览与网络职责](https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-the-unreal-engine-gameplay-ability-system?application_version=5.3)。
