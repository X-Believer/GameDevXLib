---
title: "晚加入的队友，该从几秒开始显示灼烧倒计时？"
subtitle: "结合开始时间复制与服务器时钟，检查效果面板为何可能出现时间跳变。"
kind: "课程对读"
group: "ActionRoguelike · 持续效果"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "Buff Duration ServerWorldTimeSeconds TimeStarted 状态倒计时 网络时钟"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"效果持续与周期定时器","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionEffect.cpp#L13-L29"},{"label":"剩余时间展示使用的时钟","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionEffect.cpp#L51-L60"},{"label":"动作开始时写入时间","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L8-L24"},{"label":"开始时间参与复制","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L65-L72"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

在多人联机对战中，设想这样一个常见场景：服务器在第 100 秒对目标施加了一个持续 8 秒的灼烧效果，而某位队友直到第 103 秒才接收到这条状态同步。如果客户端在收到消息的瞬间直接开启一个全新的 8 秒本地倒计时，界面上的状态提示就会比实际的灼烧效果晚消失整整 3 秒。要避免这种错位，客户端与服务器之间需要对齐的事实不是“各自持有时长相同的本地计时器”，而是该效果究竟在何时开始。

<span id="展示剩余时间的公式" aria-hidden="true"></span>

## 用统一的起始时间戳推导界面剩余时间

参考 Shuyang Xing 个人学习仓库固定提交 be43c84，`URogueActionEffect` 的持续时间定时器在 `Duration` 大于 0 时设置，到期后回调 `StopAction` 结束效果；周期定时器则在 `Period` 大于 0 时循环触发 `ExecutePeriodEffect`。需要注意的是，这里是周期逻辑执行回调，并非直接驱动 UI 跳字的展示事件，也不能将所有周期效果一概等同于伤害逻辑。界面端在调用 `GetTimeRemaining` 计算剩余时间时，并不会直接读取本地 timer 的剩余秒数：当获取到有效的 `GameState` 时，代码会以 `TimeStarted` + `Duration` 减去 `GetServerWorldTimeSeconds()` 的差值进行推算，再通过 `FMath::Max` 限制下限为 0；只有在拿不到 `GameState` 的情况下，才会回退返回原始的 `Duration`。沿用上文的例子，假设服务器在 100 秒开启一个持续 8 秒的效果，那么在 103 秒读取时预期剩余 5 秒，到了 108 秒及以后则归零。这一数值是根据同步下来的起始时间戳与估算的服务器时间推导出的预期结果，并非实机抓包复现的实验数据。 [效果持续与周期定时器](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionEffect.cpp#L13-L29) · [剩余时间展示使用的时钟](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionEffect.cpp#L51-L60)

继续向上追溯父类 `URogueAction` 可以看到，`TimeStarted` 参与了网络属性复制。在这份固定提交的代码中，`StartAction_Implementation` 先是在 `GetOwningComponent()->GetOwnerRole() == ROLE_Authority` 的权限分支内执行了一次 `TimeStarted = GetWorld()->TimeSeconds` 赋值，紧接着在走出该条件判断后，又无条件执行了完全相同的赋值语句。在分析这段逻辑时，如果客户端同样走到了启动路径，本地的 World 时间就有可能与服务器复制过来的权威起点产生写入竞争；这属于基于静态源码的风险推演，并不代表已经实际捕获到了竞态现场或复现了具体缺陷。因此，在排查倒计时 UI 发生跳变的问题时，更稳妥的做法是先打点记录究竟是哪一端、在什么时刻最后改写了 `TimeStarted`，区分开网络属性复制更新与本地启动赋值的时机，而不要直接将问题归咎于服务器时钟同步不准。 [动作开始时写入时间](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L8-L24) · [开始时间参与复制](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L65-L72)

<span id="让测试覆盖迟到的观察者" aria-hidden="true"></span>

## 覆盖迟到观察者的验证方法

为了验证这套时间同步机制在各种接入时机下是否可靠，测试不能只停留在效果刚触发的瞬间。在验证时，可以分别在灼烧刚开始、效果已经过半时打开状态面板，并专门安排一名客户端在效果持续期间中途加入战局。在测试过程中，需要同步记录下原始的开始时间戳、服务器估算时间、UI 实际显示的剩余秒数，以及后台逻辑上的灼烧效果是否依然处于激活状态。只有将底层的时间起点读取与前端的界面显示逻辑拆开对照，才能敏锐地捕捉到“实际效果明明按时结束了，界面文字却刚从 8 秒开始重新倒数”这类隐蔽缺陷。

<span id="对读位置" aria-hidden="true"></span>

## 源码与课程章节对读位置

若要结合具体上下文深入核对上述实现细节，可以将课程字幕定位到 Lecture 18 第 02 节的 12:31 处（讲解效果启动逻辑）以及 Lecture 25 第 03 节的 03:00 处（讲解服务器时间获取）。相关的参考代码则固定在 Shuyang Xing 的个人学习提交 `be43c84` 中，可供逐行对照阅读。
