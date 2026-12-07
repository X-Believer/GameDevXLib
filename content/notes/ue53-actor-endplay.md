---
title: "按停止 PIE，Actor 还会收到 Destroyed 吗？"
subtitle: "UE 5.3.2 双场景实测。把原生 Destroyed()、蓝图 Event Destroyed 与 OnDestroyed 委托放回各自的调用位置。"
kind: "源码走读"
group: "UE 对象生命周期"
categories: ["engine","source"]
keywords: ["Unreal Engine 5.3.2","Actor 生命周期","BeginPlay","EndPlay","Destroyed","OnEndPlay","OnDestroyed","ReceiveDestroyed","RouteEndPlay","EndPlayInEditor","PIE","EEndPlayReason","垃圾回收","Gameplay Framework"]
sourceAuthors: ["Epic Games"]
status: "双场景 PIE 实测"
sources:
  - label: "Epic · UE 5.3 Actor Lifecycle"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3"
  - label: "Epic · AActor::Destroyed · UE 5.3"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/GameFramework/AActor/Destroyed?application_version=5.3"
  - label: "Epic · EEndPlayReason::Type · UE 5.3"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/Engine/EEndPlayReason__Type?application_version=5.3"
  - label: "Epic · Blueprint Events · UE 5.3"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/events-in-unreal-engine?application_version=5.3"
related: ["looman-framework-lifetime","ue-gameplay-timer-cadence","gas-7"]
---

在 Unreal Engine 编辑器中测试一个会绑定动态委托的 Actor 时，一旦测试结束，代码必须回收运行期间建立的引用关系。关卡运行时主动销毁对象，以及直接点击停止 PIE，都会让 Actor 离开当前世界，但两者走过的清理路径并不相同。

在这次 UE 5.3.2 的测试中，正常点击停止 PIE 后，仍留在关卡中的 Actor 会进入 `EndPlay(EndPlayInEditor)` 并广播 `OnEndPlay`，而原生的 `Destroyed()` 覆写与 `OnDestroyed` 委托监听均未触发。同一局测试里，对另一个实例主动调用 `Destroy()` 则会依次走通这两个入口，并且传入的结束原因为 `Destroyed`。[Epic 的生命周期说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3) [原生 Destroyed 的调用范围](https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/GameFramework/AActor/Destroyed?application_version=5.3)

讨论回调的先后顺序时，必须先指明观察点所在的位置。在 C++ 的 `Destroyed()` 覆写第一行打印日志，记录的是刚进入原生函数的时刻；而蓝图的 Event Destroyed 是在该函数执行到内部稍后阶段才被分派出来的。不同层级的观察点所指的「Destroyed」，实际落在调用链的不同行上。

<span id="两份相同的-actor只改变退出方式" aria-hidden="true"></span>
## 两组相同 Actor 的对照实测

本次测试基于 Windows 平台的 Launcher 版 UE 5.3.2（CL 29314046），在独立空白项目的默认地图中启动一个 PIE 世界。世界开始运行后，场景中会生成同一个原生 Actor 类的两个实例，它们在 `BeginPlay` 中各自绑定两个动态委托，并在 `BeginPlay`、`EndPlay` 与 `Destroyed` 调用 `Super` 的前后分别输出标记日志。

测试流程故意只改变退出方式：运行期间先对 `LifeExplicit` 主动调用 `Destroy()`，随后再让编辑器正常停止整局 PIE，让一直留在场内的 `LifeStop` 随世界清理退出。

独立启动编辑器并运行两次自动化测试后，两次均顺利通过，且回调日志的触发顺序完全一致。两个实例在退出前均先记录了一组 `BeginPlay.enter` 与 `BeginPlay.return`，下表省略了这些共同前缀，列出后续观察到的生命周期顺序。

| 此后观察到的顺序 | 对 LifeExplicit 调用 Destroy() | 停止 PIE 时的 LifeStop |
| ---: | --- | --- |
| 1 | 进入原生 `Destroyed()` | 进入 `EndPlay(EndPlayInEditor)` |
| 2 | 进入 `EndPlay(Destroyed)` | `OnEndPlay(EndPlayInEditor)` 广播到监听者 |
| 3 | `OnEndPlay(Destroyed)` 广播到监听者 | 从 `EndPlay` 返回 |
| 4 | 从 `EndPlay` 返回 | 本轮该实例的记录至此结束 |
| 5 | `OnDestroyed` 广播到监听者 | — |
| 6 | 从原生 `Destroyed()` 返回，随后 `Destroy()` 调用返回 | — |

把清理逻辑放在 `EndPlay` 并读取退出原因，往往比单独依赖一个“是否已销毁”的布尔标记更可靠。例如，无论是退出当前测试局还是在游戏中主动拆除一台设备，代码都需要解绑交互面板；但只有真正满足拆除规则时，才应该推进任务计数。需要注意的是，即便收到了 `Destroyed` 原因，也无法单凭这个枚举值区分设备是被玩家破坏、被脚本移除，还是因为生命周期到期而自动销毁。[UE 5.3 的结束原因枚举](https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/Engine/EEndPlayReason__Type?application_version=5.3) [Actor 生命周期的结束情形](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3)

