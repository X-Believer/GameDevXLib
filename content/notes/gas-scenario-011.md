---
title: "同一技能能在地上启动，空中失败究竟是哪道检查？"
subtitle: "能力的通用激活资格和角色移动资格是两层判断。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDGA_CharacterJump::CanActivateAbility"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_CharacterJump.cpp · UGDGA_CharacterJump::CanActivateAbility", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L30"}, {"label": "GDGameplayAbility.cpp · State.Debuff.Stun", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp#L15"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-010", "gas-scenario-012", "gas-1"]
interviewScenario: "给跳跃技能做一个排错 HUD。站在地上但被眩晕时失败，解除眩晕后在空中也可能失败。只显示“技能在冷却”会误导玩家，应该怎样定位？"
---

## 知识点

能力的通用激活资格和角色移动资格是两层判断。失败原因容器可从父类获得信息，样例的自定义移动检查并没有给每一种失败都添加标签。

## 参考回答

在 CanActivateAbility 分别记录 Super 的结果和 Character->CanJump()。前者失败时函数会提前返回；只有通过后才会取 Avatar 做角色检查。分别控制眩晕和角色跳跃计数或移动状态，记录是哪一层返回 false。需要在 HUD 区分时，可给自定义失败分支增加明确原因，并防止空原因被界面当作冷却失败。

## 追问

若角色允许二段跳，“在空中”这个观察为什么还不足以预测结果？
