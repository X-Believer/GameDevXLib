---
title: "Multiplayer Sessions｜联机会话插件"
subtitle: "把建房、搜索和加入封装为 UE 子系统，对照菜单与异步回调追踪从大厅到地图的连接过程。"
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Stephen Ulibarri"]
keywords: ["EOS_Learning_MultiplayerPlugin","UE 5.3","C++","Online Subsystem","Steam","GameInstanceSubsystem","Delegate","ClientTravel","异步回调"]
sources: [{"label":"EOS_Learning_MultiplayerPlugin","url":"https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin"},{"label":"会话创建、搜索和委托清理","url":"https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L24-L97"},{"label":"菜单筛选和加入地图","url":"https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L107-L153"},{"label":"Steam 默认后端","url":"https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin/blob/53fbf83a224bfb7b4439b76a19866bd71c785319/Config/DefaultEngine.ini#L62-L73"}]
related: ["shuyang-projects","sessions-search-button-recovery","sessions-join-connect-address","sessions-rehost-order"]
---

这是一个 UE 5.3 菜单示例和可抽出的 Multiplayer Sessions 插件。玩家从同一套菜单发起建房或查找房间，会话操作由 Game Instance Subsystem 封装。仓库名保留了 EOS 字样，公开版本的 Online Subsystem 默认后端配置为 Steam。

## 点下加入后会发生什么

子系统为在线接口注册完成委托，启动操作，并在完成后清理委托并通知界面。菜单从搜索结果中匹配 `MatchType`，随后发起加入；回调会解析连接地址，再调用 `ClientTravel`。这条链路适合讨论异步状态机。在线服务返回了搜索结果，但没有一个房间符合筛选条件时，当前菜单的按钮恢复条件就值得单独检查。

## 简历表述

- 在 UE 5.3 中封装创建、搜索、加入和销毁会话接口，用 Game Instance Subsystem 将在线调用与 UMG 菜单分开。
- 对接 Steam Online Subsystem 的委托和地图跳转，能说明搜索结果筛选、连接地址解析和失败后界面恢复的边界。
