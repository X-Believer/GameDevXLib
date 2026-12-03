---
title: "已经松开跳跃键，为什么此刻还没执行 StopJumping？"
subtitle: "加锁期间，能力把带上下文的取消请求延期执行。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDGA_CharacterJump::CancelAbility UGDGA_CharacterJump::InputReleased"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_CharacterJump.cpp · UGDGA_CharacterJump::CancelAbility", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L56"}, {"label": "GDGA_CharacterJump.cpp · WaitingToExecute.Add", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L60"}, {"label": "GDGA_CharacterJump.cpp · UGDGA_CharacterJump::InputReleased", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L41"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-009", "gas-scenario-011", "gas-1"]
interviewScenario: "调试时在跳跃的 CancelAbility 入口断住，看到 ScopeLockCount 大于零。单步离开函数时角色还没有执行 StopJumping。应该把停止动作搬到函数第一行吗？"
---

## 知识点

加锁期间，能力把带上下文的取消请求延期执行。收到松键、接收取消、完成取消是三个可分开的时间点。

## 参考回答

InputReleased 在 ActorInfo 和 Avatar 有效时请求取消。CancelAbility 先检查 ScopeLockCount；若被锁，它把 Handle、ActorInfo、激活信息和复制标志加入 WaitingToExecute 后立即返回。解锁后重进，调用父类取消并让相应 Character 停止跳跃。建议在延期和实际执行处记录相同 Handle，先核实一对事件，再判断是否真的卡住。提前 StopJumping 会把移动副作用和能力实际取消拆到不同阶段。

## 追问

如果测试只统计 CancelAbility 的进入次数，为什么可能误报取消执行了两次？
