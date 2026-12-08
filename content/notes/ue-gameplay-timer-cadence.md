---
title: "五秒后重生，为什么服务器和 HUD 会差半拍？"
subtitle: "用 GameMode 的一次性 Timer 理清委托、帧内调度、网络到达时间与倒计时的职责。"
kind: "教程精读"
group: "Tom Looman"
categories: ["engine", "authors", "source"]
sourceAuthors: ["Tom Looman", "Epic Games", "Dan Kestranek"]
keywords: "FTimerManager SetTimer FTimerDelegate bMaxOncePerFrame TickGroup GameThread 帧时间 定时器 服务器时钟 倒计时 重生"
status: "全文与源码对照"
related: ["ue-umg-event-invalidation", "looman-framework-lifetime"]
sources: [{"label":"Tom Looman · Using C++ Timers in Unreal Engine","url":"https://tomlooman.com/unreal-engine-cpp-timers/"},{"label":"Epic · Game Mode and Game State，含同步服务器时钟","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/game-mode-and-game-state-in-unreal-engine"},{"label":"GASDocumentation · HeroDied","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L24-L43"},{"label":"GASDocumentation · 倒计时 RPC 声明","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Player/GDPlayerController.h#L31-L35"}]
---

一次击杀发生后，玩家进入观战视角，屏幕上的 HUD 开始倒数五秒准备重生。然而在实际对局里，有的客户端最后一秒还没跳完，服务器就已经把角色重新放回了战场。排查这类时间偏差时，第一步应该在纸上画出两条独立的时间轴：服务器从确认角色死亡那一刻起算重生时机，而客户端必须等状态数据跨过网络抵达后才能启动显示。此外，两条时间轴上都必须标出各自的帧刻度——即便 Timer 计时到期，回调逻辑的真正执行依然受制于游戏线程的帧内调度。下面我们结合虚幻引擎 5.3 的 GASDocumentation 示例项目，把两端的时间线拆开看清楚。

<span id="顺着五秒钟走一遍" aria-hidden="true"></span>

## 拆解两端的五秒倒计时

