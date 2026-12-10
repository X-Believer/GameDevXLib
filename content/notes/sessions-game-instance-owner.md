---
title: "角色都还没出生，主菜单应该向谁请求创建房间？"
subtitle: "比较角色原型与独立会话插件，沿 UGameInstanceSubsystem 找到能跨地图保留的服务对象。"
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "OnlineSubsystem GameInstanceSubsystem 联机菜单 会话生命周期 插件"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"独立练习 · 角色中的建房入口","url":"https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Source/MenuSystem/MenuSystemCharacter.cpp#L91-L117"},{"label":"独立插件 · 子系统接口与结果通知","url":"https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Public/MultiplayerSessionsSubsystem.h#L22-L47"},{"label":"Blaster · 菜单取得子系统","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L34-L47"},{"label":"课程公开目录 · Stephen Ulibarri","url":"https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

如果联机菜单必须依赖一个角色才能发起会话调用，项目很快会陷入尴尬。主菜单场景中可能根本没有可操作的 Pawn，而即便场上存在角色，地图旅行后旧角色也会随之销毁。在课程的早期练习中，会话调用先写在角色里跑通实验，随后才把这部分职责抽离成独立插件；这两个阶段都能在个人仓库中定位到对应实现。[独立练习 · 角色中的建房入口](https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Source/MenuSystem/MenuSystemCharacter.cpp#L91-L117)

<span id="找到能活到请求结束的对象" aria-hidden="true"></span>

## 寻找生命周期覆盖整个请求的对象

答案是将会话管理剥离为继承自 UGameInstanceSubsystem 的独立服务。

在这一设计下，UI 与底层网络服务的职责边界变得非常清晰。当玩家处于主菜单时，菜单控件直接通过当前 GameInstance 的 GetSubsystem 接口获取 UMultiplayerSessionsSubsystem 实例，随后发起创建、查询、加入或销毁会话的请求，并订阅对应的完成通知（Delegate）。菜单层只负责界面交互状态的流转——例如显示等待提示、处理报错反馈以及在成功后触发关卡旅行（ServerTravel/ClientTravel）；而会话子系统则专注于对接底层的在线子系统（OnlineSubsystem）接口并管理异步请求状态。 [独立插件 · 子系统接口与结果通知](https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Public/MultiplayerSessionsSubsystem.h#L22-L47) · [Blaster · 菜单取得子系统](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L34-L47)

需要明确的是，这里讨论的仅是本地客户端内服务对象的内存生命周期；至于远程平台（如 Steam）上的线上会话本身，则是独立存在的实体，其存续完全由平台侧的操作指令与网络状态决定。

<span id="用两个游戏实例检查边界" aria-hidden="true"></span>

## 用双实例与无 Pawn 地图验证边界与课程定位

要确认职责拆分是否真正解除了角色依赖，不能只看单机流程是否跑通，而应在两个独立客户端之间检查生命周期与上下文边界：

* **记录完整的实例上下文**：在两个独立客户端中分别打印发起者的 `GameInstance`、子系统与窗口标识。如果日志仅仅输出一句“找到子系统”，很容易掩盖两个 PIE 窗口拿错世界上下文的隐患。
* **比对同端复用与跨端隔离**：在同一客户端内打开新菜单时，新界面应当依然取回该客户端原有的子系统；而第二个客户端必须拥有各自独立的子系统实例。
* **在无 Pawn 菜单地图中发起建房**：当上述实例边界确认无误后，直接从一张没有配置任何 `Pawn` 的菜单地图发起创建房间请求，才能真正验证这次插件化提取已经消除了原先对角色的依赖。

如果需要在课程视频中对照具体的实现步骤，可以定位插件章的三个节点：第 7 节 `03:58` 附近（字幕延续至 `12:55`）讲解了平台接口的获取，第 13 节 `03:39` 附近（至 `12:53`）演示了 `GameInstance` 子系统的搭建，而第 16 节（至 `17:36`）则完成了菜单与子系统通知之间的绑定。
