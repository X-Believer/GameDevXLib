---
title: "角色站着不动，谁还在刷新血条？"
subtitle: "沿着 GAS 委托、HUD 初始化与 Slate 缓存，分别定位数据轮询、布局失效和重绘。"
kind: "教程精读"
group: "Epic Games"
categories: ["engine", "source", "authors"]
sourceAuthors: ["Epic Games", "Dan Kestranek"]
keywords: "Slate UMG HUD Invalidation Retainer Panel Slate Insights Volatile 属性绑定 血条 事件驱动 GetGameplayAttributeValueChangeDelegate AsyncTaskAttributeChanged"
status: "全文与源码对照"
related: ["ue-gameplay-timer-cadence", "ue-primary-assets-bundles", "looman-framework-lifetime"]
sources: [{"label":"Epic · Optimization Guidelines for UMG（UE 5.3）","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/optimization-guidelines-for-umg-in-unreal-engine?application_version=5.3"},{"label":"Epic · Slate Insights（UE 5.3）","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/slate-insights-in-unreal-engine?application_version=5.3"},{"label":"GASDocumentation · PlayerState 的属性订阅及回调","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L144-L195"},{"label":"GASDocumentation · CreateHUD","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L11-L57"},{"label":"GASDocumentation · 蓝图监听任务与解除绑定","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L23-L62"}]
---

同一个血条可能指两种界面。玩家盯着的是屏幕角落的 HUD，其他角色身上还可能有悬浮显示。GASDocumentation 里，初始化、属性变化和实际绘制经过不同部件。若角色站着不动而性能跟踪仍有活动，先找出哪个控件在跑，再把「读取生命值」「摆放控件」「重绘」分别记下来。这三个动作都可能消耗时间，但着手的位置不同。

## 先找出哪一层在干活

一个静止的血条可能仍在做三种工作。UMG 的传统属性绑定会反复向游戏对象取值。控件文本或尺寸改变后，Slate 可能需要重算布局。即使布局没变，绘制数据发生变化的控件也可能需要重新绘制。观察到「每帧调用了取值函数」，只能确认第一项。直接给整块 HUD 套缓存，很难解释取值函数为什么还在运行。[Epic 的事件更新和 Invalidation 指南](https://dev.epicgames.com/documentation/en-us/unreal-engine/optimization-guidelines-for-umg-in-unreal-engine?application_version=5.3)

可以把血条拆成三个需求。底框和文字标签长时间静止，适合让 Slate 复用已算好的信息。生命值变化时，进度条与数字各需要一次有效更新。低生命闪烁如果每帧改变布局，还会让周围组件重复排版。把闪烁做成仅改变材质的视觉效果，可以将动画计算交给 GPU，部署到移动端时仍要评估填充和透明叠加的代价。[Epic 对动画 CPU 成本与布局的说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/optimization-guidelines-for-umg-in-unreal-engine?application_version=5.3)

## 在项目里追一次生命变化

`AGDPlayerController::CreateHUD` 检查本地控制器和 PlayerState，创建界面后立即设置当前生命、最大生命和百分比。后续事件只在属性发生变化时出现，首次展示如果漏掉这一步，界面可能一直停在设计器默认值。下面是项目的初始化节选。[CreateHUD 源码](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L25-L47)

```cpp
// 初始化文本框的两个数值。
UIHUDWidget->SetCurrentHealth(PS->GetHealth());
UIHUDWidget->SetMaxHealth(PS->GetMaxHealth());
// 样例在这里把分母下限设为 1，避免初始化期间出现除零。
UIHUDWidget->SetHealthPercentage(
    PS->GetHealth() / FMath::Max<float>(PS->GetMaxHealth(), 1.f));
```

沿着后续更新看，会遇到屏幕上的两块血条。PlayerState 的 `BeginPlay` 向 ASC 注册 Health 和 MaxHealth 的委托。`HealthChanged` 回调在 C++ 中更新角色头顶的浮动条，源码注释把本地 HUD 的当前生命更新指向蓝图异步节点。`UAsyncTaskAttributeChanged` 把 ASC 的变化广播给蓝图，`EndTask` 负责解除订阅。最大生命回调还会调用 HUD 的 `SetMaxHealth`。因此，看见 C++ 改了浮动血条，并不能单凭该断点判断本地 HUD 是否刷新。[浮动条与本地 HUD 的分工](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L169-L221) · [异步任务的广播与解除订阅](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L23-L62)

## 选对缓存边界

| 控件的行为 | 可以尝试的做法 | 必须同时观察的代价 |
| --- | --- | --- |
| 装饰框和固定标签长期不变 | 让相对静态的子树使用 Invalidation Box，或评估全局 Invalidation | 缓存消耗内存，父级尺寸变化仍可能使子树失效 |
| 某个局部视觉元素每帧改变 | 把变化限制在该元素，评估仅对它标记 Volatile | 该元素仍要重绘，把整棵树设为 Volatile 会扩大工作范围 |
| 可以接受低更新率的复杂装饰 | Retainer Panel 把子树绘制到纹理，可控制刷新节奏 | 多一份渲染目标，显示变化可能等到下一次刷新 |

还要看控件树的构造时刻。隐藏一个复杂的详情页仍可能付出其子控件的构造和内存成本。常开的血条可随 HUD 创建，偶尔查看的角色生平页则可在首次打开时创建。若每行属性都嵌套 Canvas Panel，优先检查其层级和遮挡是否确有需要，再试用垂直或水平排列。这样可以把打开菜单的构造尖峰与它打开后的持续开销分别处理。[Epic 关于加载、布局及缓存取舍的指南](https://dev.epicgames.com/documentation/en-us/unreal-engine/optimization-guidelines-for-umg-in-unreal-engine?application_version=5.3)

改成属性变化通知以后，先跑三个场景。空闲十秒，确认取值工作确实减少。触发一次伤害，确认显示只刷新该变的部分。关闭再创建 HUD，确认开始时读取了现值。如果第三轮失效，问题通常是只监听变化却漏掉首次赋值，先修生命周期再谈渲染缓存。

## 做一轮能区分原因的实验

把空闲期间的调用次数、变化时的控件更新和每帧实际耗时分开记录，可以看出哪项改动消除了轮询，哪项改动减少了绘制。

1. 先只改一条血条。A 版使用传统蓝图绑定读取生命值，B 版初始化时读一次，并监听 Health 与 MaxHealth。界面关闭时结束监听任务，重新打开时重读当前值。两个版本都用相同样式、窗口大小和更新来源。
2. 分别计数取值函数调用次数与实际写入控件次数。保持测试角色生命值恒定十秒，再用测试输入改变当前值、单独改变上限，并在隐藏期间改变数值后重开界面。重点检查上限变化能否重算比例、重开后是否恢复正确首帧，以及一次变更会不会因重复订阅触发多次。
3. 开启 Slate Insights 插件，在 Standalone Game 使用 `-trace=slate` 启动，打开生成的 trace。在 **Slate Frame View** 选择一次变化的帧和前后静止帧，分别记录 Invalidation 的原因与 Update 中出现的控件。若绑定调用已经减少而布局仍反复失效，逐项关掉尺寸动画、动态文本和外层容器，定位触发者。随后再比较改动前后的游戏线程帧耗时。没有采样记录时不能从控件数量推断节省了多少毫秒。[Epic 的采集步骤与标志解释](https://dev.epicgames.com/documentation/en-us/unreal-engine/slate-insights-in-unreal-engine?application_version=5.3)
