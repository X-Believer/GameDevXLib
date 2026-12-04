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

玩家按下“主持”，按钮变灰。网络请求刚交出去，底层函数就返回了一个布尔值。这个值如果被直接翻译成“房间创建成功”，界面就比平台服务先做出了决定。

这篇跟的是 Blaster 菜单里创建线上会话的流程。玩家的操作先到菜单，再由插件提交给在线会话接口。房间登记成功后，菜单才有理由让主持者前往大厅。把平台登记与前往大厅看成相邻的两步，更容易决定按钮应当在哪个时刻恢复，或者什么时候显示加载状态。

## 同一个操作有两个结论

插件先注册完成委托并保存句柄，再向会话接口提交请求。若提交函数立即返回失败，它清掉这次注册的句柄并广播失败；请求被受理后，要等 OnCreateSessionComplete 携带最终结果，再清理句柄并向菜单广播。菜单只在完成结果为成功时执行 ServerTravel，失败则恢复主持按钮。[Blaster · 注册句柄并提交创建请求](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L39-L60) · [Blaster · 完成后解除绑定并广播](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L139-L148) · [Blaster · 菜单处理创建结果](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L75-L97)

下面是本站用来核对等待状态的简化时序。

```text
点击主持 → 发出请求
  提交失败 → 恢复按钮          # 本次没进入后台等待
  提交成功 → 等待完成通知
               失败 → 恢复按钮  # 平台拒绝了已受理的操作
               成功 → 发起大厅旅行
```

例如服务接口当场拒绝请求，此时等待一个之后才会发出的完成事件没有意义。请求确实进入后台时，又要给最终结果留出入口，同时避免玩家第二次按主持引发新的并行操作。记录一次点击产生的句柄、完成回调和 ServerTravel 次数，就能检查终点是否都被界面消费。

## 哪些终点会让 UI 忘了回来？

建议把“未能提交”“提交后异步失败”“成功”分别做成测试输入。三种情况都应终止本次等待；前两种可以再按按钮，最后一种应只触发一次旅行。另可对照当前实现：若平台会话接口一开始就无效，CreateSession 前置检查直接返回。设计真实菜单时需要确定这条路径由谁通知界面，否则点击者只看到一个一直灰着的按钮。

阅读定位为插件章第 8 节 25:40 附近的创建请求（字幕至 34:44）、第 14 节 06:14 附近的完成委托（至 15:52）、第 18 节 12:23 附近的立即失败与句柄清理（至 25:05）。本文把错误路径作为普通可恢复的交互场景分析。
