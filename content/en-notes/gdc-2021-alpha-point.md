---
title: "Inspecting the Shadow Pass First: Revisiting Virtual Shadow Maps, Nanite Partitioning, and Overlay Benchmarks from GDC 2021 \"Alpha Point\""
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

## After counting geometry, check which passes draw it

In a corridor capture running at 1080p on Xbox Series X, Colin Penty of The Coalition began his optimization pass by using PIX to hunt down expensive shadow casters inside the Virtual Shadow Maps pipeline. While individual casters cost roughly 0.7 ms, his trace led directly to large water and sand overlay meshes hugging the ground. Disabling shadow casting on these ground-hugging overlays left the underlying stone bricks and sculpted details intact, while dropping the shadow pass cost from roughly 6.3 ms down to 3.0 ms—a savings of about 3.3 ms. Crucially, the denominator for that 52% reduction is the shadow pass itself, not the entire frame time.  [Full GDC recording, 36:48–37:46](https://www.gdcvault.com/play/1027529/-Alpha-Point-UE5-Demo) · [PIX investigation](#alpha-shadow)

Under current Epic documentation, Virtual Shadow Map costs are separated into writing shadow depths and shadow projection, with page invalidations and participating geometry directly driving the shadow depth pass.  [Epic on VSM performance](https://dev.epicgames.com/documentation/unreal-engine/virtual-shadow-maps-in-unreal-engine)

To verify every detail from the presentation, we reviewed the full ~59-minute English transcript on the official player, covering Kate Rayner's introduction alongside the environment and character deep dives. Between 09:32 and 09:54 on the GDC Vault timeline, the talk specifies that the demo ran on UE5 Early Access on Xbox Series X, targeting 30 FPS for cinematic shots with an internal input resolution around 1080p to 1440p upscaled to 4K via TSR; starting at 44:06, the discussion shifts toward interactive gameplay testing targeting 60 FPS. An official version of the presentation is also hosted on Epic's official channel. [GDC captioned player](https://gdcvault.blazestreaming.com/?id=13c24a06af504e9e968c9ba67fe07590) · [Epic recording](https://www.youtube.com/watch?v=X2FBFFBDJf0)



## The artist’s first budget is time spent revising

Unlike traditional texture-driven workflows where brick grout density can be adjusted simply by changing UV tiling scale, high-poly sculpted stone bricks lock their silhouettes into the geometry, requiring artists to place a character into the scene right after the rough sculpt pass to verify scale. Within the team's production pipeline at the time, 300,000 to 500,000 triangles per individual asset represented the sweet spot for smooth iteration; pushing toward the million-triangle mark slowed down UV unwrapping and re-import turnaround times, acting as a practical workflow bottleneck rather than a hard engine ceiling.  [Rough sculpts, character reference, and DCC tests](#alpha-material)

A unique high-poly ground surface measuring 20 meters square is estimated at roughly 20 million triangles. To manage this, the team shifted to tiling reusable sculpted stone surfaces via Blueprints, while generating separate standard, non-Nanite meshes to layer water or sand over them. These overlay meshes support vertex color painting, using World Position Offset to adjust mesh positioning and Pixel Depth Offset to blend depth perception where the surfaces meet. Through this setup, the same underlying stone surface can be presented in three distinct example states: dry, pooled with water, or covered by sand.  [Floor Blueprint and overlay example](#alpha-material)



## Report image quality, memory, and frame rate separately

On the timing side, in that same Xbox Series X 1080p corridor view, the Nanite pass took 2.095 ms, shifting to roughly 2.0 ms when the camera moved close to a wall, though those two readings only compare that specific pass across two different camera angles; meanwhile, standard Base Pass plus Prepass combined for roughly 1.185 ms, with foliage, water/sand overlays, and characters continuing to render through the conventional pipeline. Evaluating these numbers requires decoupling visual fidelity, memory footprint, and frame time: TSR upscaling to 4K cost roughly 2.7 ms from a 1440p input and about 2.23 ms from 1080p, motion readability for grass blades and sand grains had to be validated separately, and every figure cited in the talk applies strictly to that 2021 engine build. [Corridor, wall, and conventional passes](#alpha-shadow) · [Caption references for the reported budgets](#alpha-budget)

| Recording | What Penty compared | What the result supports |
| --- | --- | --- |
| 28:21–29:08 | TSR on Series X took about 2.7 ms reconstructing 1440p to 4K and 2.23 ms from 1080p to 4K. Look at grass, sand, and stone in the comparison. | Lower input resolution saves time. Inspect detail in motion to decide whether the result is acceptable. |
| 32:31–33:41 | Lumen quality 1.0 took about 5.6 ms, quality 0.25 about 4.4 ms, and a custom setup about 3.688 ms. Lower GI quality also introduced local flicker and ghosting. | Keep footage from a moving camera alongside timing data to see where the compromise appears. |
| 43:12–43:48 | The static-mesh memory category for 44 unique objects was about 61 MB. Penty separately reported a 512 MB Nanite streaming pool and more than 1 GB in the Nanite total. The environment covered a corridor and a room. | The 61 MB figure describes one category. A complete level may also keep adjoining rooms resident during transitions and show more characters. Establish what each statistic includes before adding figures. |
| 44:06–44:49 | Walking around a development build targeting 60 FPS averaged about 46 FPS, with GPU time around 21 ms. Lumen and virtual shadows led the costs, followed by TSR and Nanite. | At 60 FPS, the frame has about 16.67 ms. Find which passes actually exceed the budget and decide how many milliseconds to recover. The earlier 30 FPS cinematic measured a different workload. |
| 54:09–54:42 and 56:02–56:25 | In a separate character close-up near 1080p, Groom hair took about 8.7 ms. Disabling sky-light ambient occlusion on the strands saved about 2.5 ms in one trial. A later work-in-progress shot returned the character to the environment. | One console can run different workloads. Adding 8.7 ms from a stand-alone close-up to the corridor’s 21 ms cannot predict a combined frame rate. |



## An Unreal Editor A/B test for one puddle’s shadow

Before diving into the comparisons, here is a five-second moving-camera A/B test proposal ready for implementation in the Unreal Engine editor. Within a project configured with Virtual Shadow Maps (VSM), construct a short corridor using six repeated stone tiles, accompanied by a single pillar and a movable light set at a fixed position. Over the tiles, add a standard shallow-water overlay mesh with Nanite disabled, utilizing a low-roughness, opaque test material so that Group A (with shadow casting enabled) can write shadow depth. Position this overlay slightly above the stone tiles to avoid depth fighting while leaving the side borders exposed.

Lock internal and output resolutions, scalability settings, and lighting conditions, then fly the camera along an identical five-second path skimming close to the water surface; run one full warm-up pass first, record three passes for Group A with Cast Shadow enabled on the water mesh, and record three passes for Group B with only the water mesh's Cast Shadow toggle disabled.

Compare total frame GPU time, Shadow Depths, Shadow Projection, and cached page reuse versus invalidation rates, while visually inspecting pillar shadows, depth edges along the water perimeter, and potential light leaks. All metrics must be aligned strictly by spatial camera position; if the timing delta falls within the run-to-run variance of the three captures, it should be reported as no distinguishable gain. A slowly rotating light can be tested as a separate control group without mixing it into the static-light dataset, and if disabling shadows removes essential silhouette grounding along the water edge, shadow casting should either remain enabled or be retested over a smaller footprint. [Epic on caching, visualization, and GPU profiling](https://dev.epicgames.com/documentation/unreal-engine/virtual-shadow-maps-in-unreal-engine)



## Windows measurement: does the pillar shadow survive?

Distinct from the moving-camera proposal above, the following findings come from a separate set of static-camera benchmarks already conducted on our end. The test ran on Windows in UE 5.3.2 using a GeForce RTX 4060 Laptop GPU, targeting D3D12 SM6 at a 640×360 resolution. The scene featured a 20×8-meter undulating blue opaque non-Nanite mesh comprising 65,536 triangles, surrounded by six pillars with shadow casting permanently enabled. When disabling CastShadow on the overlay mesh, the faint dark edge cast onto the floor beneath dissipated, while the pillar shadows continued to fall onto the blue surface—confirming that turning off outward shadow casting does not prevent the mesh from receiving shadows.

<a href="../../labs/ue53-vsm-cast-shadow.webp"><img src="../../labs/ue53-vsm-cast-shadow.webp" width="1280" height="360" loading="lazy" decoding="async" alt="Two captures of the same floor and pillars. The blue overlay casts a thin edge shadow on the left. That edge fades on the right while pillar shadows remain in both.">Open the full-size comparison from the fixed camera</a>

The capture process spanned two independent process launches, each warmed up for 90 frames. Both a static light and a light rotating at 0.12° per frame were tested by toggling the overlay state in the same alternating sequence, holding each state for 36 frames and requesting a ProfileGPU capture on step 24. Across 8 captures per cell—totaling 32 captures—the RenderVirtualShadowMaps(Non-Nanite) pass consistently dropped from 8 draw calls down to 7 per capture, with pillar shadows remaining intact.

| Directional light | Overlay casting on | Overlay casting off | Draws in this pass |
| --- | --- | --- | --- |
| Fixed angle | 1.40 ms (0.20–5.04) | 0.42 ms (0.10–0.51) | 8 down to 7 every time |
| Rotating 0.12° per frame | 1.70 ms (1.07–2.24) | 0.59 ms (0.41–0.95) | 8 down to 7 every time |

During the static-light runs, full-frame GPU times ranged from 2.06 to 15.10 ms alongside observed whole-card clock speeds fluctuating between 225 and 1890 MHz. Because these fluctuations were simply observed concurrently, they cannot be used to assert that dynamic clock scaling caused all the frame-time variance, nor can they guarantee a 1 ms savings in a shipping target level or serve as a direct, same-environment comparison against the 3.3 ms figure on Xbox Series X. In the project, VsmProbeMode.cpp automates overlay generation, camera locking, and state toggling; the accompanying download package allows you to recalculate the per-frame logs or re-run the capture sequence on UE 5.3.2 with D3D12-capable hardware. [Download the minimal project, original screenshots, and excerpts from all 32 captures (ZIP)](/labs/ue53-vsm-cast-shadow-repro.zip)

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