在 GASDocumentation 的 `AGASDocumentationGameMode::HeroDied` 函数中，服务器首先让阵亡玩家的控制器接管旁观 Pawn，随后将该控制器作为参数绑定到 `RespawnHero` 回调上，并依据 `RespawnDelay` 设定延迟执行；与此同时，代码会另行向该角色所属的 PlayerController 发送倒计时时长。由于 GameMode 只驻留在服务器上，而界面刷新由客户端收到 RPC 后触发，网络传输耗时直接导致这两个「五秒」未必从同一瞬间起步。该项目的头文件注释也明确提示了这一误差。[HeroDied 的调度](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L24-L43) · [客户端 RPC](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Player/GDPlayerController.h#L31-L35)

下面的代码片段展示了服务器端的调度逻辑（为便于阅读进行了换行并补充了中文注释）。需要注意的是，这里的 `FTimerHandle` 仅声明为局部变量；虽然函数返回后 Timer Manager 依然会正常管理该计时器，但局部句柄意味着函数外部的其他逻辑很难通过它中途取消这次重生请求。

```cpp
// 把要重生的 Controller 一起交给延迟回调。
RespawnDelegate = FTimerDelegate::CreateUObject(
    this, &AGASDocumentationGameMode::RespawnHero, Controller);
// 最后一个 false 表示单次触发。到期执行的工作仍在游戏线程。
GetWorldTimerManager().SetTimer(
    RespawnTimerHandle, RespawnDelegate, RespawnDelay, false);
```



## 设为五毫秒，能获得多细的时间精度

仅仅缩小计时器间隔并不能突破引擎帧率的物理边界。Looman 指出，世界的 Timer Manager 在游戏线程的 PostPhysics 与 PostUpdateWork 阶段之间执行更新。假设游戏稳定运行在 60 帧，单帧耗时约为 16.7 毫秒；此时若设置一个间隔 5 毫秒的循环计时器，它在单次帧更新中就可能被连续触发多次。查阅日志会发现这些回调共享完全相同的帧号，屏幕画面在它们之间并不会刷新。另一方面，如果某个依赖方在当前帧更早的 Tick Group 中已经读取过位置数据，计时器在稍后阶段改写的值也只能等到下一帧读取时才能生效。[Looman 的 Tick 时序、高频计时器和帧耗时讨论](https://tomlooman.com/unreal-engine-cpp-timers/)

针对高频回调堆积，资料中提到 UE 5.4 引入了 `bMaxOncePerFrame` 选项，可用于限制循环计时器每帧最多触发一次；由于本例项目基于 UE 5.3，开发者在移植或应用时必须注意版本差异。 [教程的版本说明](https://tomlooman.com/unreal-engine-cpp-timers/) · [样例的引擎版本](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/GASDocumentation.uproject#L3)更重要的是，强行限制回调次数会改变玩法层面的语义：跳过三次重复的 UI 文本刷新通常无关紧要，但若跳过三次按固定规则结算的逻辑步进，就可能导致资源漏算。若服务端业务必须补足步数，代码就应当明确维护累计时间、固定步长以及允许的补算上限。此外，如果某帧因集中更新大量对象而产生性能尖峰，单纯把任务塞进 Timer 依然会在到期帧留下尖峰；更稳妥的做法是将允许延后的计算按帧分摊，并重新测量最慢帧耗时。

<span id="让重建的界面继续倒数" aria-hidden="true"></span>

## 用服务器截止时刻对齐界面与重生

设想玩家在死亡等待的第三秒才打开 HUD，此时界面必须能直接查到当前是否处于等待状态以及还剩多少秒。要彻底消除传输起点不同步与中途重建界面丢失进度的问题，应当让服务器保存统一的截止时刻，把触发重生的玩法逻辑与刷新倒计时的显示逻辑解耦。

* **服务端写入状态并把控玩法：** 服务器开始等待时，在可复制给拥有者的玩家状态中写入「等待中」标记与服务器世界时间下的截止时刻，同时照常安排一次性 Timer。最终由服务器到期执行重生并撤销等待状态。这样即便 HUD 在倒计时中途才创建，也能立刻读取到准确进度。
* **客户端按世界时间重采样：** 客户端收到状态复制通知时立即刷新一次界面，并在等待期间按自身的显示精度重新计算剩余时长。下面的示例展示了如何计算整数秒（调用前已确保 GameState 有效），且首次创建 HUD 与后续收到复制通知均可复用同一个刷新函数。

```cpp
// 截止值和当前值都在服务器世界时间的坐标系中。
const double Now = GameState->GetServerWorldTimeSeconds();
const double Remaining = FMath::Max(0.0, RespawnEndsAt - Now);
// 遇到慢帧也能直接显示当前剩余秒数，避免按回调次数递减。
const int32 DisplaySeconds = FMath::CeilToInt(Remaining);
```

将显示逻辑与玩法触发拆开后，界面状态流转和资源清理也需要配套完善：

* **区分零秒显示与正式复活：** 把倒计时归零和角色真正重生当作两个独立状态处理。当客户端显示已到零秒但服务器尚未确认重生完成时，界面可以过渡显示「等待进入」。同时，一旦涉及游戏暂停、时间膨胀或跨地图旅行，团队必须先明确规则究竟依据模拟时间还是真实时间；上述代码采用世界模拟时间，从而在同一世界内对齐服务器与客户端的时钟。[Epic 的 Game State 时钟说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-mode-and-game-state-in-unreal-engine)
* **管好控制器生命周期与清理路径：** 如果玩法支持在等待期间取消重生、玩家中途离线或重新分配角色，就应当为每名玩家单独保存句柄，并在对应的退出路径及时清理；回调真正执行时，还需再次校验目标控制器以及当次等待状态是否依然有效，因为绑定对象是 GameMode，而作为参数传入的 Controller 拥有独立的生命周期。同样，客户端负责刷新界面的显示计时器也必须在等待结束或界面销毁时清理干净。



## 怎样复现并定位误差

在整理实验日志时，建议把「服务器安排重生的时刻」「客户端收到状态的时间」以及「回调实际执行的帧号」拆成三列独立记录。如果人为增加网络延迟后，主要拉大的是第一列与第二列的差值，就应优先排查网络传输与显示所依据的时钟源；如果单次帧更新内集中出现多次短周期回调，再重点检查帧内计时器调度。这种分列对比能有效避免把所有时间偏差都盲目归咎于 Timer 的设定值。

要系统复现并定位这类误差，可以启动一个独立服务端与一个客户端，完整抓取四个关键时间节点：服务器设定截止值、客户端收到状态、客户端显示数字归零，以及服务器正式开始重生。记录时，客户端应保存同步过来的服务器世界时间，同时附带本机帧号以便辨认同帧内的多次回调。

测试建议依次覆盖三种场景：正常网络环境、人为增加网络延迟，以及在等待中途关闭再重新打开 HUD。观察结果时可按以下线索逐步排查：

* 若重新打开后的 HUD 总是重新从 5 开始倒数，检查客户端是否只消费了一次性的时长通知，而未读取持续同步的截止状态。
* 若倒计时数字表现准确，但角色重生依然稳定晚了一帧，重点核查服务器的到期帧号与游戏线程的实际执行阶段。
* 在开发构建中，可利用控制台命令 `listtimers` 查看当前活跃的计时器列表，再配合单位为秒的 `TimerManager.DumpTimerLogsThreshold` 筛选出耗时过高的回调函数。 [Looman 的调试方法](https://tomlooman.com/unreal-engine-cpp-timers/)

以上是一套用于定位误差的复现实验方法，具体的毫秒级偏差数值仍需结合两端实际运行记录来测算。
