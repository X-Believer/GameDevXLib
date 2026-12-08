---
title: "已经收到加入回调，客户端为什么还没进入大厅？"
subtitle: "沿会话加入结果、地址解析和 ClientTravel 三个步骤，确定界面究竟应该报告什么。"
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Online Sessions JoinSession GetResolvedConnectString ClientTravel 游戏大厅 地址解析"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"插件实现 · 将加入结果交给监听者","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L165-L173"},{"label":"Blaster · 解析地址并发起客户端旅行","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L123-L141"},{"label":"课程公开目录 · Stephen Ulibarri","url":"https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

在联机开发调试时，玩家端日志里明明打印了“已加入”，画面却依然停留在主菜单界面。遇到这种情形，如果日志系统只有这一行笼统的记录，排查人员很难直接判断问题出在匹配服务响应、地址解析环节，还是后续的地图加载流程。因为从底层机制来看，发现房间、获得加入结果以及客户端最终到达目标世界，本就是三件可以分别失败的事情。



## 把平台结果翻译为一次旅行

子系统在完成匹配交互后，会将加入结果枚举传递给菜单界面；菜单随后通过会话接口解析 `NAME_GameSession` 对应的连接字符串，接着获取本地控制器并尝试调用 `ClientTravel`。然而，在参考的个人仓库实现路径中，回调逻辑在收到 `Result` 后并没有根据其具体枚举值进行分支处理，也未校验地址解析函数返回的布尔值 [插件实现 · 将加入结果交给监听者](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L165-L173)。 [Blaster · 解析地址并发起客户端旅行](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L123-L141)

这种缺失了前置条件校验的处理方式，直接导致逻辑推断失效：程序仅仅“进入了完成回调”，并不足以证明当前已经拿到了可用于执行旅行的有效地址。

<span id="什么才算这一阶段真正完成" aria-hidden="true"></span>

## 界定阶段完成标准与排查路径

为了明确客户端在联机过程中的实际进度，本站建议在日志中按顺序记录以下关键节点：

* 请求标识
* 加入结果枚举
* 地址是否成功解析
* 是否发出了旅行请求
* 本地客户端何时进入新世界

这套链路追踪机制无需在日志中输出实际的服务器地址，仅凭状态序列即可验证流程是否按预期推进。

在测试验证阶段，可以通过构建测试替身来分别模拟三种典型场景：“加入失败”、“加入成功但没有地址”以及“成功且有地址”。前两种异常情形都应当触发菜单状态恢复，并清晰向用户或日志说明当前停滞所处的阶段；只有当满足“成功且有地址”的条件时，程序才应当正式进入旅行流程。此外，如果系统确认已经发起旅行请求，但客户端迟迟未能到达目的地，则需要在架构上保留针对地图加载环节的独立诊断入口。

## 课程对读位置

如果希望结合具体代码上下文进一步对照上述调用链，可以参考插件章第 11 节关于客户端加入流程的讲解（英文字幕对应至 21:20 处），以及第 22 节中从搜索结果筛选过渡到触发加入的菜单路径剖析（对应至 35:00 处）。
