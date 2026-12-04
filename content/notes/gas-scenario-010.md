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
interviewScenario: "松开跳跃键后，进入 CancelAbility 时 ScopeLockCount 大于零。这个调用返回前角色仍在跳，日志里看不到 StopJumping。怎样判断取消已经排队、还是根本没被处理？"
---

## 知识点

松键是输入事件，取消是对当前能力的动作请求，StopJumping 是最终作用到角色移动的副作用。发生作用域锁时，这三件事会出现在不同的调用时刻。

## 参考回答

InputReleased 在 ActorInfo 与 Avatar 有效时调用 CancelAbility。正的 ScopeLockCount 让该函数先把带参数的取消委托加入 WaitingToExecute，保存了这个 Handle、ActorInfo、ActivationInfo 和复制选项，然后返回。等锁释放后，委托带原来的上下文重新进入。代码才调用父类的取消路径，并在 Character 上执行 StopJumping。

给排队分支、父类调用与 StopJumping 记同一 Handle 和时间。正常延期应看到一次排队、随后一次实际执行。若只有排队没有后续，再追问哪处持有锁，以及解锁时是否派发了队列。贸然在入口停止移动会让玩家表现提早改变，掩盖取消是否完成。

## 追问

如果测试只统计 CancelAbility 的进入次数，为什么可能误报取消执行了两次？
