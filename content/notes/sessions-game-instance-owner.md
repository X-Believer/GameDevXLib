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

如果联机菜单必须拿到一个角色才能工作，项目会很快遇到尴尬：主菜单可能根本没有可操作的 Pawn，旅行后旧角色也会销毁。课程里起初把会话调用放在角色中做通实验，后来将这项工作提取成插件。两个阶段都能在个人仓库里定位。[独立练习 · 角色中的建房入口](https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Source/MenuSystem/MenuSystemCharacter.cpp#L91-L117)

## 找到能活到请求结束的对象

独立插件将 UMultiplayerSessionsSubsystem 派生自 UGameInstanceSubsystem。菜单从自己的 GameInstance 获取它，请求创建、查找、加入或销毁；插件通过完成通知把结果返回给订阅者。用户界面决定何时显示等待、失败和旅行，会话实现可以继续管理平台接口与未完成操作。换地图时 GameMode 与 Pawn 会变，当前游戏实例仍可让新界面取到同一个子系统。[独立插件 · 子系统接口与结果通知](https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Public/MultiplayerSessionsSubsystem.h#L22-L47) · [Blaster · 菜单取得子系统](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L34-L47)

## 用两个游戏实例检查边界

在两个独立客户端记录发起者的 GameInstance、子系统与窗口标识。打开同一个客户端的新菜单时应该仍能找到原来的服务；第二个客户端则应拥有自己的实例。若记录只写“找到子系统”，很难发现两个 PIE 窗口拿错上下文。再从没有 Pawn 的菜单地图发起建房，才真正验证这次拆分解决了原先的依赖。

阅读定位为插件章第 7 节 03:58 附近的接口获取（字幕至 12:55）、第 13 节 03:39 附近的 GameInstance 子系统（至 12:53）与第 16 节的菜单绑定（至 17:36）。
