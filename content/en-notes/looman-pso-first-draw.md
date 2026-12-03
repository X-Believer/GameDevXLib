---
title: "If the materials are already cooked, why does the first camera turn still hitch?"
subtitle: "The first rendering of Tom Looman's DX12 case diagnosis, followed by the expansion, merging, and reconstruction of the 321 PSOs recorded by the author using UE 5.3.2."
kind: "教程精读"
group: "UE 渲染与性能"
categories: ["engine", "authors", "source"]
sourceAuthors: ["Tom Looman", "Epic Games"]
keywords: ["PSO", "PSO Precaching", "Bundled PSO", "ShaderPipelineCacheTools", "Unreal Insights", "DX12", "Pipeline State Object", "Pipeline Status Object", "Shader lag", "Cold start", "Stable key", "Too late", "Missed"]
status: "全文与 UE 5.3.2 工具实测"
related: ["tom-looman", "ue-primary-assets-bundles", "gdc-2021-alpha-point"]
sources: [{"label": "Tom Looman · Setting up PSO Precaching & Bundled PSOs for Unreal Engine", "url": "https://tomlooman.com/unreal-engine-psocaching/"}, {"label": "Epic · UE 5.3 PSO Precaching · Component Pre-fetching, Validation Hierarchical, and Counting", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine?application_version=5.3"}, {"label": "Epic · UE 5.3 Creating a Bundled PSO Cache · Recording, Conversion, and Running Logs", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/manually-creating-bundled-pso-caches-in-unreal-engine?application_version=5.3"}, {"label": "Tom Looman · ActionRoguelike · Original recording and stable version of this experiment, ready for submission", "url": "https://github.com/tomlooman/ActionRoguelike/tree/0d85dff63a260a74dc944537b42b8615e680e5ee/CollectedPSOs"}]
---

## Capture the frame when the character turns around

Imagine an exhibition hall. When the player first turns to look at the glass display cabinet, the animation suddenly pauses, but the subsequent turn is smooth. If the issue is due to too many translucent pixels, each glance at the display cabinet could incur GPU rendering costs. If there is a lag only during the first pass, additional processes such as asset loading, object initialization, and pipeline creation would be required. Simply making the second turn faster does not justify the differences between these explanations.

Tom Looman's case provided a useful clue. He found a PSO compilation that took 54.1 milliseconds in an Insights record for a Windows DX12 game. This compilation occurred while the drawing was waiting for it to complete. Cook could prepare the shader bytecode. On the target computer, the driver still needed to create a Pipeline State Object for this drawing. Different shaders with different vertex inputs, blending methods, or rendering targets might require different graphical PSOs. Therefore, seeing that the material had been loaded, some possibilities could be ruled out. The 54.1 milliseconds came from the author's sampling. [Looman's Original Timeline](https://tomlooman.com/unreal-engine-psocaching/) · [Epic's breakdown of the complete PSO state](https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine?application_version=5.3)

## Pre-caching has been enabled, but what kind of failures could still occur?

In the Windows D3D12 "cooked" build described in Epic's UE 5.3 documentation, supported components collect information such as materials and vertex factories during the `PostLoad` phase. The corresponding mesh passes generate candidate pipelines, which are then compiled by background threads. If the exhibition hall is loaded along with the entire map, the loading process can afford time for background processing. However, if the player must push open the door to access the entire exhibition hall, the first display and request may occur only after one frame. The default delay proxy creation strategy causes components to appear later, and using the default material has a visual cost associated with surface replacement. During testing, it is important to compare frame time with the moment objects appear. [Epic · Component PSO and Proxy Creation](https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine?application_version=5.3)

When the `r.PSOPrecache.Validation=2` is enabled in the Development package, if you need to check each level individually, enable `r.PSOPrecache.Validation.TrackMinimalPSOs=1`. For fixed routes and image quality, use `stat PSOPrecache` to monitor changes in counts, and then go back to the Insights section to check each long frame item by item. The following is the troubleshooting order designed based on the official counting definitions. [Epic · Validation and Tracking](https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine?application_version=5.3)

| observe | Hypotheses to be verified in the exhibition hall |
| --- | --- |
| `Too late` add | The request has been made, and compilation is still ongoing during the rendering process. Keep the material unchanged. Load the display case one room ahead of time. See if improving both the long frames and the late appearance will be beneficial. |
| `Missed` add | The pipelines actually in use have not been properly prefetched. If a Shader-only or Minimal hit is located for the same rendering, but a Full miss occurs, it is advisable to first check the rendering target information. The differences among the three layers can help narrow down the scope of the issue. |
| `Untracked` add | Check the tracking support for the vertex factory and mesh pass by the current engine version. Attribution of unknown items to a specific material requires additional log evidence. |
| The compilation task is happening in the background, but the long frames are occurring elsewhere. | Check whether the first rendering actually waits for that task, while also checking the loading or game thread operations in the same frame. The number of background tasks alone is insufficient to explain the pauses observed by players. |

## Why does one recording yield three different quantities?

