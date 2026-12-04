---
title: "眩晕图标消失后，为什么冲刺仍然跑不动？"
subtitle: "UI 是否显示图标、角色是否具有标签、生命状态是否有效彼此可能错位。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation GetMaxSpeed"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · State.Debuff.Stun", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L29"}, {"label": "GDCharacterMovementComponent.cpp · GetMaxSpeed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L15"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-094", "gas-scenario-096", "gas-7"]
interviewScenario: "英雄在眩晕期间一直按住冲刺。图标消失后，移动组件记录的速度上限仍为零。该怎样区分组件读取了错误的 ASC、标签还在，还是角色已走到死亡分支？"
---

## 知识点

图标代表界面观察到的状态。真实移动上限由组件根据角色与 ASC 决定。样例先检查存活，再查眩晕标签，然后才判断冲刺或瞄准模式。排查时跟着这条顺序走。

## 参考回答

在 GetMaxSpeed 的每一个早退点记录分支。先问哪一个角色的 IsAlive 返回了 false，确认 Health 数据就绪及 Avatar 身份。如果代码过了存活检查，记录实际引用的 ASC、State.Debuff.Stun 标签计数以及本次 MoveSpeed。零速发生在哪一层决定接下来沿哪个对象查。

做两端对照，让同一英雄在冲刺中受眩晕，再等它移除。比较权威端效果结束、拥有端标签变化和每端 GetMaxSpeed 的结果。界面已经隐藏图标，只能作为观测时点记录下来。

## 追问

解除眩晕应自动恢复按住的冲刺请求，还是强制重新按键？
