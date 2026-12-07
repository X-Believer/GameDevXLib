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

在一套基于 UE 5.3 的联机菜单示例中，玩家可以通过同一个界面完成建房或查找房间，而底层的联机会话操作被抽离进了一个可复用的 Multiplayer Sessions 插件。该插件利用 Game Instance Subsystem 封装具体的会话逻辑，把在线接口调用与 UMG 菜单界面剥离开来。需要注意的是，虽然代码仓库名称中保留了 EOS 字样，但公开版本的 Online Subsystem 默认后端配置指向的是 Steam。

<span id="点下加入后会发生什么" aria-hidden="true"></span>

## 异步加入链路与边界状态排查

当玩家在菜单上点击加入按钮后，系统会进入一条典型的异步执行链路。子系统首先向在线接口注册完成委托，随后正式启动在线请求；等到操作执行完毕，子系统会清理掉之前注册的委托，再把结果通知给前端界面。菜单在收到搜索回调后，会依据 `MatchType` 字段对返回的结果进行匹配筛选，接着向目标房间发起加入请求。加入操作的回调路径会进一步解析出连接地址，最终调用 `ClientTravel` 完成客户端的地图跳转。

这条完整的调用链非常适合用来梳理异步状态机的设计逻辑。在实际测试或排查问题时，有一个边界场景值得优先检查：当在线服务成功返回了一批搜索结果，但遍历后发现没有任何一个房间符合 `MatchType` 筛选条件时，程序不会触发后续的加入流程。顺着这条回调路径往下追踪，就能看清当前菜单界面在未命中目标时需要在何处恢复按钮的可用状态。

<span id="简历表述" aria-hidden="true"></span>

## 项目经历与简历描述参考

如果需要在技术简历中提炼这套架构的实现细节，可以参考以下两种侧重点的表述方式：

- 在 UE 5.3 中封装创建、搜索、加入和销毁会话接口，利用 Game Instance Subsystem 将底层的在线调用与上层的 UMG 菜单界面分开。
- 对接 Steam Online Subsystem 的异步委托与地图跳转流程，能够清晰说明搜索结果筛选、连接地址解析以及操作失败后界面状态恢复的处理边界。