Paths that cannot be covered by automatic prefetching and can be triggered repeatedly can be compensated by recorded caches. The development package records the actual combinations encountered along the route using `-logPSO`. The shaders in the recorded files are identified by bytecode hashes, and the `.shk` files generated by Cook associate the hashes with stable descriptions such as materials, shader types, and vertex factories. `expand` uses these mappings to generate `.spc`, allowing Cook to map the stable descriptions back into binary PSOs that can be used in subsequent builds. This process relies on a matching Shader Format. Records for Windows D3D12 SM6 cannot be directly transferred to Vulkan. [Epic · Recording Formats and Platform Boundaries](https://dev.epicgames.com/documentation/en-us/unreal-engine/manually-creating-bundled-pso-caches-in-unreal-engine?application_version=5.3)

We compared the three versions of the input byte by byte using the Looman fixed submission method: one version with the CL 28051148 identifier from the SM6 recording, one version with the project stability key, and one version with the global stability key. The comparison was performed using `ShaderPipelineCacheTools` in UE 5.3.2 (CL 29314046). All lines share the same record. The last line included a copy of the original recording. [Author Directory with Same Bytes Available](https://github.com/tomlooman/ActionRoguelike/tree/0d85dff63a260a74dc944537b42b8615e680e5ee/CollectedPSOs)

| Content for expand | Unduplicated Recording PSO after Reading | Stable combination |
| --- | ---: | ---: |
| Recording + Project Key + Global Key | 321 | 393 |
| Recording + Project Key | 321 | 28 |
| Recording + Global Keys | 321 | 354 |
| Two identical recordings + two key tables | 321 | 393 |

The same bytecode hash can correspond to multiple stable descriptions. Tools also need to filter out shaders that can be used together. Therefore, 321 items in this set can be expanded into 393 combinations. The number of instances for the two key tables cannot be simply added together. Using the complete key table for the first row... `.spc` again `build` The engine log report shows 72 items merged and 0 rejected, resulting in a total of 321 items. Among these, 90 are related to graphics, 231 to computing, and 0 to ray tracing. Re-recording the same route did not increase coverage. To find new combinations, one can change the quality or trigger scenes that were not present in the original route, as well as dynamically generated objects. In this case, UE's offline tools were actually used, but no game frames were rendered.

It is also possible to detect a build issue that is often overlooked. When using only the project key to generate the `.spc` file, the tool still exits successfully, but only 13 items are produced in the final result. The lost mappings cannot be recovered by filling in the two key tables at the end. Another set of data was generated using only global keys; after merging the builds, 300 items were read back, but 301 items were actually produced. By keeping the rest of the inputs constant and setting `r.ShaderPipelineCacheTools.IncludeComputePSODuringCook` to 0, the result became 300 items, with the graphics remaining at 75, and the computation reduced from 226 to 225. Therefore, in this set of data, the extra item can be attributed to the computation PSO that was added during the build process. When comparing the two logs, it is important to specify which step is being compared.

```powershell
# Run from the content project's directory. Put the three inputs from the pinned commit above in CollectedPSOs.
# Adjust the installation path to match your machine. Use NullRHI to verify the offline conversion.
$editor = "D:/UnrealEngine/UE_5.3/Engine/Binaries/Win64/UnrealEditor-Cmd.exe"
$project = (Get-ChildItem *.uproject -File | Select-Object -First 1).FullName
$inputs = (Resolve-Path ./CollectedPSOs).Path
$spc = Join-Path $PWD 'PSO_ActionRoguelike_PCD3D_SM6.spc'
& $editor $project -run=ShaderPipelineCacheTools expand "$inputs/*.rec.upipelinecache" "$inputs/*.shk" $spc -nullrhi -unattended

# Remap using the same set of keys. Examine merges, rejections and the counts of graphics and compute entries.
$binary = Join-Path $PWD 'ActionRoguelike_PCD3D_SM6.stable.upipelinecache'
& $editor $project -run=ShaderPipelineCacheTools build $spc "$inputs/*.shk" $binary -nullrhi -unattended
```

The download package includes an input verification script and eight sets of expected readings. Python can independently verify the SHA-256 of the author's files. After installing the Windows version of UE 5.3.2, the conversion process can be rerun in an empty project, and the results can be compared item by item. [Download PSO Cache Simulation Experiment (ZIP)](/labs/ue53-pso-cache-repro.zip)

## From a successful tool development, to a verification perceivable by players

In my exhibition hall project, in the Engine configuration `[DevOptions.Shaders]` Segmentation `NeedsShaderStableKeys=true` Enable it in the project packaging settings `bShareMaterialShaderCode` and `bSharedMaterialNativeLibraries` Enable `r.ShaderPipelineCache.Enabled=1` Current SM6 is built after the previous Cook. `Metadata/PipelineCaches` Extract the key table, and then record one's own route using the same package. If the author adopts the automatic prefetching plus manual supplementation approach. `r.ShaderPipelineCache.ExcludePrecachePSO=1` It is possible to exclude the graphics PSO that have already been prefetched during the start of prefetching and verification. The results will be transformed accordingly. `.spc` project-specific `Build/Windows/PipelineCaches/` Repackaging later. First comparing with the final Cook logs.**write**the entries and the actual state when the game starts**open**Cache entries are checked using the same route to see if new PSOs are encountered. In one example, some decorations were overlooked; this was observed by Looman in earlier versions. He also noted the improvements made to the decoration components in subsequent versions. [Author Combination Configuration and Version Description](https://tomlooman.com/unreal-engine-psocaching/) · [Epic · In-game Cache Verification](https://dev.epicgames.com/documentation/en-us/unreal-engine/manually-creating-bundled-pso-caches-in-unreal-engine?application_version=5.3)

Finally, keep two recordings and corresponding traces. The first recording captures the moment when the system enters the exhibition hall under confirmed cold drive cache conditions, including the loading wait time, the moment the system turns around, and the moment the display cabinets appear. The second recording uses a hot start with the same hardware and package, repeating the same actions. By comparing the two sets of cold and hot data before and after the fix, it is possible to determine whether the lag was shifted to the loading screen or masked by delayed display. For older versions of UE paired with newer NVIDIA drivers, it is also necessary to confirm that the actual cache cleanup is effective. Looman has specifically recorded cases where changes in file extensions caused old parameters to become invalid. [Author's Cold Cache Testing Instructions](https://tomlooman.com/unreal-engine-psocaching/)
