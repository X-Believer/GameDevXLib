---
title: "Metal looks like plastic. What can the G-buffer tell you?"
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

Two identical spheres appear to have the same roughness under the same light source. Continuing to move the light source will certainly produce new renderings, but it may not explain why there is no difference between the two materials. It is possible to examine the intermediate data before the lighting calculations.

## What evidence is left after a geometric processing?

Lecture 7: Split deferred rendering into two stages—surface information writing and subsequent lighting reading. This also reminds readers that intermediate attachments require bandwidth and storage. Piccolo's mesh shaders calculate world normals, read base colors, and extract metalness and roughness from different channels of material textures, multiplying them with respective factors, and then encoding them into three G-buffers for output. When observing, it is important to interpret the encoding method correctly; do not directly use a screenshot of a colored attachment as the final background color. [GAMES104 Lecture 7 · Pages 64–66 of the PDF](https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=64) · [Learning Repository · Material Textures and Attachment Writing](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/mesh_gbuffer.frag#L33-L68)

## Use two pieces of known material to hold the fault

Use two spheres that differ only in roughness, with test values near opposite ends of the range. Hold normals, camera, light and geometry constant. Inspect roughness before encoding or after correct decoding to confirm that the difference reached the G-buffer. If the samples agree there, check texture channels and material factors. If they differ correctly but the highlights look the same, inspect how the lighting pass reads and uses the values. One frame capture then tells you where to look next.

Additional intermediate data can support later effects, but its cost depends on resolution and attachment format. Record the actual formats and write counts before deciding whether a field is worth compressing. The buffer example in the notes illustrates the order of magnitude. Calculate the sample project's byte count separately.
