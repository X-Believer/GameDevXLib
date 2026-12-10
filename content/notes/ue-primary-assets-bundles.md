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

玩家点开角色图鉴的首屏，界面明明只需要几个名字和几张头像，内存加载报告里却出现了骨骼网格体和材质。要查清原因，得先看数据资产是怎么引用这些对象的，再理顺点击角色后的异步加载链条。这里说的「主资产」是指能通过稳定标识向 Asset Manager 请求的条目，「Bundle」则是按用途名划分的一组软引用。

<span id="沿着一次头像请求找依赖" aria-hidden="true"></span>
## 沿着头像请求梳理引用链

假设图鉴里收录了一百个角色。列表页只需要显示名字和头像，只有点进详情预览时才需要加载三维模型。如果每份角色配置都直接硬引用了整个角色蓝图，哪怕只是打开列表，加载器也可能顺着蓝图把网格体、材质以及其他硬依赖一并拖进内存。单纯把加载入口改成异步，只能让调用方先返回，并不能缩小这棵庞大的依赖树。想要精准控制每次读取的数据量，必须在数据模型里把「要找谁」和「用来做什么」拆分开。

在 Looman 的怪物配置示例中，数据资产负责描述怪物属性和可生成的类，游戏逻辑先拿到标识再去请求对应资源。这个标识 `FPrimaryAssetId` 由类型和名称构成，比如我们可以定义为 `CharacterProfile:Archivist`。Asset Manager 负责按标识定位主资产，而 Bundle 则是用名称将主资产内部的软引用分组，方便按需读取。不过，主资产自身的硬依赖依然会跟着进入加载链。如果手里只有一个路径，虽然也能直接用 Streamable Manager 加载，但主资产机制把资源发现、命名与统一管理都整合到了一起。[Looman 原文](https://tomlooman.com/unreal-engine-asset-manager-async-loading/) [Epic 对主资产和 Bundle 的定义](https://dev.epicgames.com/documentation/en-us/unreal-engine/asset-management-in-unreal-engine?application_version=5.3)

<span id="做一个能快速切换选择的图鉴" aria-hidden="true"></span>
## 搭建支持快速切换的图鉴模型

资源读取何时完成由加载器决定，而当前选中哪个角色则取决于玩家的最后一次操作。我们可以通过构造不同完成顺序的异步回调，来验证图鉴是否能同时守住这两条边界。

1. **构建原生主资产**：创建继承自 `UPrimaryDataAsset` 的 `UCharacterProfile`，把显示名称直接写在配置里，并重写 `GetPrimaryAssetId()`，返回以 `CharacterProfile` 为类型、资产名为名称的标识。建立两个测试资产后，在项目设置的 Asset Manager → Primary Asset Types to Scan 中填入对应的类型名、基类和扫描目录，再用 Asset Audit 确认两条记录都能按类型检索到。
2. **拆分独立软引用**：把头像和三维模型改成独立的软引用。列表页只维护轻量的条目索引，记录名字和主资产标识。平时只为当前可见的条目请求头像 Bundle，等玩家进入三维预览时再请求模型 Bundle，这样就能把列表与预览的加载边界彻底隔开。

```cpp
// UCharacterProfile 类内的示例字段。软引用允许配置在目标资源尚未驻留时保存其路径。
UPROPERTY(EditDefaultsOnly, meta = (AssetBundles = "Portrait"))
TSoftObjectPtr<UTexture2D> Portrait;

// 只有三维预览需要这份网格。
UPROPERTY(EditDefaultsOnly, meta = (AssetBundles = "Preview"))
TSoftObjectPtr<USkeletalMesh> PreviewMesh;
```

发起请求前，界面先展示占位图，同时把资产标识和当前的选择序号一起绑定进回调。下面的界面控制器片段展示了这一过程，其中的 `SelectionRevision` 是控制器里每次操作都会递增的成员变量。

```cpp
const uint64 Revision = ++SelectionRevision;
const TArray<FName> Bundles{ FName(TEXT("Portrait")) };
auto Ready = FStreamableDelegate::CreateUObject(
    this, &ThisClass::OnPortraitReady, ProfileId, Revision);
UAssetManager::Get().LoadPrimaryAsset(ProfileId, Bundles, Ready);
```

在 `OnPortraitReady` 回调里，第一步要比对回传的序号与当前的 `SelectionRevision`。如果玩家先点 A 再点 B，即便 A 的资源晚到，也应该直接丢弃返回。确认序号有效后，再通过 `GetPrimaryAssetObject(ProfileId)` 拿到配置对象，检查配置与 `Portrait.Get()` 均有效才刷新画面；如果读取失败，就保留占位图并记录下对应的标识。关闭界面时同样要推进一次序号，让还在途中的回调自动失效。这里用选择序号校验时序是图鉴本身的防抖设计，而 Looman 的示例演示的是如何给异步回调绑定自定义参数。

> **术语补充：** 本例每次选择仍会发起请求。序号校验过滤的是过期回调的结果，既不合并请求，也不取消在途加载；它与通常用于减少调用次数的请求防抖（debounce）应分开理解。

<span id="关掉界面之后资源由谁负责" aria-hidden="true"></span>
## 界面关闭后的资源生命周期归属

为了提升翻页流畅度，图鉴可以提前预取下一页大概率会用到的头像。Looman 在资源管理中区分了两种生命周期：预加载请求可以通过持有的 streamable handle 表达临时需求，当最后一个相关句柄被释放时，如果还有其他所有者，资源依然会留在内存里；而通过显式调用 `LoadPrimaryAsset` 建立的加载状态，通常需要由管理方显式卸载或调整 Bundle。

当玩家在不同页签间切换时，图鉴和角色选择界面可能会同时用到同一张头像。这时可以让共享的资源管理层统计各个界面的使用需求，等到最后一个使用方退出时再放弃加载状态，不过最终何时回收还要看其他地方是否还有引用以及垃圾回收的执行时机。[Looman 的 Preloading Assets 小节](https://tomlooman.com/unreal-engine-asset-manager-async-loading/) [Epic 的 Asset Manager 与 Streamable Manager 说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/asset-management-in-unreal-engine?application_version=5.3)

在本地复现排查时，最好把两条请求拆开验证。先清理掉场景里可能已经引用了角色模型的对象，然后只打开图鉴列表，用资源审计工具确认加载边界；接着再单独点开角色预览，记录这次新增进内存的网格体。如果只看一次累计内存，很容易把关卡里早就加载好的角色模型误算到新打开的图鉴头上。

<span id="对照项目给改动设一个验收条件" aria-hidden="true"></span>
## 对照实际项目设定验收标准

在参考项目 GASDocumentation 中，`AGASDocumentationGameMode` 会在构造函数里用固定路径调用 `StaticLoadClass` 获取英雄类，供随后的 `RespawnHero` 生成角色使用。这套逻辑服务的是一个已知且在重生时必须立即可用的单一类；而角色图鉴面对的是海量可选资源，更适合单独划定按需加载的边界。两者的业务需求截然不同，不能仅凭构造函数里出现了同步加载就断言重生一定会卡顿，缺乏具体发生时刻与耗时的数据支撑是站不住脚的。[项目构造函数](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L13-L22) [RespawnHero](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L63-L78)

交付前，建议在打包好的 Development 构建中从全新进程启动并打开图鉴，测算首个有效头像出现的时间，同时盯紧三维网格体资源包首次进入内存的时刻。测试需要覆盖四种典型场景：

* 仅浏览图鉴列表首屏；
* 点开单个角色进入三维预览；
* 在多个角色之间快速连续切换；
* 趁资源还在异步加载时直接关闭界面。

理想的运行表现是：列表首屏绝不会因为图鉴的请求而加载预览网格体，且快速切换后界面最终只展示最后一次选中的角色。一旦发现网格体提前混入内存，可以顺着 Reference Viewer 排查是不是有其他硬引用在作祟，再结合运行时加载记录揪出是谁最先触发了加载。Asset Audit 能帮我们筛出潜在的候选依赖，但硬盘占用大小和实测驻留内存必须分开统计，不能混为一谈。
