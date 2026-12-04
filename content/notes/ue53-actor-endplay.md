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

在 UE 编辑器里测试一个会绑定委托的 Actor，结束测试时，代码得收回运行期间建立的关系。关卡里主动销毁一次对象和点击停止 PIE 都会让它离开当前世界。下面故意只改变退出方式，观察哪些清理入口真的运行了。

**在这次 UE 5.3.2 实测中，正常停止 PIE 时，仍在场的 Actor 收到 `EndPlay(EndPlayInEditor)` 和 `OnEndPlay`。它的 `Destroyed()` 覆盖与 `OnDestroyed` 监听都没有运行。** 同一局内主动对另一个实例调用 `Destroy()`，这两个入口都会运行，且退出原因为 `Destroyed`。[Epic 的生命周期说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3) · [原生 Destroyed 的调用范围](https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/GameFramework/AActor/Destroyed?application_version=5.3)

容易答错的是另一个追问：“`Destroyed` 和 `EndPlay` 谁先？”有人在原生 C++ 覆盖的第一行打日志，有人在蓝图红色事件上打日志，得到的答案完全可以相反。以下记录会指明每次观察的是哪一层。

## 两份相同的 Actor，只改变退出方式

实验使用 Windows 上的 Launcher UE **5.3.2，CL 29314046**。在独立空白项目的默认引擎地图启动单个 Play In Editor 世界。测试等待世界开始运行，然后生成同一个原生 Actor 类的两个实例。它们都在 `BeginPlay` 里绑定自己的两个动态委托，并在 `BeginPlay`、`EndPlay`、`Destroyed` 的 `Super` 调用前后记录函数名。第一次操作对实例 `LifeExplicit` 调用 `Destroy()`。第二次操作请求编辑器正常停止这局 PIE，`LifeStop` 一直存活到此时。

独立启动编辑器运行两次，自动化测试均通过，两次回调日志顺序一致。下表省略了共同前缀。每个实例都先记录到一次 `BeginPlay.enter` 与 `BeginPlay.return`。

| 此后观察到的顺序 | 对 LifeExplicit 调用 Destroy() | 停止 PIE 时的 LifeStop |
| ---: | --- | --- |
| 1 | 进入原生 `Destroyed()` | 进入 `EndPlay(EndPlayInEditor)` |
| 2 | 进入 `EndPlay(Destroyed)` | `OnEndPlay(EndPlayInEditor)` 广播到监听者 |
| 3 | `OnEndPlay(Destroyed)` 广播到监听者 | 从 `EndPlay` 返回 |
| 4 | 从 `EndPlay` 返回 | 本轮该实例的记录至此结束 |
| 5 | `OnDestroyed` 广播到监听者 | — |
| 6 | 从原生 `Destroyed()` 返回，随后 `Destroy()` 调用返回 | — |

`EndPlay` 的原因比一个“已销毁”布尔值更有用。比如退出本局时需要解绑交互面板，而主动拆除一台设备时还要更新任务进度。两种路径都需要解绑，只有实际达成拆除规则才应该影响任务计数。即使收到 `Destroyed` 原因，也不能仅凭这个枚举判断设备是被玩家拆掉、被脚本移除，还是寿命到期后被销毁。[UE 5.3 的结束原因枚举](https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Runtime/Engine/Engine/EEndPlayReason__Type?application_version=5.3) · [Actor 生命周期的结束情形](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3)

## 为什么 C++ 的入口与蓝图通知顺序不同？

下面是探针中最关键的几行，`Trace` 只是记录实例名与标记。把日志放在不同侧，相当于把秒表开在不同的位置。

```cpp
void ALifeProbeActor::Destroyed()
{
    Trace(TEXT("Destroyed.enter"));   // 派生类刚进入原生函数
    Super::Destroyed();               // 显式销毁路径的 EndPlay 在此期间发生
    Trace(TEXT("Destroyed.return"));  // 此时 OnDestroyed 监听者也已运行
}
```

结合本机 5.3.2 对应源码可解释日志。显式销毁路径在 `LevelActor.cpp` 的 `UWorld::DestroyActor` 中调用 Actor 的原生 `Destroyed()`。父类 `AActor::Destroyed` 在 `Actor.cpp` 中先经 `RouteEndPlay` 分派结束，再触发供蓝图实现的 `ReceiveDestroyed`，然后广播 `OnDestroyed`。在前一段的父类 `EndPlay` 内，则先分派 `ReceiveEndPlay`，再广播 `OnEndPlay`。正常停止 PIE 走编辑器 `PlayLevel.cpp` 的世界清理路径，以 `EndPlayInEditor` 原因分派结束。[Epic 的 Blueprint Event End Play](https://dev.epicgames.com/documentation/en-us/unreal-engine/events-in-unreal-engine?application_version=5.3#eventendplay) · [Blueprint Event Destroyed](https://dev.epicgames.com/documentation/en-us/unreal-engine/events-in-unreal-engine?application_version=5.3#eventdestroyed)

因此，原生覆盖第一行观察到 `Destroyed.enter` 在前，蓝图的 Event Destroyed 却在 Event End Play 之后得到分派。表中是**实际测到的原生覆盖和委托日志**。蓝图两个事件的相对位置由同版引擎源码核对，实验 Actor 没有蓝图子类。Epic 还把 UObject 的垃圾回收列为后续阶段，这张表不能用来判断对象内存在哪一刻释放。[Epic 的生命周期与垃圾回收说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-actor-lifecycle?application_version=5.3)

## 运行同一份 C++ 实验

下载并解压最小工程，用 UE 5.3.2 编译编辑器目标并打开 `LifeProbe.uproject`。在 Session Frontend 的 Automation 页选择 `GameDevX.ActorLifetime` 运行。Output Log 中筛选 `LogTemp: Display: LIFE`，可以看到两个实例从 BeginPlay 到各自结束的完整顺序。压缩包包含七个配置与源码文件，大小为 3,776 字节。[下载实验工程（ZIP）](/labs/ue53-actor-endplay-repro.zip)

## 在自己的蓝图里验证

1. 新建一个 Actor 蓝图，在 Event BeginPlay、Event End Play 和 Event Destroyed 后各接一次 Print String，并打开 **Print to Log**。End Play 的 `End Play Reason` 一起打印。三个入口都附上实例名。
2. 在空白地图放两个该类实例。给其中一个配置明确的输入或关卡事件，PIE 运行后只对它调用 Destroy Actor。等日志出现后，再点编辑器 **Stop**，观察另一个实例。
3. 在 Output Log 里按实例名区分两组日志。显式移除的一组预计出现 BeginPlay、End Play（Destroyed）、Destroyed。留到 Stop 的一组预计出现 BeginPlay、End Play（EndPlayInEditor）。若记录不同，先写下引擎版本、运行模式、Actor 是否已开始游戏，以及观察点究竟是原生覆盖、委托还是蓝图事件。

面试时可以这样回答：“准备在 Actor 离开世界时释放的订阅，我会在 `EndPlay` 处理。需要区分退出途径就读 Reason。被击破、完成交互等具体玩法结果在业务动作成功处记录。要谈顺序，还得先说明我观察的是原生 `Destroyed()` 的入口、蓝图事件还是委托。”