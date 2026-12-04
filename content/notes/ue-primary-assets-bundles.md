---
title: "打开角色图鉴，为什么连三维模型也进了内存？"
subtitle: "从一次只需要头像的请求，拆解 Primary Asset 的标识、依赖、异步回调与释放时机。"
kind: "教程精读"
group: "Tom Looman"
categories: ["engine", "authors", "source"]
sourceAuthors: ["Tom Looman", "Epic Games", "Dan Kestranek"]
keywords: "Asset Manager Primary Asset Asset Bundles Soft Reference 软引用 异步加载 Preload Asset Audit 资源管理 图鉴"
status: "全文与源码对照"
related: ["ue-umg-event-invalidation", "tom-looman"]
sources: [{"label":"Tom Looman · Asset Manager for Data Assets & Async Loading","url":"https://tomlooman.com/unreal-engine-asset-manager-async-loading/"},{"label":"Epic · Asset Management（UE 5.3）","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/asset-management-in-unreal-engine?application_version=5.3"},{"label":"GASDocumentation · GameMode 加载和使用英雄类","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L13-L22"}]
---

想象玩家只翻开角色图鉴的首屏。UI 需要几个名字和头像，加载报告却显示骨骼网格和材质也一起驻留。先确定哪份数据认识这些对象，以及它以什么方式引用它们。这里说的「主资产」是可以通过稳定标识向 Asset Manager 请求的条目，「Bundle」是用用途名区分的一组引用。弄清二者的关系，再来看点击角色后要走哪条异步链。

## 沿着一次头像请求找依赖

假设角色图鉴有一百个条目。列表要名字和头像，选中角色才需要三维模型。如果每份角色资料都硬引用一个角色蓝图，打开列表时，加载器可能顺着蓝图继续加载网格、材质及其他硬依赖。把入口改成异步，可以让调用方先返回，却没有缩小这棵依赖树。要决定这次读多少，先把「我在找谁」和「我要用它做什么」分别写进数据模型。

Looman 用怪物配置举例。数据资产描述某类怪物的属性与可生成的类，游戏逻辑拿到标识后再申请它。标识 `FPrimaryAssetId` 由类型和名称组成，例如我们可定义 `CharacterProfile:Archivist`。Asset Manager 按标识找到主资产。Bundle 则用名字组织主资产里的软引用，可以按用途加载。主资产自身的硬依赖仍会一起进入加载链。若只知道一个路径，也可通过 Streamable Manager 请求它，主资产机制额外解决了发现、命名和统一管理的问题。[Looman 原文](https://tomlooman.com/unreal-engine-asset-manager-async-loading/) · [Epic 对主资产和 Bundle 的定义](https://dev.epicgames.com/documentation/en-us/unreal-engine/asset-management-in-unreal-engine?application_version=5.3)

## 做一个能快速切换选择的图鉴

资产读取由加载器决定何时完成，当前选中谁由玩家的最后一次输入决定。可以用两个角色的数据构造两次不同顺序的回调，检查图鉴是否同时满足这两条约束。

1. 建立原生 `UCharacterProfile : UPrimaryDataAsset`，将显示名直接存在配置里。重写 `GetPrimaryAssetId()`，返回以 `CharacterProfile` 为类型、以资产名为名称的标识。创建两个数据资产实例，在项目设置的 **Asset Manager → Primary Asset Types to Scan** 配好同名类型、基类和目录。用 Asset Audit 确认两条记录能按类型检索。
2. 把头像和模型改为独立软引用。列表用轻量的条目索引保存名称和主资产标识。仅为当前可见的条目请求头像，进入预览再请求模型。这样可以分别检查列表与预览的加载边界。

```cpp
// UCharacterProfile 类内的示例字段。软引用允许配置在目标资源尚未驻留时保存其路径。
UPROPERTY(EditDefaultsOnly, meta = (AssetBundles = "Portrait"))
TSoftObjectPtr<UTexture2D> Portrait;

// 只有三维预览需要这份网格。
UPROPERTY(EditDefaultsOnly, meta = (AssetBundles = "Preview"))
TSoftObjectPtr<USkeletalMesh> PreviewMesh;
```

3. 发请求前先显示占位图，并把资产 ID 和本次选择序号绑定到回调。下面是界面控制器的调用片段，`SelectionRevision` 是该控制器递增的成员变量。

```cpp
const uint64 Revision = ++SelectionRevision;
const TArray<FName> Bundles{ FName(TEXT("Portrait")) };
auto Ready = FStreamableDelegate::CreateUObject(
    this, &ThisClass::OnPortraitReady, ProfileId, Revision);
UAssetManager::Get().LoadPrimaryAsset(ProfileId, Bundles, Ready);
```

4. 在 `OnPortraitReady` 中先比较回传序号与当前序号。先点 A 再点 B 时，晚到的 A 应直接返回。有效回调用 `GetPrimaryAssetObject(ProfileId)` 取得配置，检查配置和 `Portrait.Get()` 均有效后再更新画面。读不到时保留占位图并记录 ID。关闭界面也要推进序号，让尚未完成的回调失效。这里的选择序号是图鉴的设计方案，Looman 的示例演示的是给异步回调携带自己的参数。

## 关掉界面之后，资源由谁负责

可提前预取下一页出现概率高的头像。Looman 区分了两种生命周期。预加载请求可以由持有的 streamable handle 表达临时需求，丢弃最后一个相关句柄后，其他所有者仍可能留住资源。显式 `LoadPrimaryAsset` 建立的加载状态通常由管理方显式卸载或调整 Bundle。切换页签时，图鉴和角色选择界面可能同时使用同一张头像。可以让共享的资源管理层统计各界面的使用需求，在最后一个使用方退出时才放弃加载状态。实际回收还取决于其余引用和垃圾回收时机。[Looman 的 Preloading Assets 小节](https://tomlooman.com/unreal-engine-asset-manager-async-loading/) · [Epic 的 Asset Manager 与 Streamable Manager 说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/asset-management-in-unreal-engine?application_version=5.3)

复现时可以按下两条请求分别查。先清掉场景中可能已经引用模型的对象，再只打开图鉴列表，用资源审计确认加载边界。接着单独打开预览，记录本次新增的网格。只看一次累计内存，容易把角色早先被关卡用到的加载归给新开的图鉴。

## 对照项目，给改动设一个验收条件

GASDocumentation 的 `AGASDocumentationGameMode` 在构造函数中用固定路径 `StaticLoadClass` 取得英雄类，`RespawnHero` 稍后用它生成角色。这份代码服务于一个已知、重生时必须可用的类。图鉴面对的是大量可选资源，适合单独设计加载边界。两者需求不同，仅凭构造函数里出现同步加载就判定重生卡顿，缺少发生时刻与耗时证据。[项目构造函数](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L13-L22) · [RespawnHero](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L63-L78)

在打包的 Development 构建中从新进程打开图鉴，记录首个有效头像出现的时间，并检查三维网格包首次加载的时刻。逐项测试只看列表、进入预览、快速切换和加载中关窗。预期列表首屏不会因图鉴请求载入预览网格，最后一次选择决定显示结果。若网格提前出现，沿 Reference Viewer 排查其他硬引用，再用运行时加载记录确认是谁先触发。Asset Audit 可帮助发现候选依赖，磁盘大小与实测驻留内存需要分别记录。
