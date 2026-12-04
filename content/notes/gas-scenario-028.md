---
title: "按住自动开火时，弹数为何会从 17 跳回 18？"
subtitle: "拥有者预测、属性复制和权威确认处在不同时间。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGSWeapon::PreReplication UGDGA_FireGun::ActivateAbility"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "README.md · AGSWeapon::PreReplication", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L623"}, {"label": "GDGA_FireGun.cpp · UGDGA_FireGun::ActivateAbility", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L25"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-027", "gas-scenario-029", "gas-9"]
interviewScenario: "扩展自动射击时，弹匣初始为 20。客户端按住开火，预测扣到 17，接下来收到服务端某次先前的 18，又把 UI 显示成 18。要支持服务器也可能拒绝最后一枪，怎样查清这次回跳？"
---

## 知识点

这里有三个时刻：客户端扣弹、服务端逐枪接受或拒绝、弹匣复制到达。OwnerOnly 决定谁接收复制。要判断 18 是否落后，得知道它对应第几笔服务器射击，以及本地的 17 有哪些部分尚在等待确认。

## 参考回答

本地样例用 CommitAbility 开始射击，自动弹匣是扩展需求。README 介绍的一种办法是在 PreReplication 按射击中标签暂停给拥有者的弹匣复制，避免连射中较早的同步覆盖预测，松手后恢复复制。服务器仍应逐枪限制弹量，最终以它为准。

给本地第 1、2、3 次开火输入编号。服务端记录接受到第几次及对应弹数，拥有者记录复制何时到达、射击标签是否清掉。这样能分清 18 是较早的状态还是拒绝部分射击后的正确结果。测试松手、硬控打断与最后一枪被拒绝，三组都要让最终弹数能对齐。

## 追问

玩家死亡或切枪使 firing 状态提前结束时，怎样避免弹匣一直不同步？
