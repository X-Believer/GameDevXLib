---
title: "动作改了显示名后，手柄能选中技能却不能释放"
subtitle: "这个样例使用旧式 Input Action 和枚举。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation FGameplayAbilityInputBinds The does not"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultInput.ini · ActionName=\"Ability3\"", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultInput.ini#L131"}, {"label": "GDHeroCharacter.cpp · FGameplayAbilityInputBinds", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L318"}, {"label": "README.md · The `DisplayName` does not matter.", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L1776"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-006", "gas-scenario-008", "gas-1"]
interviewScenario: "给手柄按键配置一个名为 Blink 的旧式 Input Action。能力的 AbilityInputID 仍指向枚举 Ability3，只把它在编辑器的 DisplayName 改成 Blink。物理输入可见，普通能力却没启动。怎样解释确认动作能用另外的名字？"
---

## 知识点

这个 UE 5.3 样例使用旧式输入绑定。物理键先映射到 Input Action 的名字，ASC 再把普通动作名对应到 EGDAbilityInputID 的真实成员名，最后用 Spec 的输入 ID 找能力。DisplayName 提供给编辑器显示。

## 参考回答

对比 DefaultInput.ini、枚举声明和授予时的 AbilityInputID，确认三个位置怎样对应。现有枚举成员 Ability3 可以继续使用，输入 ActionName 也回到 Ability3。若希望统一改名，则一起改枚举、输入动作和能力配置，并重新生成绑定。ConfirmTarget 和 CancelTarget 是项目在 FGameplayAbilityInputBinds 显式传入的动作字符串，同时分别指定了对应的枚举值，故可以使用与成员不同的名字。

先把 Blink 这个按键映射到 Ability3 动作，看能力能否再次触发。单独改变物理键，保持动作名与已授予的输入 ID，确认这个实验覆盖的是按键重绑而非 ASC 自己的绑定。

## 追问

若仅把 Ability3 的实体按键从 Q 改成手柄按钮，是否需要改能力的输入枚举？
