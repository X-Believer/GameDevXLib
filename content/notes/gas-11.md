---
title: "同一个 HUD 重新挂回视口，为什么一次属性变化会刷新两次？"
subtitle: "面试官只改了一次生命值，界面却播了两次动画。沿着 ASC、异步代理和 Widget 三个对象定位多出来的订阅。"
kind: "面试题"
group: "项目追问"
categories: ["engine", "gas", "source"]
keywords: ["GAS", "GASDocumentation", "UMG", "HUD", "属性监听", "重复绑定", "重复回调", "NativeConstruct", "NativeDestruct", "AsyncTaskAttributeChanged", "AddUObject", "RemoveAll", "EndTask", "垃圾回收", "ASC", "UI"]
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "项目源码与 PIE 实测"
related: ["gas-2", "gas-4", "gas-7"]
sources:
  - label: "GASDocumentation · README 的属性监听与 HUD 清理"
    url: "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-a-changes"
  - label: "GASDocumentation · 属性监听节点的创建、转发与结束"
    url: "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp"
  - label: "GASDocumentation · 控制器创建与初始化 HUD"
    url: "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L11-L56"
  - label: "Epic · UE 5.3 多播委托与 UObject 弱引用"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/multicast-delegates-in-unreal-engine?application_version=5.3"
  - label: "Epic · UE 5.3 UserWidget 的 Construct 与 Destruct"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/UserWidget?application_version=5.3#unreal.UserWidget.construct"
---

## 面试题

用户在角色头顶看到一次回血，HUD 上的回血动画却播了两遍。最近的 UI 改动让同一个面板可以移出视口再挂回来。有人提议把属性变化通知改成只在服务器发送。你会先在什么位置计数？怎样区分同一面板创建了两个监听代理，还是一个代理订阅了同一属性两次？

## 参考回答

我会先让测试只改一次属性，同时在 ASC 的属性变化委托和 Widget 的接收函数各加一个计数器。前者收到一次、后者收到两次，重复就出现在两者之间。再记录面板对象、代理对象、属性名和进入或退出视口的次数。两个不同代理把同一变化转给同一个面板，说明旧订阅仍有效。如果第一次打开就出现两个回调，而且只有一个代理，接下来查创建代理时传入了哪些属性。[项目的属性变化节点](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L6-L62)

这里讨论的是在本地工作目录中名为 GASShooter 的 **tranek/GASDocumentation** 示例。它的控制器创建 HUD 前会检查已保存的 `UIHUDWidget`，创建后还会主动写入一次当前生命、法力等显示值。因此，“画面更新了两次”本身无法区分初值刷新、重复创建面板和重复广播。README 说明原 HUD 在 Widget 的 Destruct 事件结束这些异步监听。下面用独立面板有意改变接线，检验这个约定对结果有什么影响。[控制器创建与初值刷新](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L11-L56) · [README 的 HUD 用法](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-a-changes)

## 一次监听机会经过两个委托

`ListenForAttributeChange` 每调用一次都会 `NewObject` 创建新代理。它把代理的成员函数加入 ASC 的指定属性委托。属性变化时，该函数又通过代理自己的 `OnAttributeChanged` 动态多播，把旧值与新值传给 Widget。于是同一面板可以只存在一份，却同时经由代理 A 和代理 B 收到同一次变化。下面节选的是项目数组重载的循环，注释为本站所加。[注册代码](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L23-L40) · [代理转发](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L59-L62)

```cpp
for (FGameplayAttribute Attribute : Attributes)
{
    // 数组的每一项都会追加一条 ASC → 当前代理的绑定。
    // 同一 Health 出现两次时，Widget 只订阅代理一次也会收到两次转发。
    AbilitySystemComponent->GetGameplayAttributeValueChangeDelegate(Attribute)
        .AddUObject(WaitForAttributeChangedTask, &UAsyncTaskAttributeChanged::AttributeChanged);
}
```

`EndTask` 在已记录属性的委托上执行 `RemoveAll(this)`，这里的 `this` 是接收 ASC 通知的代理。对 A 执行这一步，可以清掉同一委托上指向 A 的多条绑定。对 B 执行这一步，A 的绑定仍由 A 自己负责。UE 的 `AddUObject` 使用弱引用，ASC 的委托本身也不会替 Widget 强持有代理。[项目的 EndTask](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L43-L57) · [Epic 多播委托说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/multicast-delegates-in-unreal-engine?application_version=5.3)

## 把同一 Widget 连续装拆两次

