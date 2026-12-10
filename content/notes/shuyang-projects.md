---
title: "Shuyang Xing · UE 学习项目索引"
subtitle: "按问题查找 GAS、多人与 EOS、Roguelike、UI 和编辑器工具的公开学习仓库。"
kind: "项目索引"
group: "Shuyang Xing"
status: "仓库索引"
categories: ["source","engine"]
keywords: ["GAS_Learning_Throne","Learning_FPSMultiplayer","Learning_DedicateServer","GAS_Learning_Aura","EOS_Learning_Blaster","Learning_ActionRoguelike","Learning_FrontendUI","Learning_ExtendEditor","EOS_Learning_MultiplayerPlugin","Learning_Piccolo"]
sources: [{"label":"GAS_Learning_Throne","url":"https://github.com/X-Believer/GAS_Learning_Throne"},{"label":"Learning_FPSMultiplayer","url":"https://github.com/X-Believer/Learning_FPSMultiplayer"},{"label":"Learning_DedicateServer","url":"https://github.com/X-Believer/Learning_DedicateServer"},{"label":"GAS_Learning_Aura","url":"https://github.com/X-Believer/GAS_Learning_Aura"},{"label":"EOS_Learning_Blaster","url":"https://github.com/X-Believer/EOS_Learning_Blaster"},{"label":"Learning_ActionRoguelike","url":"https://github.com/X-Believer/Learning_ActionRoguelike"},{"label":"Learning_FrontendUI","url":"https://github.com/X-Believer/Learning_FrontendUI"},{"label":"Learning_ExtendEditor","url":"https://github.com/X-Believer/Learning_ExtendEditor"},{"label":"EOS_Learning_MultiplayerPlugin","url":"https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin"},{"label":"Learning_Piccolo","url":"https://github.com/X-Believer/Learning_Piccolo"}]
related: ["editor-batch-transform-undo","looman-savegame-identity","gas-8","piccolo-component-overrides"]
---

<span id="关于-shuyang" aria-hidden="true"></span>

## 关于开发者与工程排查方向

我是 Shuyang Xing，一名 Unreal Engine 游戏开发者。在日常开发中，面对多人联机时的状态不同步、Gameplay Ability 触发异常，或是让关卡设计师陷入重复点击的编辑器工具，我最关心从玩家或设计师输入到最终结果之间究竟执行了哪些逻辑。这个学习档案记录了我围绕这些具体问题所做的源码阅读、实验验证，以及在排查过程中参考过的开发者技术分享。

我的核心技术栈与关注方向包括 Unreal Engine C++、蓝图（Blueprints）、Gameplay Ability System（GAS）、网络复制与专用服务器（Dedicated Server）、Epic Online Services（EOS）、游戏界面（Gameplay UI）以及编辑器工具开发。

<span id="从问题选项目" aria-hidden="true"></span>

## 按具体开发问题检索对应工程

本索引中的项目入口并非按技术栈罗列，而是直接围绕具体的开发问题组织。如果打算追踪一次技能的完整联机执行链路，可以先挑选具备明确输入与伤害判定结果的样例工程；如果计划学习编辑器工具开发，则可以从设计师在日常工作中高频重复的某一个具体操作切入。

不同仓库适合验证的底层机制各有侧重，阅读源码前不妨先写下预期要定位的结果，再对照下表选择切入点：

| 想研究的问题 | 对照仓库 |
| --- | --- |
| 一项技能怎样被授予、阻挡和结算？ | [Throne](https://github.com/X-Believer/GAS_Learning_Throne)、[Aura](https://github.com/X-Believer/GAS_Learning_Aura) |
| 两个玩家怎样在同一场景观察到一致的结果？ | [FPS Multiplayer](https://github.com/X-Believer/Learning_FPSMultiplayer)、[Dedicated Server](https://github.com/X-Believer/Learning_DedicateServer) |
| 会话层如何与角色玩法分开调试？ | [EOS Blaster](https://github.com/X-Believer/EOS_Learning_Blaster)、[EOS Multiplayer Plugin](https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin) |
| 从一套动作原型里，能拆出哪些复用系统？ | [Action Roguelike](https://github.com/X-Believer/Learning_ActionRoguelike) |
| 玩家操作界面和设计师工具分别怎样减轻反复操作？ | [Frontend UI](https://github.com/X-Believer/Learning_FrontendUI)、[Extend Editor](https://github.com/X-Believer/Learning_ExtendEditor) |
| 游戏引擎怎样从公共模板装配出不同的对象实例？ | [Learning Piccolo](https://github.com/X-Believer/Learning_Piccolo) · [站内 GAMES104 讲义与源码对读](../piccolo-component-overrides/) |

比如，关于 Dedicated Server 的六篇对读笔记，重点对照了我个人提交记录里的构建流程与 GameLift 集成实践；在学习 Piccolo 引擎时，则是结合 GAMES104 的公开讲义与我自己的学习仓库进行对照拆解（各门课程的具体字幕覆盖范围会在对应文章正文中注明）。 [从进程就绪和会话激活读起](../dedicated-process-and-session/)

上述索引链接均指向公开的学习工程。此外，站内的 GAS 面试题解析会直接引用 Dan Kestranek 经典的 GASDocumentation 示例，并明确标注各自的源码版本。每份项目档案同样配有对应的简历要点总结与固定版本的源码入口，方便按需追溯。 [查看作品集](../../portfolio/)
