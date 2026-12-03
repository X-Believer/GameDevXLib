---
title: A corridor full of rubble. Why did Alpha Point’s GPU capture lead to water shadows?
subtitle: Follow The Coalition from a 6.3 ms shadow pass on Xbox Series X to the ordinary overlay mesh that helps explain it.
kind: GDC 精读
group: GDC 2021
year: '2021'
categories:
- gdc
- engine
keywords:
- Alpha Point
- The Coalition
- Colin Penty
- Kate Rayner
- Nanite
- Lumen
- Virtual Shadow Maps
- VSM
- TSR
- GPU profiling
- PIX
- Groom
- modular floors
speakers:
- Kate Rayner
- Colin Penty
status: 全场转录精读
related:
- gdc-2021
- gdc-2023
sources:
- label: GDC Vault · session and recording
  url: https://www.gdcvault.com/play/1027529/-Alpha-Point-UE5-Demo
- label: GDC original player · English captions available
  url: https://gdcvault.blazestreaming.com/?id=13c24a06af504e9e968c9ba67fe07590
- label: Unreal Engine official channel · full talk
  url: https://www.youtube.com/watch?v=X2FBFFBDJf0
- label: Epic documentation · virtual shadow maps and GPU profiling
  url: https://dev.epicgames.com/documentation/unreal-engine/virtual-shadow-maps-in-unreal-engine
---

