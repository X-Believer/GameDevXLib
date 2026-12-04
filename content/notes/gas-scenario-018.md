---
title: "服务器确认的耐力和预测值相同，还需要 OnRep 吗？"
subtitle: "显示数字相同和 GAS 已收到权威属性更新是两个判断。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAttributeSetBase::OnRep_Stamina REPNOTIFY_Always"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::OnRep_Stamina", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L288"}, {"label": "GDAttributeSetBase.cpp · DOREPLIFETIME_CONDITION_NOTIFY(UGDAttributeSetBase, Stamina, COND_None, REPNOTIFY_Always)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L232"}, {"label": "README.md · REPNOTIFY_Always", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L730"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-017", "gas-scenario-019", "gas-1"]
interviewScenario: "本地预测先把耐力画成 80。随后服务器发送的权威耐力也是 80。评审提议只在数字改变时执行 OnRep_Stamina，避免重复播界面动画。预测同步有哪一部分仍要验证？"
---

## 知识点

HUD 数字相同，预测属性与权威属性仍可能分别更新。RepNotify 把同步变化交给 GAS。界面的动画判断可以在它收到更新后，按真正的显示变化决定。

## 参考回答

样例在 GetLifetimeReplicatedProps 对 Stamina 使用 COND_None 与 REPNOTIFY_Always。在 OnRep_Stamina，旧值交给 GAMEPLAYATTRIBUTE_REPNOTIFY，让 ASC 处理从服务器抵达的属性。README 特别解释了本地已经预测到相同数值时需要通知的原因。应保留这一同步，再由 UI 对显示去重。

测试预测 80 后权威确认 80，以及权威修正到 75。跟踪收到复制字段、运行 OnRep、属性委托与界面播放四个点。第一种可以同步完成而不播动画，第二种应显示修正。

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L288-L291)。

```cpp
// 保留 GAS 的 RepNotify 宏，使权威值进入 ASC 的属性同步流程。
void UGDAttributeSetBase::OnRep_Stamina(const FGameplayAttributeData& OldStamina)
{
    GAMEPLAYATTRIBUTE_REPNOTIFY(UGDAttributeSetBase, Stamina, OldStamina);
}
```

## 追问

REPNOTIFY_Always 是否意味着一个没有被发送的未变属性也会每帧触发？
