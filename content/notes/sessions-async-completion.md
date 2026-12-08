---
title: "CreateSession 返回 true 时，可以马上提示“建房成功”吗？"
subtitle: "从提交操作和异步完成两处结果，区分入口失败、服务完成和按钮恢复。"
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Online Sessions CreateSession 异步回调 delegate handle UI 失败恢复"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"Blaster · 注册句柄并提交创建请求","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L39-L60"},{"label":"Blaster · 完成后解除绑定并广播","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L139-L148"},{"label":"Blaster · 菜单处理创建结果","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L75-L97"},{"label":"课程公开目录 · Stephen Ulibarri","url":"https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

玩家在联机菜单里点下“主持”，按钮随即变灰。网络请求刚刚发出，底层的 `CreateSession` 函数便立刻返回了一个布尔值。如果界面在这个节点直接弹出“房间创建成功”，无异于抢在平台服务给出答复之前就替玩家做出了决定。

在 Blaster 项目的联机菜单流程中，玩家的点击操作首先由菜单接收，随后交由会话插件提交给底层的在线会话接口。只有在平台正式完成房间登记之后，菜单才具备让房主前往大厅的前提。在设计加载提示和决定按钮恢复可用的时机时，更稳妥的做法是将“向平台发起登记”与“执行大厅传送”拆分为相邻的两个独立阶段，而非混为一谈。

<span id="同一个操作有两个结论" aria-hidden="true"></span>

## 提交结果与完成通知：两层状态分工

要分清这两个阶段，需要厘清插件层在一次建房调用中如何拆分“请求是否成功发出”与“房间是否真正建成”。在调用底层接口之前，插件会先行注册完成委托并保存其委托句柄。如果底层的提交函数在调用当下直接返回失败，插件必须立刻清除刚刚注册的句柄，并向菜单广播失败通知，因为此时请求根本没有进入异步等待队列。

相反，一旦提交成功、请求被平台受理，插件便进入等待状态，直到 `OnCreateSessionComplete` 回调携带最终的平台处理结果返回，插件才会清理该句柄并将最终成败传递给菜单。菜单层仅在收到最终成功的通知时调用 `ServerTravel` 前往大厅；一旦任一环节反馈失败，界面都应将“主持”按钮恢复为可点击状态 [Blaster · 注册句柄并提交创建请求](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L39-L60) · [Blaster · 完成后解除绑定并广播](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L139-L148) ·。 [Blaster · 菜单处理创建结果](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L75-L97)

为了理清这两阶段分支下的界面状态流转，本站整理了一套用于核对等待状态的简化时序：

```text
点击主持 → 发出请求
  提交失败 → 恢复按钮          # 本次没进入后台等待
  提交成功 → 等待完成通知
               失败 → 恢复按钮  # 平台拒绝了已受理的操作
               成功 → 发起大厅旅行
```

这套时序揭示了两种截然不同的异常出口。当服务接口在提交瞬间就拒绝了请求，系统绝不能干等一个根本不会触发的异步完成事件；而当请求顺利进入后台处理后，代码既要为最终回调留好状态出口，又要通过禁用按钮等方式防止玩家在等待期间二次点击“主持”，避免并发触发新的会话操作。在排查流程闭环时，只需追踪单次点击所生成的委托句柄、完成回调的送达情况以及 `ServerTravel` 的调用次数，就能验证每一条终点路径是否都得到了界面的妥善处理。

<span id="哪些终点会让-ui-忘了回来" aria-hidden="true"></span>

## 容易遗漏的提前退出与测试对照

在将这套流程投入实际菜单运行之前，建议在测试环节将“提交当场失败”“提交后异步失败”与“最终成功”作为三种独立的输入条件分别验证。无论走向哪一种结局，系统都必须终止当前这一次的等待周期：前两种失败路径应当允许玩家重新点击“主持”再次尝试，而最后一种成功路径则必须严格保证只触发一次场景旅行。

此外，对照当前源码实现，还有一个容易让界面失去响应的前置检查点值得优先排查：如果底层平台会话接口在进入函数时本身就处于无效状态，`CreateSession` 的前置校验会直接提前返回。在实际设计面向玩家的正式菜单时，必须明确由哪一层代码负责把这条静默退出的路径通报给界面——否则点击按钮的玩家只会面对一个永远灰掉、再也无法恢复的“主持”按钮。

## 对读位置

若需结合源码与课程演示核对上述各个环节，可参考插件章节的对应时间定位：第 8 节 25:40 附近讲解了创建请求的发起（字幕延续至 34:44），第 14 节 06:14 附近演示了完成委托的处理（至 15:52），第 18 节 12:23 附近则涵盖了立即失败的判断与委托句柄清理（至 25:05）。在前端交互设计上，把这些错误路径当作常规且可恢复的交互状态来对待，才能保证菜单状态的闭环。
