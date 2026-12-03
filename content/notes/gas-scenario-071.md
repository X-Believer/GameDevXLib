---
title: "角色躺下了，却始终没有进入观察者或开始重生倒计时"
subtitle: "死亡表现的结束与服务器启动重生计时器之间有明确交接点。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::FinishDying AGASDocumentationGameMode::HeroDied"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · PlayAnimMontage(DeathMontage)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L255"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::FinishDying", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L155"}, {"label": "GASDocumentationGameMode.cpp · AGASDocumentationGameMode::HeroDied", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L24"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-070", "gas-scenario-072", "gas-11"]
interviewScenario: "换一段死亡蒙太奇后，死亡画面正常，等待多久也没有新英雄。怎样把“倒计时没到”与“根本没启动”分开？"
---

## 知识点

死亡表现的结束与服务器启动重生计时器之间有明确交接点。播放成功只能证明前半段动作执行。

## 参考回答

基类 Die 在没有 DeathMontage 时直接调用 FinishDying，有蒙太奇时只发起 PlayAnimMontage。英雄的 FinishDying 在权威端向 GameMode 调 HeroDied，之后才调用基类销毁。建议依次记录服务端 Die、FinishDying、HeroDied 及设定计时器的时刻，比较原蒙太奇、替换蒙太奇和未设置资源。若缺第二步，再检查该资产或蓝图如何交接完成，不能仅凭播放时长推定存在通知。

## 追问

如果只有客户端收到了结束通知，为什么一个本机倒计时不能解决重生？
