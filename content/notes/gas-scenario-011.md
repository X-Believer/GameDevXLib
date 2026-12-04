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
interviewScenario: "做一个跳跃技能的排错 HUD。角色站着但中了眩晕时按键失败。解晕后，单段跳中的角色又不能从空中启动。两次都被界面标为冷却，你会在哪里区分原因？"
---

## 知识点

样例先做 GAS 通用激活资格检查，再把是否允许跳跃交给当前 Character。两层判断都可能返回 false，后者还要读取移动和跳跃状态。失败原因没写入时，最终的布尔值只说明启动被拒绝。

## 参考回答

在跳跃类的 CanActivateAbility 里先观察 Super。眩晕在通用能力的阻塞标签列表内，因此父类条件失败会提前返回。通过后再取 Avatar 并判断 Character->CanJump()。样例的角色检查直接返回结果，没有往 OptionalRelevantTags 里为移动失败追加自己的原因。若 HUD 需要明确说明，在自定义失败分支补充原因并在界面为没有原因的失败保留通用提示。

分别复现地面正常、地面眩晕、在空中且无剩余跳跃次数三种情况。记录父类检查结果、目标角色的 CanJump 与收集到的失败标签。切到允许二段跳的配置重复空中测试，可验证 HUD 用的是实际资格而非位置猜测。

## 追问

若角色允许二段跳，“在空中”这个观察为什么还不足以预测结果？
