---
title: "Why Does the First Camera Turn Still Stutter When Materials Are Already Cooked?"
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

<span id="capture-the-frame-when-the-character-turns-around" aria-hidden="true"></span>
## Dissecting the First-Turn Hitch in an Exhibition Hall

Picture a virtual exhibition hall: a player pushes open the door, turns toward a glass display cabinet for the first time, and the frame suddenly freezes, yet circling back a second time runs completely smoothly. If the hitch were purely caused by excessive translucent overdraw, every glance at the cabinet would incur a heavy GPU rendering cost. Conversely, when the pause happens strictly on the first pass, the investigation has to expand to asset streaming, object initialization, and graphics pipeline creation. Simply observing that the second lap is smooth is not enough to distinguish among these causes.

A real-world case documented by Tom Looman provides a concrete starting point: in an Unreal Insights capture of a Windows DX12 title, he isolated a 54.1 ms Pipeline State Object (PSO) compilation. During packaging, the Cook process prepares shader bytecode ahead of time, but once the build runs on the target machine, the graphics driver still has to compile a matching PSO for the active draw call. Even when the underlying shader bytecode is identical, pairing it with a different vertex input layout, blend state, or render target format requires the driver to generate a distinct graphics PSO. Confirming that a material asset has finished loading therefore rules out only part of the suspect list—and that 54.1 ms spike reflects the specific measurement captured in the author's trace. [Looman's Original Timeline](https://tomlooman.com/unreal-engine-psocaching/) · [Epic's breakdown of the complete PSO state](https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine?application_version=5.3)

<span id="pre-caching-has-been-enabled-but-what-kind-of-failures-could-still-occur" aria-hidden="true"></span>
## PSO Precaching Is Enabled—What Can Still Go Wrong?

According to Epic's UE 5.3 documentation for Windows D3D12 cooked builds, supported components gather material, vertex factory, and related rendering state during `PostLoad`, pass that data to the corresponding mesh passes to generate candidate pipelines, and dispatch them to background threads for compilation. If the glass display cabinet loads alongside the entire map at startup, the loading screen usually gives those background workers plenty of time to finish. However, if the cabinet streams in only when the player pushes open the hall doors, the precache request and the component's first visible frame may be separated by a single frame. Under those conditions, the engine's default delay proxy creation strategy holds the component back so it pops in late, whereas falling back to a default material introduces an obvious surface-replacement artifact. Testing precaching behavior therefore requires comparing frame-time spikes directly against the exact frame an object appears on screen. [Epic · Component PSO and Proxy Creation](https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine?application_version=5.3)

To narrow down where a miss occurs, enable `r.PSOPrecache.Validation=2` in a Development build, and add `r.PSOPrecache.Validation.TrackMinimalPSOs=1` if you need to inspect each tracking tier separately. Hold the test route and quality preset constant, watch the live counter shifts via `stat PSOPrecache`, and then cross-check individual long frames in Insights. The table below outlines a verification sequence built around the official counter definitions: [Epic · Validation and Tracking](https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine?application_version=5.3)

| observe | Hypotheses to be verified in the exhibition hall |
| --- | --- |
| `Too late` add | The request has been made, and compilation is still ongoing during the rendering process. Keep the material unchanged. Load the display case one room ahead of time. See if improving both the long frames and the late appearance will be beneficial. |
| `Missed` add | The pipelines actually in use have not been properly prefetched. If a Shader-only or Minimal hit is located for the same rendering, but a Full miss occurs, it is advisable to first check the rendering target information. The differences among the three layers can help narrow down the scope of the issue. |
| `Untracked` add | Check the tracking support for the vertex factory and mesh pass by the current engine version. Attribution of unknown items to a specific material requires additional log evidence. |
| The compilation task is happening in the background, but the long frames are occurring elsewhere. | Check whether the first rendering actually waits for that task, while also checking the loading or game thread operations in the same frame. The number of background tasks alone is insufficient to explain the pauses observed by players. |

<span id="why-does-one-recording-yield-three-different-quantities" aria-hidden="true"></span>
## Offline Tooling Check: Why One Recording Yields Three Different Counts

Rendering paths that automatic precaching misses—yet can be triggered reliably during testing—can be supplemented with a recorded pipeline cache. In practice, you run a Development build along the target route with `-logPSO` to capture the exact pipeline combinations encountered at runtime. The resulting recording identifies shaders solely by bytecode hash, whereas the `.shk` stable key files emitted during Cook map those hashes back to stable descriptions such as material names, shader types, and vertex factories. Running `expand` combines the recording with those key mappings to produce an `.spc` file, allowing a subsequent Cook to map stable descriptions back into binary PSOs valid for that build. Because this translation depends strictly on a matching Shader Format, a Windows D3D12 SM6 recording cannot be converted directly for Vulkan. [Epic · Recording Formats and Platform Boundaries](https://dev.epicgames.com/documentation/en-us/unreal-engine/manually-creating-bundled-pso-caches-in-unreal-engine?application_version=5.3)

To verify how the offline conversion behaves under the hood, we performed a byte-for-byte check on three inputs from Looman's pinned commit: an SM6 recording tagged with CL 28051148, a project stable key file, and a global stable key file. Using `ShaderPipelineCacheTools` from UE 5.3.2 (CL 29314046), we ran four comparison passes against the exact same recording, including a final pass that fed in a duplicate copy of that recording: [Author Directory with Same Bytes Available](https://github.com/tomlooman/ActionRoguelike/tree/0d85dff63a260a74dc944537b42b8615e680e5ee/CollectedPSOs)

| Content for expand | Unduplicated Recording PSO after Reading | Stable combination |
| --- | ---: | ---: |
| Recording + Project Key + Global Key | 321 | 393 |
| Recording + Project Key | 321 | 28 |
| Recording + Global Keys | 321 | 354 |
| Two identical recordings + two key tables | 321 | 393 |

Because a single bytecode hash can map to multiple stable state descriptions—and the tool also filters for valid shader stage pairings—the 321 deduplicated recording entries expand into 393 stable combinations when both key files are supplied, which is why the standalone counts from the two key tables (28 and 354) cannot simply be added together. When we fed the complete `.spc` from the first row back into `build` alongside both key files, the engine log reported 72 entries merged and 0 rejected, writing out 321 binary entries in total (90 graphics, 231 compute, and 0 ray tracing). Feeding the exact same route recording in twice did not increase coverage; discovering new combinations requires changing quality presets or triggering cutscenes and dynamically spawned actors absent from the original path. Note that all of these runs executed UE's offline command-line tool directly without rendering any game frames.

This matrix also exposes a silent build-pipeline pitfall: passing the `.spc` expanded with only the project key file into the full `build` step still exits with a success status, yet produces just 13 final entries—mappings dropped during `expand` cannot be recovered by supplying both key files at `build` time. In a separate pass expanded with only the global key file, `build` read back 300 entries after merging but actually wrote out 301. Holding all other inputs fixed and setting `r.ShaderPipelineCacheTools.IncludeComputePSODuringCook` to 0 dropped the output to 300 entries, keeping graphics PSOs at 75 while reducing compute PSOs from 226 to 225. That confirms the extra entry in this dataset came from a compute PSO injected during the build step, underscoring why log comparisons must always specify which pipeline stage is being compared.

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

The reference archive includes an input verification script alongside eight expected readout sets. You can run Python independently to verify the SHA-256 hashes of the author's original files, and once Windows UE 5.3.2 is installed, rerun the conversion inside an empty content project to compare each count line by line. [Download PSO Cache Simulation Experiment (ZIP)](/labs/ue53-pso-cache-repro.zip)

<span id="from-a-successful-tool-development-to-a-verification-perceivable-by-players" aria-hidden="true"></span>
## From Offline Tool Success to Player-Perceivable Verification

To wire this workflow into your exhibition hall project, configure the packaging pipeline to emit stable keys first: set `NeedsShaderStableKeys=true` under `[DevOptions.Shaders]` in your Engine configuration, and enable `bShareMaterialShaderCode` and `bSharedMaterialNativeLibraries` in your project packaging settings. Enable `r.ShaderPipelineCache.Enabled=1`, cook the target SM6 build, pull the generated key tables from `Metadata/PipelineCaches`, and record your traversal route using that exact package. If you adopt the author's hybrid approach—combining automatic precaching with manual supplemental recordings—set `r.ShaderPipelineCache.ExcludePrecachePSO=1` so graphics PSOs already handled by runtime precaching are excluded during precache-and-validation runs. Place the converted `.spc` file into `Build/Windows/PipelineCaches/` and repackage. Next, verify that the entry count written at the end of the Cook log matches the cache entries opened at game startup, then walk the identical camera-turn route to confirm no new PSO compilations fire. Looman noted that decals were missed in an earlier engine version in one example, while also documenting improvements to decal component coverage in later releases. [Author Combination Configuration and Version Description](https://tomlooman.com/unreal-engine-psocaching/) · [Epic · In-game Cache Verification](https://dev.epicgames.com/documentation/en-us/unreal-engine/manually-creating-bundled-pso-caches-in-unreal-engine?application_version=5.3)

Finally, capture two paired recordings and Unreal Insights traces before and after the fix. For the first run, enter the exhibition hall with a verified cold driver shader cache, logging the initial load wait, the frame where the camera first turns, and the exact frame the display cabinet appears. For the second run, perform a warm launch on the same machine and build, repeating the identical movement and camera turn. Comparing the cold and warm pairs across pre-fix and post-fix builds reveals whether the hitch was genuinely eliminated, shifted onto the loading screen, or merely hidden behind delayed proxy creation. When testing older UE versions against newer NVIDIA drivers, verify that your cache-clearing procedure actually wipes the active driver cache—Looman specifically noted cases where driver cache file-extension changes rendered older cleanup parameters ineffective. [Author's Cold Cache Testing Instructions](https://tomlooman.com/unreal-engine-psocaching/)
