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
interviewScenario: "设计师把一个新普通动作命名为 Blink，在 EGDAbilityInputID 里保留 Ability3，只把 DisplayName 改为 Blink。手柄实体按键有输入，普通能力没有激活。为什么确认动作又允许名字不一样？"
---

## 知识点

这个样例使用旧式 Input Action 和枚举。普通能力输入按枚举成员名匹配，编辑器显示名影响展示。Confirm 与 Cancel 在绑定参数中另有显式映射。

## 参考回答

先查 DefaultInput.ini 的 ActionName 与真实枚举标识符，再核对授予时使用的 AbilityInputID。项目把 ConfirmTarget、CancelTarget 字符串和 Confirm、Cancel 的枚举值分别传入绑定函数，它们是被明确指定的特例。保留现有输入时可把 Blink 功能映射到名为 Ability3 的动作，或让枚举成员、动作、技能配置一致后重新绑定。

## 追问

若仅把 Ability3 的实体按键从 Q 改成手柄按钮，是否需要改能力的输入枚举？
