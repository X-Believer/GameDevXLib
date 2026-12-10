---
title: "Tracing Roughness Data Flow in Deferred Rendering from Two Identical-Looking Spheres"
subtitle: "Read the normal, base color and roughness written by a material to establish what a visible surface passes to lighting."
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses", "engine", "source"]
sourceAuthors: ["GAMES104 课程组", "BoomingTech"]
keywords: "GAMES104 Piccolo Deferred Shading G-buffer: Roughness, Metalness, Delayed Rendering"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label": "GAMES104 Lecture 7 · Pages 64–66 of the PDF", "url": "https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=64"}, {"label": "Learning Repository · Material Textures and Attachment Writing", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/mesh_gbuffer.frag#L33-L68"}, {"label": "Formal Course Catalog and Video Access", "url": "https://games-cn.org/games104-slides/"}]
---

When debugging a deferred rendering pipeline, seeing two geometrically identical spheres appear equally rough under the same light source can be misleading, and simply moving the light around rarely explains why the intended material contrast is missing. A more reliable approach is to pause visual guesswork on the final shaded image and inspect the intermediate surface data generated prior to the lighting pass. Drawing on slides 64 to 66 of GAMES104 Lecture 7 alongside mesh_gbuffer.frag at fixed commit f5053707 in the X-Believer/Learning_Piccolo repository, we can trace how surface attributes are encoded, verified, and weighed against memory bandwidth costs. [GAMES104 Lecture 7 · Pages 64–66 of the PDF](https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=64) · [Learning Repository · Material Textures and Attachment Writing](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/mesh_gbuffer.frag#L33-L68)

<span id="what-evidence-is-left-after-a-geometric-processing" aria-hidden="true"></span>

<span id="use-two-pieces-of-known-material-to-hold-the-fault" aria-hidden="true"></span>

## Isolating Variables Along the G-Buffer Encoding and Decoding Chain

To narrow down the root cause effectively, a diagnostic test should isolate a single variable: assign roughness values near opposite ends of the valid range to the two spheres while keeping normals, camera framing, lighting, and geometry strictly identical, rather than setting one sphere to metal and the other to plastic.

Inside mesh_gbuffer.frag, the shader computes world-space normals, samples base color, reads metallic and roughness from separate channels of the material texture, multiplies each by its corresponding factor, and encodes these properties into three G-buffer outputs.

When inspecting these render targets, the values must be interpreted according to their actual encoding layout rather than treating raw color attachment screenshots as final material appearances.

If the roughness values before encoding—or after proper decoding—are already identical between the two spheres, you can trace backward through the texture channel swizzling, factor multiplications, and packing steps to pinpoint where the variation was lost. Conversely, if the G-buffer accurately preserves the roughness difference while specular highlights still look the same, the investigation should shift to how the subsequent lighting pass fetches and evaluates those values. Note that this workflow is designed to systematically narrow the search space rather than claim that a single frame capture rules out every upstream issue, and no live runtime benchmark data was collected for this walkthrough.

## Weighing Bandwidth Costs and Scope Boundaries

Beyond basic shading, storing extra intermediate data in the G-buffer can support downstream screen-space effects, though the resulting memory footprint and bandwidth cost fluctuate with screen resolution and attachment formats. Meaningful performance comparisons should record the actual attachment formats and write counts used in practice before deciding whether to pack or compress fields further. The buffer sizes cited in the lecture slides serve as order-of-magnitude illustrations; byte counts for a specific sample engine must be calculated independently rather than copying lecture numbers or inventing unverified performance metrics. Finally, keep the scope of this analysis in mind: it is grounded strictly in those specific lecture pages and a single pinned shader file, and should not be read as a full-course summary or a comprehensive performance benchmark of the entire renderer.
