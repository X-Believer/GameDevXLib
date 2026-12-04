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

一次击杀之后，玩家进入观战，HUD 显示五秒后重生。有的客户端最后一秒还没数完，服务器已经让角色回来了。排查时先画两条时间轴。服务器从确认死亡起决定何时重生，客户端从收到数据后才开始显示。还要在各自时间轴上留出帧刻度，Timer 到期时真正执行也要等游戏线程调度。下面用 UE 5.3 的 GASDocumentation 串起这两个环节。

## 顺着五秒钟走一遍

GASDocumentation 的 `AGASDocumentationGameMode::HeroDied` 先让控制器接管旁观 Pawn，然后把该控制器作为参数绑定给 `RespawnHero`，以 `RespawnDelay` 安排一次回调。代码另行向拥有者的 PlayerController 发送倒计时时长。GameMode 在服务器上运行，玩家界面在客户端处理 RPC。网络传递花掉的时间，使这两个「五秒」可能从不同的时刻开始。项目头文件的注释已经点出了这个误差。[HeroDied 的调度](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L24-L43) · [客户端 RPC](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Player/GDPlayerController.h#L31-L35)

下面摘取调度的两行，换行和中文注释用于阅读。这里的 `FTimerHandle` 是局部变量，函数返回后计时器仍由 Timer Manager 管理。局部句柄带来的限制是此函数之外的逻辑难以通过这个句柄取消该次请求。

```cpp
// 把要重生的 Controller 一起交给延迟回调。
RespawnDelegate = FTimerDelegate::CreateUObject(
    this, &AGASDocumentationGameMode::RespawnHero, Controller);
// 最后一个 false 表示单次触发。到期执行的工作仍在游戏线程。
GetWorldTimerManager().SetTimer(
    RespawnTimerHandle, RespawnDelegate, RespawnDelay, false);
```

## 设为五毫秒，能获得多细的时间精度

Looman 指出，世界的 Timer Manager 在游戏线程的 PostPhysics 和 PostUpdateWork 之间更新。假设游戏持续以 60 帧运行，一帧约为 16.7 毫秒。一个循环间隔为 5 毫秒的计时器，在一次更新里可能连续调用数次。记录日志会发现它们共享同一个帧号，屏幕没有在这些回调之间刷新。如果某个依赖者在该帧更早的 Tick Group 已经读完位置，计时器稍后改写的值也只能等它下次读取。[Looman 的 Tick 时序、高频计时器和帧耗时讨论](https://tomlooman.com/unreal-engine-cpp-timers/)

源文列出 UE 5.4 起的 `bMaxOncePerFrame`，可以限制循环计时器每帧最多调用一次。本例项目声明 UE 5.3，应用时要区分版本。限制回调次数也会改变玩法语义。跳过三次相同的文本刷新通常没关系，跳过三个按规则结算的步进可能会少算资源。若服务端必须补足步数，要明确累计时间、步长和允许的补算上限。若在某帧一次性更新大量对象造成尖峰，仅把工作移进 Timer 仍会留下尖峰，可按帧分摊允许延后的工作，再测最慢帧。[教程的版本说明](https://tomlooman.com/unreal-engine-cpp-timers/) · [样例的引擎版本](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/GASDocumentation.uproject#L3)

## 让重建的界面继续倒数

如果玩家在等待第三秒才打开 HUD，它需要能查询当前等待状态和剩余时间。可以让服务器保存截止时刻，把触发玩法和刷新文本分别交给两端。

1. 服务器开始等待时，在可复制给拥有者的玩家状态中写入「等待中」和服务器世界时间的截止值，并安排原有一次性 Timer。由服务器完成重生、撤销等待状态。这允许 HUD 在重生倒计时中途创建后仍能读到当前状态。
2. 客户端拿到该状态时立即刷新，在等待期间按显示精度重新取样。下面是显示整数秒的示例，调用前已确认 GameState 可用。首次创建 HUD 和复制通知走同一个刷新函数。

```cpp
// 截止值和当前值都在服务器世界时间的坐标系中。
const double Now = GameState->GetServerWorldTimeSeconds();
const double Remaining = FMath::Max(0.0, RespawnEndsAt - Now);
// 遇到慢帧也能直接显示当前剩余秒数，避免按回调次数递减。
const int32 DisplaySeconds = FMath::CeilToInt(Remaining);
```

3. 把显示零秒和玩法重生分别处理。服务器尚未确认完成时，界面可以显示「等待进入」。暂停、时间膨胀和跨地图旅行时要先决定规则使用模拟时间还是真实时间。上例采用世界模拟时间，在同一世界内对齐服务器与客户端。[Epic 的 Game State 时钟说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-mode-and-game-state-in-unreal-engine)
4. 若支持等待期间取消、离线或重新分配角色，为每名玩家保存句柄，在对应退出路径清理，回调再验证目标控制器和这次等待是否仍有效。绑定对象是 GameMode，作为参数传入的 Controller 有自己的生命周期。界面的显示刷新计时器也应在状态结束或界面释放时清理。

写实验日志时，把安排重生的服务端时间、客户端接收时间和回调真正执行的帧号分成三列。人工延迟增加后若主要改变第一列与第二列之间的差，就先检查传输与显示依据。若同一次更新里出现多次短周期回调，再看帧内计时器调度。这样能避免把所有偏差都归到 Timer 的设定值上。

## 怎样复现并定位误差

开一个独立服务端与一个客户端，分别记录服务器设定截止值、客户端收到状态、客户端数字归零和服务器开始重生四个时刻。客户端记录同步的服务器世界时间，同时保留本机帧号以辨认同帧多次回调。依次测试正常网络、增加延迟、等待中关闭再打开 HUD。若 HUD 总从五开始，查是否只消费了一次性时长消息。若数字正确、重生仍晚一帧，查服务器到期帧和实际执行阶段。开发构建可用 `listtimers` 查看当前计时器，再用单位为秒的 `TimerManager.DumpTimerLogsThreshold` 筛选耗时回调。这是一组复现实验，具体误差需从两端运行记录中取得。[Looman 的调试方法](https://tomlooman.com/unreal-engine-cpp-timers/)
