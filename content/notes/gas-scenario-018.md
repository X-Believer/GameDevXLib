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
interviewScenario: "客户端预先显示耐力 80，服务器随后也给出 80。有人想把耐力复制通知改成“仅本地数值不同才通知”，理由是 UI 没有可见变化。该改动要验证什么？"
---

## 知识点

显示数字相同和 GAS 已收到权威属性更新是两个判断。副本收到属性时，RepNotify 能把旧数据交回 GAS 处理，界面是否播放动画可以独立决定。

## 参考回答

查看 GetLifetimeReplicatedProps，Stamina 使用 COND_None、REPNOTIFY_Always；OnRep_Stamina 又把 OldStamina 传给 GAMEPLAYATTRIBUTE_REPNOTIFY。README 指出预测值与服务器到达值一致时仍应执行通知。记录复制字段的到达、OnRep 和属性委托，分别测试服务器确认 80 与纠正为 75。界面可按真正的显示差值去重，不宜为消掉一次动画而绕过 GAS 的通知。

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