A corridor contains more than a hundred million triangles and runs too slowly. Ask the artists to reduce the meshes, or open a GPU capture? At 1080p, The Coalition’s Colin Penty measured about 6.3 ms for virtual shadow maps. PIX led him to costly shadow casters, including large sheets of water and sand close to the ground. Turning off their shadow casting left the underlying tiles and carvings intact and brought the shadow pass down to about 3.0 ms. To understand the work he removed, start with why the water was a separate layer at all. [Full GDC recording, 36:48–37:46](https://www.gdcvault.com/play/1027529/-Alpha-Point-UE5-Demo)

**Material and conditions.** This study follows the full English caption track in the official player, from Kate Rayner’s introduction through Penty’s environment and character tests and the closing credits. Timestamps follow GDC Vault. At 09:32–09:54 the speakers identify the environment demo as UE5 Early Access on Xbox Series X, with 30 FPS cinematic shots, roughly 1080p–1440p internal input, and TSR output at 4K. The interactive test targeting 60 FPS starts at 44:06. The original session runs about 59 minutes. Epic also hosts a full recording. [GDC captioned player](https://gdcvault.blazestreaming.com/?id=13c24a06af504e9e968c9ba67fe07590) · [Epic recording](https://www.youtube.com/watch?v=X2FBFFBDJf0)

## The artist’s first budget is time spent revising

**12:18–13:33.** If a brick pattern lives in a texture, an artist can try a different tiling scale. If the joints are sculpted into a high-resolution mesh, changing UVs will not fix its silhouette. The team roughed out the sculpt, placed a character beside it, and judged detail at player scale before refining it. Penty reports that about 300,000–500,000 triangles per individual asset felt comfortable for these artists. Around a million, UV editing and reimport started slowing iteration. This was a limit observed in a particular workflow. To set an asset budget elsewhere, identify which operation actually becomes slow. [Rough sculpts, character reference, and DCC tests](#alpha-material)

**25:43–27:29.** Penty estimates that one unique sculpt for a 20-metre-square room could put roughly 20 million triangles into its floor alone. A Blueprint instead tiles reusable carved stone geometry and generates separate conventional meshes for water or sand. Artists paint vertex colors on the overlay, use World Position Offset to move the mesh, and use Pixel Depth Offset to tune how adjoining depths appear. The same stone can be dry, flooded, or partly buried. This choice explains the large non-Nanite overlay that later turned up in the capture. [Floor Blueprint and overlay example](#alpha-material)

## After counting geometry, check which passes draw it

**36:48–37:46.** The overlay depicts water and sand, but its component settings also included it in shadow generation. In PIX, Penty found individual large casters costing around 0.7 ms. He identified them and checked whether each shadow was necessary. Disabling the group reduced the measured pass from 6.3 ms to about 3.0 ms. The saving of roughly 3.3 ms was about 52% **of this shadow pass in this test**. Epic’s VSM documentation also distinguishes writing shadow depths from projecting shadows in the image. The pages needing redraw and the geometry rendered into them both influence depth cost. [PIX investigation](#alpha-shadow) · [Epic on VSM performance](https://dev.epicgames.com/documentation/unreal-engine/virtual-shadow-maps-in-unreal-engine)

**38:08–38:53.** On the same Series X at 1080p, Nanite took about 2.095 ms looking down the corridor and about 2.0 ms facing a nearby wall. These samples establish similar Nanite costs for two views. Foliage, overlays, and characters still used conventional rendering, with Base Pass and Prepass together taking about 1.185 ms in this scene. The 2 ms facing the wall tells us neither the cost of all visible content nor the whole frame. The next capture still needs shadows, materials, and other objects in view. [Corridor, wall, and conventional passes](#alpha-shadow)

## Report image quality, memory, and frame rate separately

| Recording | What Penty compared | What the result supports |
| --- | --- | --- |
| 28:21–29:08 | TSR on Series X took about 2.7 ms reconstructing 1440p to 4K and 2.23 ms from 1080p to 4K. Look at grass, sand, and stone in the comparison. | Lower input resolution saves time. Inspect detail in motion to decide whether the result is acceptable. |
| 32:31–33:41 | Lumen quality 1.0 took about 5.6 ms, quality 0.25 about 4.4 ms, and a custom setup about 3.688 ms. Lower GI quality also introduced local flicker and ghosting. | Keep footage from a moving camera alongside timing data to see where the compromise appears. |
| 43:12–43:48 | The static-mesh memory category for 44 unique objects was about 61 MB. Penty separately reported a 512 MB Nanite streaming pool and more than 1 GB in the Nanite total. The environment covered a corridor and a room. | The 61 MB figure describes one category. A complete level may also keep adjoining rooms resident during transitions and show more characters. Establish what each statistic includes before adding figures. |
| 44:06–44:49 | Walking around a development build targeting 60 FPS averaged about 46 FPS, with GPU time around 21 ms. Lumen and virtual shadows led the costs, followed by TSR and Nanite. | At 60 FPS, the frame has about 16.67 ms. Find which passes actually exceed the budget and decide how many milliseconds to recover. The earlier 30 FPS cinematic measured a different workload. |
| 54:09–54:42 and 56:02–56:25 | In a separate character close-up near 1080p, Groom hair took about 8.7 ms. Disabling sky-light ambient occlusion on the strands saved about 2.5 ms in one trial. A later work-in-progress shot returned the character to the environment. | One console can run different workloads. Adding 8.7 ms from a stand-alone close-up to the corridor’s 21 ms cannot predict a combined frame rate. |

The figures refer to the builds, cameras, and hardware in the 2021 talk. The final column is this archive’s interpretation for production. A current UE5 project needs captures of its own. [Caption references for the reported budgets](#alpha-budget)

## An Unreal Editor A/B test for one puddle’s shadow

**Question.** Can an overlay stop casting its own shadow, preserve the shadow a pillar or step casts onto it, and reduce GPU work? In a VSM-enabled project, make a short corridor of six repeated stone tiles, one pillar, and a movable light held in a fixed position. Add a conventional static mesh with Nanite disabled as a shallow-water overlay. Give it an opaque, low-roughness test material so variant A can write shadow depth. Keep it slightly above the tiles to avoid depth conflicts, with an edge visible from the side. Over five seconds, move a camera from the corridor entrance toward the pillar base and then close to the water. Fix internal and output resolution, quality, lighting, route, and playback speed.

1. **A.** Leave the overlay component’s `Cast Shadow` enabled. Run one warm-up, then record three passes from the same start. Use the GPU Profiler or platform capture tool for whole-frame GPU time, Shadow Depths, and Shadow Projection. Save images at the pillar foot, water edge, and first tile crossing.
2. **B.** Disable only `Cast Shadow` on the overlay. Repeat A. Is the pillar’s shadow still there? Magnify the water edges and look for light leaks, floating geometry, or lost contact outlines. Observe cached pages separately from pages marked for redraw. [Epic on caching, visualization, and GPU profiling](https://dev.epicgames.com/documentation/unreal-engine/virtual-shadow-maps-in-unreal-engine)
3. **Interpret the difference.** Align captures by camera position and keep both whole-frame and shadow-pass timings. If Shadow Depths falls but the frame barely changes, inspect other passes and bottlenecks. If the difference sits inside the spread of the three runs, report that this level produced no discernible saving. The overlay may already be small or its shadow pages cached. Optionally repeat with a slowly moving light, keeping those results separate. If a necessary outline disappears, retain A or test a smaller caster in a fresh comparison.

The five-second camera path can later test other views. The following run fixes the camera to isolate the draws attributable to one overlay.

## Windows measurement: does the pillar shadow survive?

In UE 5.3.2, the archive placed a slightly uneven, opaque blue mesh over a floor. It measured 20 m by 8 m and contained 65,536 conventional triangles. Six pillars kept casting shadows throughout. From one fixed camera, the image on the left shows the overlay with `CastShadow` on and the image on the right shows it off. Inspect the blue edge toward the left: its thin shadow on the floor fades. The long pillar shadows on the right remain on the blue surface. A component can continue receiving other objects’ shadows after it stops casting.

<a href="../../labs/ue53-vsm-cast-shadow.webp"><img src="../../labs/ue53-vsm-cast-shadow.webp" width="1280" height="360" loading="lazy" decoding="async" alt="Two captures of the same floor and pillars. The blue overlay casts a thin edge shadow on the left. That edge fades on the right while pillar shadows remain in both.">Open the full-size comparison from the fixed camera</a>

The test ran on a GeForce RTX 4060 Laptop GPU in D3D12, SM6, at 640 × 360. Two independent UE launches each warmed up for 90 frames. Static and rotating lights used the same alternating order of enabled and disabled states. Each state lasted 36 frames, with one `ProfileGPU` request at step 24. The table reports GPU time for **RenderVirtualShadowMaps(Non-Nanite)**. Each cell covers eight captures, with minimum and maximum in parentheses.

| Directional light | Overlay casting on | Overlay casting off | Draws in this pass |
| --- | --- | --- | --- |
| Fixed angle | 1.40 ms (0.20–5.04) | 0.42 ms (0.10–0.51) | 8 down to 7 every time |
| Rotating 0.12° per frame | 1.70 ms (1.07–2.24) | 0.59 ms (0.41–0.95) | 8 down to 7 every time |

**Interview follow-up: can the level now budget an extra millisecond?** Across 32 captures the pass consistently lost one draw and the picture retained its pillar shadows. Across the fixed-light group, whole-frame GPU time ranged from 2.06 to 15.10 ms. GPU clock during sampling ranged from 225 MHz to 1890 MHz. Set a shipping-level budget on the target hardware at representative resolution and camera positions. Penty’s 3.3 ms saving on Series X and these laptop pass timings each describe their own scene.

The project’s `VsmProbeMode.cpp` generates the overlay, fixes the camera, and toggles shadow casting. The download lets you recalculate the recorded samples or capture new ones with UE 5.3.2 and a D3D12 GPU. [Download the minimal project, original screenshots, and excerpts from all 32 captures (ZIP)](/labs/ue53-vsm-cast-shadow-repro.zip)

<details>
<summary>Check the original material by GDC recording time</summary>

<a id="alpha-material"></a>

**Assets and modules.** [09:32 · Early Access and demo conditions](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_95.vtt) · [12:18 · Rough sculpt first](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_123.vtt) · [12:53 · Artists’ working range](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_128.vtt) · [13:23 · UV editing bottleneck](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_133.vtt) · [26:03 · Room estimate](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_260.vtt) · [26:26 · Tiling Blueprint](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_264.vtt) · [26:40 · Conventional water and sand mesh](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_266.vtt)

<a id="alpha-shadow"></a>

**Shadows and conventional passes.** [36:48 · Initial shadow cost](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_367.vtt) · [37:03 · One large caster](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_370.vtt) · [37:22 · Shadow cost after disabling](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_373.vtt) · [37:43 · Unintended water casting](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_376.vtt) · [38:14 · Nanite looking down the corridor](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_381.vtt) · [38:41 · Base Pass and Prepass](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_386.vtt)

<a id="alpha-budget"></a>

**Budgets and measurement conditions.** [28:21 · TSR](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_283.vtt) · [32:31 · Lumen settings](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_324.vtt) · [33:29 · Flicker](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_334.vtt) · [43:12 · Mesh memory](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_431.vtt) · [44:22 · Average frame rate in development build](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_443.vtt) · [54:09 · Character close-up](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_541.vtt) · [54:30 · Hair sky-light occlusion](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_544.vtt) · [56:02 · Combined shot in production](https://cdn-a.blazestreaming.com/out/v1/13c24a06af504e9e968c9ba67fe07590/38549d9a185b445888c6fbc2e2e792e9/c17f3f9c0c4a49c690182e64e90eca38/cbf0efaa7e8742959383a02621409d7c/index_3_0_559.vtt)

These links open the original English captions for the relevant interval. For continuous video, seek to the listed time in the [official player](https://gdcvault.blazestreaming.com/?id=13c24a06af504e9e968c9ba67fe07590).

</details>
