---
title: "房主换玩法再开一局，旧房间销毁前能创建新房间吗？"
subtitle: "沿 Blaster 的重建标记与完成回调，检查“一次点击只建立一间房”的顺序条件。"
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Online Sessions DestroySession 重建会话 CreateSession 状态机 重试"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"Blaster · 发现旧会话后的控制流","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L20-L41"},{"label":"Blaster · 销毁完成后重建","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L175-L187"},{"label":"课程公开目录 · Stephen Ulibarri","url":"https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

上一局刚结束，同一位房主在界面上改选了另一种玩法并点击主持。对玩家来说这只是一次常规的重新开局操作，但在底层会话管理中，后台必须先处置仍占用着相同名称的旧会话，再去创建新房间。排查这类房主快速重开的问题时，最关键的一步是顺着控制流往下追：当代码发起销毁旧会话的调用后，当前函数紧接着执行的究竟是哪一行？

<span id="一次重建怎样保存意图" aria-hidden="true"></span>

## 跨异步周期保留重建意图与隐藏的穿透路径

在关联学习仓库的当前提交中，当系统检测到已存在名为 `NAME_GameSession` 的会话时，会先记录待重建标记，同时保存目标连接数与新的玩法类型，随后调用 `DestroySession` 销毁旧房间。 [Blaster · 发现旧会话后的控制流](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L20-L41)等到异步销毁操作成功返回，销毁回调在检查到待重建标记后，会先清除该标记，再使用先前暂存的参数调用 `CreateSession`。 [Blaster · 销毁完成后重建](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L175-L187)通过这组状态缓存，原本跨越了单次函数调用栈的异步操作，依然能为后续创建新房提供明确的参数来源。

然而，仔细核对这一提交的控制流会发现一个容易遗漏的细节：处理旧会话的分支在调用 `DestroySession` 之后并没有立即返回。这意味着函数执行流会直接穿透到后方的常规创建路径，继续向下执行创建逻辑。因此，代码中存在销毁后的重建回调，并不足以证明在旧房间彻底销毁前系统没有发出过创建请求。至于底层平台最终如何处理这两次先后发起的创建尝试，取决于具体的回调触发时机以及后端服务的处理机制，仅从源码层面就能直接确认这一执行顺序风险。

<span id="用操作顺序验收" aria-hidden="true"></span>

## 脱离网络延迟波动的操作顺序验证

为了稳定复现并验证会话生命周期的时序，与其依赖本机网络环境恰好出现足够长的延迟，不如借助测试替身来精确控制回调节奏。测试时可以让测试替身暂时挂起销毁回调使其保持未完成状态，接着在界面触发一次“重新主持”，并统计底层接口实际收到的创建请求次数。如果设计目标要求销毁与创建严格串行，那么在销毁回调完成之前，底层创建次数应当为 0；等到放行销毁回调并成功完成后，创建次数才应当变为 1，且携带的是更新后的玩法类型。

在此基础上，还应当补充销毁失败的异常分支验证。将测试替身返回的销毁结果设为失败后，需要重点检查两个状态：一是前端界面能否正确退出等待状态，避免玩家卡死在加载提示中；二是当用户随后再次尝试创建房间时，系统是否会错误地复用上一次遗留的旧参数。

## 课程与源码定位

若需要对照原始课程视频梳理基础会话流程，可参考插件章节第 18 节的房间创建部分（字幕进度至 25:05），以及第 26 节中从 07:01 附近开始的句柄管理与菜单状态整理（至 19:32），而涉及重建分支的具体实现则以学习仓库中的代码为准。
