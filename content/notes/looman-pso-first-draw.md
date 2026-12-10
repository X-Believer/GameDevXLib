---
title: "材质已经 Cook，为什么第一次转动镜头还会卡？"
subtitle: "沿 Tom Looman 的 DX12 案例诊断首次绘制，再用 UE 5.3.2 将作者录到的 321 个 PSO 展开、合并和重建。"
kind: "教程精读"
group: "UE 渲染与性能"
categories: ["engine", "authors", "source"]
sourceAuthors: ["Tom Looman", "Epic Games"]
keywords: ["PSO", "PSO Precaching", "Bundled PSO", "ShaderPipelineCacheTools", "Unreal Insights", "DX12", "Pipeline State Object", "管线状态对象", "着色器卡顿", "冷启动", "稳定键", "Too late", "Missed"]
status: "全文与 UE 5.3.2 工具实测"
related: ["tom-looman", "ue-primary-assets-bundles", "gdc-2021-alpha-point"]
sources:
  - label: "Tom Looman · Setting up PSO Precaching & Bundled PSOs for Unreal Engine"
    url: "https://tomlooman.com/unreal-engine-psocaching/"
  - label: "Epic · UE 5.3 PSO Precaching · 组件预取、验证分层与计数"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine?application_version=5.3"
  - label: "Epic · UE 5.3 Creating a Bundled PSO Cache · 录制、转换与运行日志"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/manually-creating-bundled-pso-caches-in-unreal-engine?application_version=5.3"
  - label: "Tom Looman · ActionRoguelike · 本次实验的原始录制与稳定键，固定提交"
    url: "https://github.com/tomlooman/ActionRoguelike/tree/0d85dff63a260a74dc944537b42b8615e680e5ee/CollectedPSOs"
---

<span id="先抓住转身那一帧" aria-hidden="true"></span>
## 第一次转身卡顿：从展厅场景拆解原因

想象一个虚拟展厅：玩家推门进入，第一次转身看向玻璃展柜时画面突然凝滞，但随后再次绕回来却运行流畅。如果卡顿单纯源于半透明像素过度绘制，那么每次视线扫过展柜都可能带来沉重的 GPU 渲染开销；反之，若停顿仅发生在首次经过的瞬间，排查范围就必须扩大到资产流式读入、对象初始化以及图形管线创建。单凭第二圈恢复流畅，并不足以在这些技术原因之间直接定性。

