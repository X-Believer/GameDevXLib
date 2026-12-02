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

## 先抓住转身那一帧

设想一个展厅。玩家第一次转身看向玻璃展柜时画面突然停顿，再绕回来却很流畅。如果原因是半透明像素太多，每次看向展柜都可能付出 GPU 绘制成本。如果只在第一次经过时卡，还要查资产读入、对象初始化和管线创建。单凭第二圈变快，无法在这些解释之间做出判断。

Tom Looman 的案例给了一个可查的线索。他在 Windows DX12 游戏的一段 Insights 记录里找到了一次耗时 54.1 ms 的 PSO 编译，绘制在等待它。Cook 可以准备着色器字节码。到了目标电脑，驱动还需要为这次绘制创建管线状态对象（Pipeline State Object）。同一个着色器搭配不同的顶点输入、混合方式或渲染目标，就可能需要不同的图形 PSO。因此，看到材质已经加载，只能排除一部分猜测。54.1 ms 来自作者那一次采样。[Looman 的原始时间线](https://tomlooman.com/unreal-engine-psocaching/) · [Epic 对完整 PSO 状态的分解](https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine?application_version=5.3)

## 已经开了预缓存，哪一种失败仍可能发生？

在 Epic 的 UE 5.3 文档所述的 Windows D3D12 已 Cook 构建中，支持的组件会在 `PostLoad` 阶段收集材质、顶点工厂等信息，由对应的 mesh pass 生成候选管线，交给后台线程编译。展柜若随整张地图加载，加载画面能给后台留出时间。若玩家推开门才流入整座展柜，首次显示与请求可能只隔一帧。默认的延迟代理创建策略会让组件晚一点出现，改用默认材质则有表面替换的视觉代价。测试时要同时看帧时间和物体出现的时刻。[Epic · 组件 PSO 与代理创建](https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine?application_version=5.3)

在 Development 包启用 `r.PSOPrecache.Validation=2`，如需逐层判断，再开 `r.PSOPrecache.Validation.TrackMinimalPSOs=1`。固定路线和画质，用 `stat PSOPrecache` 看计数变化，再回到 Insights 的长帧逐项核对。下面是根据官方计数定义设计的排查顺序。[Epic · Validation and Tracking](https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine?application_version=5.3)

| 观察 | 展厅里要验证的假设 |
| --- | --- |
| `Too late` 增加 | 已经请求，绘制时仍在编译。保持材质不变，把展柜提前一个房间加载，再看长帧和晚出现是否一起改善。 |
| `Missed` 增加 | 实际用到的管线没有被正确预取。如果定位到同一次绘制的 Shader-only、Minimal 命中而 Full 遗漏，优先核对渲染目标信息，三层的差异可以缩小范围。 |
| `Untracked` 增加 | 检查当前引擎版本对该顶点工厂和 mesh pass 的跟踪支持。把一次未知项归因给特定材质，需要额外的日志证据。 |
| 编译任务出现在后台，但长帧发生在别处 | 找首次绘制是否真的等待该任务，同时检查同帧的加载或游戏线程工作。单计后台任务数不足以解释玩家看到的停顿。 |

## 一次录制为什么会得到三个不同的数量？

自动预取覆盖不到且能重复触发的路径，可以用录制缓存来补。开发包沿路线用 `-logPSO` 记录实际遇到的组合。录制文件里的着色器用字节码哈希标识，Cook 生成的 `.shk` 则把哈希与材质、着色器类型、顶点工厂等稳定描述联系起来。`expand` 使用这些映射生成 `.spc`，下次 Cook 才能将稳定描述映射回该构建能够使用的二进制 PSO。这个过程依赖匹配的 Shader Format。Windows D3D12 SM6 的记录不能直接转给 Vulkan。[Epic · 录制格式与平台边界](https://dev.epicgames.com/documentation/en-us/unreal-engine/manually-creating-bundled-pso-caches-in-unreal-engine?application_version=5.3)

我们从 Looman 的固定提交逐字节核对了三份输入，一份带 CL 28051148 标识的 SM6 录制、一份项目稳定键和一份全局稳定键。用 UE 5.3.2（CL 29314046）的 `ShaderPipelineCacheTools` 跑以下对照，所有行共用同一记录。最后一行再输入一份该录制的原样拷贝。[可领取相同字节的作者目录](https://github.com/tomlooman/ActionRoguelike/tree/0d85dff63a260a74dc944537b42b8615e680e5ee/CollectedPSOs)

| 送给 expand 的内容 | 读入后不重复的录制 PSO | 输出的稳定组合 |
| --- | ---: | ---: |
| 录制 + 项目键 + 全局键 | 321 | 393 |
| 录制 + 项目键 | 321 | 28 |
| 录制 + 全局键 | 321 | 354 |
| 两份相同录制 + 两份键表 | 321 | 393 |

同一个字节码哈希可以对应多种稳定描述，工具还要筛选能配合使用的着色器阶段。于是这批数据里 321 项可展开成 393 个组合，两张键表分别运行的数量也不能简单相加。用完整键表将第一行的 `.spc` 再 `build`，引擎日志报告合并 72 项、拒绝 0 项，最终写出 321 项，其中图形 90、计算 231、光追 0。重复录制这条相同的路线没有扩大覆盖。要寻找新组合，可以换画质，或触发原路线未出现的过场、动态生成的物件。这里实际运行了 UE 的离线工具，未绘制游戏帧。

还可以查出一种容易漏报的构建问题。把仅用项目键得到的 `.spc` 交给相同的完整 build 输入，工具仍以成功退出，最终却只有 13 项。丢掉的映射不能靠最后补齐两份键表找回。另一组仅用全局键展开，build 合并后读回 300 项，实际写出 301 项。固定其余输入，单独将 `r.ShaderPipelineCacheTools.IncludeComputePSODuringCook` 设为 0，结果变为 300 项，图形保持 75，计算从 226 降到 225。因此，在这组数据里可以把多出的一项定位到构建时的计算 PSO 补入。比较两份日志时先写清是在比较哪一步。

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

下载包附带输入校验脚本和八组预期读数。Python 可以单独核对作者文件的 SHA-256。安装 Windows 版 UE 5.3.2 后，可以在空工程里重跑转换并逐项比较结果。[下载 PSO 缓存复现实验（ZIP）](/labs/ue53-pso-cache-repro.zip)

## 从一次工具成功，到一次玩家可感知的验证

在自己的展厅项目里，在 Engine 配置的 `[DevOptions.Shaders]` 段设置 `NeedsShaderStableKeys=true`，在项目打包设置中启用 `bShareMaterialShaderCode` 和 `bSharedMaterialNativeLibraries`。启用 `r.ShaderPipelineCache.Enabled=1` 后 Cook 当前 SM6 构建，从该次 Cook 的 `Metadata/PipelineCaches` 取键表，再用同一包录自己的路线。若采用作者的自动预取加人工补录方案，`r.ShaderPipelineCache.ExcludePrecachePSO=1` 可以在开启预取和验证时，排除已被运行时预取的图形 PSO。将转换所得 `.spc` 放入项目的 `Build/Windows/PipelineCaches/` 后重新打包。先比对 Cook 日志里最终**写出**的条目和游戏启动时实际**打开**的缓存条目，再用同一条转身路线检查是否仍遇到新 PSO。某个示例里贴花曾经遗漏，是 Looman 对早期版本的观察。他也记下了后续版本对贴花组件覆盖的改进。[作者的组合配置与版本说明](https://tomlooman.com/unreal-engine-psocaching/) · [Epic · 包内缓存验证](https://dev.epicgames.com/documentation/en-us/unreal-engine/manually-creating-bundled-pso-caches-in-unreal-engine?application_version=5.3)

最后留两条录像和对应 trace。第一条在可确认的冷驱动缓存条件下进入展厅，记录加载等待、转身那一帧及展柜出现的时刻。第二条用同机同包热启动，重复同一动作。对照修复前后的两组冷、热数据，就能发现卡顿是否被移到了加载画面，或被延迟显示掩盖。对老版本 UE 搭配较新的 NVIDIA 驱动，还应确认实际缓存清理有效，Looman 特别记录过文件扩展名改变导致旧参数失效的情况。[作者的冷缓存测试说明](https://tomlooman.com/unreal-engine-psocaching/)