<span id="为什么-c-的入口与蓝图通知顺序不同" aria-hidden="true"></span>
## 为什么 C++ 入口与蓝图通知的顺序不同？

探针代码中最关键的部分位于 `Destroyed()` 覆写内部，其中 `Trace` 仅用于记录当前实例名与状态标记。将日志埋在 `Super` 调用的不同侧，相当于把秒表掐在了执行链的不同节点上。

```cpp
void ALifeProbeActor::Destroyed()
{
    Trace(TEXT("Destroyed.enter"));   // 派生类刚进入原生函数
    Super::Destroyed();               // 显式销毁路径的 EndPlay 在此期间发生
    Trace(TEXT("Destroyed.return"));  // 此时 OnDestroyed 监听者也已运行
}
```

对照本机 UE 5.3.2 的引擎源码可以理清这条调用链。当代码执行显式销毁时，`LevelActor.cpp` 中的 `UWorld::DestroyActor` 会直接调用 Actor 的原生 `Destroyed()`。进入 `Actor.cpp` 的父类实现后，引擎先通过 `RouteEndPlay` 分派结束流程，随后才触发蓝图的 `ReceiveDestroyed` 事件，最后广播 `OnDestroyed` 委托；而在父类 `EndPlay` 内部，则是先分派 `ReceiveEndPlay`，再广播 `OnEndPlay`。相比之下，正常停止 PIE 走的是 `PlayLevel.cpp` 的世界清理路径，它会直接以 `EndPlayInEditor` 为原因分派结束流程，不会经过 `Destroyed()`。[Epic 的 Blueprint Event End Play](https://dev.epicgames.com/documentation/en-us/unreal-engine/events-in-unreal-engine?application_version=5.3#eventendplay) [Blueprint Event Destroyed](https://dev.epicgames.com/documentation/en-us/unreal-engine/events-in-unreal-engine?application_version=5.3#eventdestroyed)

前文表格记录的是 C++ 原生覆写与多播委托的实测结果，因此 `Destroyed.enter` 早于 `EndPlay` 的入口；但如果观察对象是蓝图事件，Event Destroyed 实际上排在 Event End Play 之后。这一蓝图顺序由同版本引擎源码的调用次序决定，本次测试用的原生探针类本身并未派生蓝图子类。此外，对象内存究竟何时被真正回收属于后续的垃圾回收阶段，需要单独设计测试进行测量。[Epic 的生命周期与垃圾回收说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3)

<span id="运行同一份-c-实验" aria-hidden="true"></span>
## 在本地复现 C++ 与蓝图实验

如果希望在本地复现上述 C++ 实验，可以下载并解压最小测试工程（压缩包内含七个配置与源码文件，大小为 3,776 字节），使用 UE 5.3.2 编译编辑器目标并打开 `LifeProbe.uproject`。随后在 Session Frontend 的 Automation 面板中选择 `GameDevX.ActorLifetime` 运行测试，并在 Output Log 中筛选 `LogTemp: Display: LIFE`，即可看到两个实例从 `BeginPlay` 到各自退出的完整日志序列。[下载实验工程（ZIP）](/labs/ue53-actor-endplay-repro.zip)



## 在自己的蓝图里验证

你也可以直接在自己的蓝图项目中验证这一行为：

1. 新建一个 Actor 蓝图，在 Event BeginPlay、Event End Play 与 Event Destroyed 后各连接一个 Print String 节点并勾选 Print to Log，同时将 End Play 的 `End Play Reason` 一并打印出来，三个入口的日志都附上当前实例名。
2. 在空白地图中放入两个该蓝图类的实例，为其中一个绑定特定的输入或关卡事件，使其在 PIE 运行后主动调用 Destroy Actor；待日志输出后，再点击编辑器的 Stop 按钮观察另一个实例。
3. 在 Output Log 中按实例名分别核对两组日志：显式销毁的实例预计依次输出 BeginPlay、End Play（Destroyed）与 Destroyed；留到点击 Stop 才退出的实例则预计只输出 BeginPlay 与 End Play（EndPlayInEditor）。如果实测结果与预期不同，建议先记录当前的引擎版本、运行模式、Actor 是否已经进入游戏，以及观察点究竟是原生覆写、动态委托还是蓝图事件。

如果在技术面试中被问到相关问题，可以这样组织回答：凡是需要在 Actor 离开世界时释放的事件订阅，统一放在 `EndPlay` 中处理；需要区分退出途径时，直接读取传入的 `EndPlayReason`；至于被击破、完成交互等具体玩法结果，则在对应的业务动作成功处单独记录；而一旦涉及回调顺序，必须先明确自己观察的是原生 `Destroyed()` 入口、蓝图事件还是委托广播。