本站在 UE 5.3.2 的独立单人 PIE 工程中原样编译了该项目的属性代理。每组用同一个真实 `UUserWidget`，依次执行加入视口、移出、重新加入、再次移出。等到相应的 `NativeConstruct` 或 `NativeDestruct` 确实发生，再把一个测试属性加 1。ASC 上的独立观察者在表中每个格子都只收到 **1 次**。表内数字是面板接收函数的次数，两次独立启动编辑器得到相同结果。[Epic 对 Construct 可重复触发的说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/UserWidget?application_version=5.3#unreal.UserWidget.construct)

| 面板怎样管理订阅 | 初次打开 | 首次移出 | 再打开 | 再移出 | 清掉全部代理后 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 每次创建一个代理，每次移出结束它 | 1 | 0 | 1 | 0 | 0 |
| 首次移出保留旧代理，再移出只结束最新代理 | 1 | 1 | 2 | 1 | 0 |
| 只创建一个代理，但数组中同一属性填两次，每次移出都结束它 | 2 | 0 | 2 | 0 | 0 |

第二行里最有判别力的是 **首次移出仍收到 1 次**。实验把面板和旧代理保留为有效对象，所以再次打开时两个代理都能转发。最后只停掉最新代理，旧代理还在工作。第三行则在第一次打开就重复，移出后归零。此时只盯着 Widget 实例数量会漏掉问题，应检查调用数组，并在创建代理之前按属性去重。两行在“再打开”时同为 2，却需要不同的修复。

## 面板应持有什么，何时放手

若约定是“面板挂在视口期间监听”，可以让 Widget 用 `UPROPERTY` 保存当前代理。开始新订阅前先结束旧订阅，拆除时也走同一个停止函数。以下是针对单属性的本站写法，调用开始函数时传入当前 ASC 与生命属性。`OnHealthChanged` 在 Widget 类中声明为 `UFUNCTION()`，签名与项目动态委托一致。

```cpp
// Widget 成员，既便于退出时找到正确的代理，也让 GC 看得见这条引用。
UPROPERTY(Transient)
TObjectPtr<UAsyncTaskAttributeChanged> HealthWatch;

void UMyHud::StopHealthWatch()
{
    if (IsValid(HealthWatch.Get()))
        HealthWatch->EndTask();  // 在建立绑定的那一个代理上结束监听。
    HealthWatch = nullptr;
}

void UMyHud::StartHealthWatch(UAbilitySystemComponent* ASC, FGameplayAttribute Health)
{
    StopHealthWatch();           // 面板重建或更换 ASC 都先处理旧来源。
    HealthWatch = UAsyncTaskAttributeChanged::ListenForAttributeChange(ASC, Health);
    if (IsValid(HealthWatch.Get()))
        HealthWatch->OnAttributeChanged.AddDynamic(this, &UMyHud::OnHealthChanged);
}

void UMyHud::NativeDestruct()
{
    StopHealthWatch();
    Super::NativeDestruct();
}
```

实验最后另建一个有效代理，只保存 `TWeakObjectPtr`。显式执行 GC 前它有效，GC 后已失效。README 要求手动结束任务，讲的是业务上何时不应再接收通知。只要工程仍强持有旧代理，GC 无法代替这个决定。想持续监听时，也要确保代理有合适的持有者。这次实验操作的是 `RemoveFromParent`，并等到了 Destruct。仅把面板可见性设成 Hidden 是另一个测试条件。[项目 README](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-a-changes) · [Epic 的 Destruct 说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/UserWidget?application_version=5.3#unreal.UserWidget.destruct)

## 追问：护甲层数也能只记一个代理字段吗？

还要看代理内部订阅了多少个效果实例。项目的 `UAsyncTaskEffectStackChanged` 除了监听 ASC 的效果增加与移除，还对每个匹配标签的 `ActiveHandle` 注册层数变化委托，而成员字段 `ActiveEffectHandle` 每次被新命中覆盖。若要支持两个不同 handle 同时匹配，一个“最后的 handle”就不足以逐项对称注销。改造时可按 handle 保存每次原生绑定返回的委托句柄，效果移除和代理结束时分别清理相应记录，并先确认该效果的委托仍存在。这里给出的是该类的源码审查推论。上表实测的是属性代理。[匹配后新增 handle 绑定](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L41-L55) · [层数代理的 EndTask](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L24-L39)

解压下载的工程，构建 Win64 / Development Editor 目标 `HudProbeEditor`。用 UE 5.3.2 打开 `HudProbe.uproject`，在 Session Frontend 的 Automation 页运行 `GameDevX.HudSubscriptions`。筛选 `LogTemp: Display: HUDPROBE` 可见原始属性通知、面板回调、活跃代理及装拆次数。[下载独立实验工程（ZIP）](/labs/ue53-hud-listeners-repro.zip)