Tom Looman 分享的一份真实案例提供了可验证的切入点：他在一款 Windows DX12 游戏的 Unreal Insights 采样中，捕捉到一次耗时高达 54.1 ms 的管线状态对象（PSO）编译。在打包阶段，Cook 流程能够提前准备好着色器字节码，但程序运行到目标玩家的设备上时，显卡驱动仍需针对当前绘制调用现场创建对应的 PSO。即便底层着色器完全相同，只要搭配了不同的顶点输入布局、混合模式或渲染目标格式，驱动就可能需要生成全新的图形 PSO。因此，确认材质资产已经完成加载只能排除部分猜测，上述 54.1 ms 的停顿数据正是源自作者在该次采样中的实际记录。[Looman 的原始时间线](https://tomlooman.com/unreal-engine-psocaching/) · [Epic 对完整 PSO 状态的分解](https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine?application_version=5.3)

<span id="已经开了预缓存哪一种失败仍可能发生" aria-hidden="true"></span>
## 已开启自动预缓存，为何仍会出现编译遗漏？

根据 Epic 官方 UE 5.3 文档对 Windows D3D12 已 Cook 构建的机制说明，受支持的组件会在 `PostLoad` 阶段收集材质、顶点工厂等渲染状态信息，交由对应的 mesh pass 生成候选管线，并派发给后台线程进行异步编译。如果玻璃展柜随整张地图在初始阶段一并加载，加载画面通常能为后台编译留出充足的缓冲时间；但如果玩家推开大门才触发整座展柜的动态流式载入，组件的首次请求预缓存与实际需要渲染之间可能仅仅相隔一帧。此时，引擎默认的延迟代理创建（Delay Proxy Creation）策略会延迟该渲染代理的出现，而若配置为临时回退到默认材质，则会带来明显的表面材质替换视觉瑕疵。因此，在验证预缓存效果时，必须将帧时间波动与物体实际现身的时刻放在一起比对。[Epic · 组件 PSO 与代理创建](https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine?application_version=5.3)

为了精确定位问题，可以在 Development 构建中启用 `r.PSOPrecache.Validation=2`；若需进一步区分不同粒度的匹配状态，可同时开启 `r.PSOPrecache.Validation.TrackMinimalPSOs=1`。随后在固定测试路线与画质档位的前提下，利用 `stat PSOPrecache` 实时观察各项计数变化，再回到 Insights 的长帧时间轴中逐项核对。下表是基于官方计数定义整理的展厅排查对照表：[Epic · Validation and Tracking](https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine?application_version=5.3)

| 观察 | 展厅里要验证的假设 |
| --- | --- |
| `Too late` 增加 | 已经请求，绘制时仍在编译。保持材质不变，把展柜提前一个房间加载，再看长帧和晚出现是否一起改善。 |
| `Missed` 增加 | 实际用到的管线没有被正确预取。如果定位到同一次绘制的 Shader-only、Minimal 命中而 Full 遗漏，优先核对渲染目标信息，三层的差异可以缩小范围。 |
| `Untracked` 增加 | 检查当前引擎版本对该顶点工厂和 mesh pass 的跟踪支持。把一次未知项归因给特定材质，需要额外的日志证据。 |
| 编译任务出现在后台，但长帧发生在别处 | 找首次绘制是否真的等待该任务，同时检查同帧的加载或游戏线程工作。单计后台任务数不足以解释玩家看到的停顿。 |

<span id="一次录制为什么会得到三个不同的数量" aria-hidden="true"></span>
## 离线工具实测：为何同一份录制会产生三种数量？

对于自动预缓存无法覆盖、但能在测试中稳定复现的渲染路径，通常需要借助录制缓存进行补充。具体流程是先用开发包沿既定路线运行，通过 `-logPSO` 参数记录下实际遇到的管线组合。录制文件中仅以字节码哈希来标识着色器，而 Cook 阶段生成的 `.shk` 稳定键文件则负责将这些哈希与材质名称、着色器类型、顶点工厂等稳定描述关联起来。接着，利用 `expand` 命令结合这两类映射生成 `.spc` 文件，这样在下次 Cook 时，构建管线才能将稳定描述重新映射回该构建版本可用的二进制 PSO。需要注意，这一整套转换严格依赖匹配的 Shader Format，Windows D3D12 SM6 平台录制的缓存无法直接跨平台转换给 Vulkan 使用。[Epic · 录制格式与平台边界](https://dev.epicgames.com/documentation/en-us/unreal-engine/manually-creating-bundled-pso-caches-in-unreal-engine?application_version=5.3)

为了验证离线转换的内部行为，我们从 Looman 公开的固定代码提交中提取了三份原始输入并进行了逐字节核对——包括一份带有 CL 28051148 标识的 SM6 录制文件、一份项目级稳定键表以及一份全局稳定键表。随后，我们使用 UE 5.3.2（CL 29314046）自带的 `ShaderPipelineCacheTools` 离线工具执行了以下四组对照实验（所有测试行均复用同一份录制文件，最后一行则额外传入了一份该录制文件的原样拷贝）：[可领取相同字节的作者目录](https://github.com/tomlooman/ActionRoguelike/tree/0d85dff63a260a74dc944537b42b8615e680e5ee/CollectedPSOs)

| 送给 expand 的内容 | 读入后不重复的录制 PSO | 输出的稳定组合 |
| --- | ---: | ---: |
| 录制 + 项目键 + 全局键 | 321 | 393 |
| 录制 + 项目键 | 321 | 28 |
| 录制 + 全局键 | 321 | 354 |
| 两份相同录制 + 两份键表 | 321 | 393 |

数据显示，由于同一个字节码哈希可以对应多种不同的稳定状态描述，且工具内部还会自动筛选能够合法配合使用的着色器阶段组合，因此 321 项原始录制条目在完整键表下最终展开成了 393 个稳定组合——这也解释了为什么单独运行两张键表所得的结果（28 与 354）不能简单相加。当我们把第一行生成的完整 `.spc` 配合两份键表再次执行 `build` 时，引擎日志报告共合并了 72 项重复条目、拒绝 0 项，最终写出 321 项二进制管线（包含 90 项图形 PSO、231 项计算 PSO 以及 0 项光追 PSO）。此外，重复录入两份完全相同的路线文件并没有扩大覆盖范围；若想挖掘新组合，必须切换画质档位，或主动触发原路线未涵盖的过场动画与动态生成物件。需要说明的是，上述测试均直接运行 UE 的离线命令行工具完成，并未实际渲染游戏画面帧。

通过这组对照，还能揪出一种在构建流程中极易被漏报的隐患：若将“仅使用项目键”展开得到的 `.spc` 交给完整的 `build` 流程，命令行工具依然会以成功状态退出，但最终生成的缓存却只剩下区区 13 项——前期展开阶段丢失的映射关系，无法通过在最终 `build` 阶段补齐两份键表来挽回。另一组测试则揭示了参数对计数的影响：仅用全局键展开并在 `build` 合并后读回 300 项，但日志显示最终实际写出了 301 项；保持其余输入不变，仅将控制台变量 `r.ShaderPipelineCacheTools.IncludeComputePSODuringCook` 设为 0 后，最终写出降为 300 项（图形 PSO 维持 75 项不变，计算 PSO 从 226 项降至 225 项）。由此可以确证，该组数据中多出的 1 项正是构建阶段自动补入的计算 PSO。因此，在对比不同构建日志时，务必先明确当前比对的是流水线中的哪一个具体阶段。

```powershell
# 在一个内容工程的工程目录运行，CollectedPSOs 中放上面固定提交的三份输入。
# 将安装路径改成本机路径。指定 NullRHI 即可验证离线转换。
$editor = "D:/UnrealEngine/UE_5.3/Engine/Binaries/Win64/UnrealEditor-Cmd.exe"
$project = (Get-ChildItem *.uproject -File | Select-Object -First 1).FullName
$inputs = (Resolve-Path ./CollectedPSOs).Path
$spc = Join-Path $PWD 'PSO_ActionRoguelike_PCD3D_SM6.spc'
& $editor $project -run=ShaderPipelineCacheTools expand "$inputs/*.rec.upipelinecache" "$inputs/*.shk" $spc -nullrhi -unattended

# 用同一批键重新映射。观察合并、拒绝及图形 / 计算条目数。
$binary = Join-Path $PWD 'ActionRoguelike_PCD3D_SM6.stable.upipelinecache'
& $editor $project -run=ShaderPipelineCacheTools build $spc "$inputs/*.shk" $binary -nullrhi -unattended
```

上述参考数据包中附带了输入校验脚本以及八组预期对照读数。读者可以使用 Python 脚本独立核对作者原始文件的 SHA-256 哈希值；在本地安装 Windows 版 UE 5.3.2 后，即可在一个空白内容工程中直接重跑上述转换命令并逐项比对输出结果。[下载 PSO 缓存复现实验（ZIP）](/labs/ue53-pso-cache-repro.zip)

<span id="从一次工具成功到一次玩家可感知的验证" aria-hidden="true"></span>
## 从工具验证闭环到玩家可感知的流畅体验

将这套机制落地到自己的展厅项目中时，首先需要确保打包管线正确输出稳定键表：在 Engine 配置文件的 `[DevOptions.Shaders]` 段落中设置 `NeedsShaderStableKeys=true`，同时在项目打包设置中勾选 `bShareMaterialShaderCode` 与 `bSharedMaterialNativeLibraries`。开启 `r.ShaderPipelineCache.Enabled=1` 后执行当前 SM6 版本的 Cook，从本次产出的 `Metadata/PipelineCaches` 目录中提取稳定键表，并使用同一套构建包录制测试路线。如果采用作者推荐的“自动预缓存 + 人工补录”混合方案，可以配置 `r.ShaderPipelineCache.ExcludePrecachePSO=1`，以便在开启运行时预取与验证时，自动排除已被预取系统接管的图形 PSO，避免冗余录存。随后，将离线转换得到的 `.spc` 文件放入项目的 `Build/Windows/PipelineCaches/` 目录并重新打包。验证阶段，先核对 Cook 日志最终写入的缓存条目数是否与游戏启动时实际加载的条目数一致，再沿相同的转身路线实测是否还会触发新的 PSO 编译。需要留意的是，Looman 曾记录过早期引擎版本中存在贴花（Decal）管线遗漏的现象，同时他也指出后续引擎版本已对贴花组件的覆盖范围做出了相应改进。[作者的组合配置与版本说明](https://tomlooman.com/unreal-engine-psocaching/) · [Epic · 包内缓存验证](https://dev.epicgames.com/documentation/en-us/unreal-engine/manually-creating-bundled-pso-caches-in-unreal-engine?application_version=5.3)

最后一步是保留修复前后的对比录像与 Unreal Insights 追踪文件。第一组测试需在已确认彻底清空驱动着色器缓存的“冷启动”条件下进入展厅，完整记录初始加载等待时长、玩家首次转身那一帧的耗时，以及玻璃展柜实际渲染出来的时刻；第二组测试则使用同一台设备与同一个构建包进行“热启动”，重复完全相同的移动与转身动作。将修复前后的两组冷、热数据交叉对照，就能清晰判断原本的卡顿究竟是被彻底消除、转移到了加载画面中，还是仅仅被延迟显示机制掩盖了。此外，若在较老版本的 UE 上搭配较新的 NVIDIA 显卡驱动进行测试，务必核实驱动缓存清理操作是否真正生效——Looman 曾特别提醒，驱动层缓存文件扩展名的变更曾导致部分旧版清理参数失效。[作者的冷缓存测试说明](https://tomlooman.com/unreal-engine-psocaching/)
