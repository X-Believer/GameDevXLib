---
title: "Color LUT Bound, Yet Swapping the Entire Texture Leaves the Frame Unchanged—Why?"
subtitle: "Use a lookup table that swaps red and blue to check whether the color-grading asset actually changes the output pixels."
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses", "engine", "source"]
sourceAuthors: ["GAMES104 课程组", "BoomingTech"]
keywords: "GAMES104 Piccolo LUT Color Grading: Color grading using shaders for direct sampling."
status: "公开讲义选页与源码对读"
related: []
sources: [{"label": "GAMES104 Lecture 7 · Pages 48–50 of the PDF", "url": "https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=48"}, {"label": "Learning Repository · Color Correction Shader", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/color_grading.frag#L7-L23"}, {"label": "Formal Course Catalog and Video Access", "url": "https://games-cn.org/games104-slides/"}]
---

During post-processing debugging, replacing a color LUT (color lookup table) with a drastically different texture can sometimes leave even high-contrast test color blocks completely untouched. Verifying asset paths and descriptor bindings is a sensible first step, but it helps to trace one stage deeper: does the fragment shader actually executing on the GPU sample the lookup table and write that sampled result into the final output pixel?

<span id="think-of-table-lookup-as-inputting-a-color-to-find-the-corresponding-output-color" aria-hidden="true"></span>

## Treating Table Lookup as an Input-to-Output Color Mapping

Lecture 7 frames a LUT as a direct color mapping and demonstrates how slicing along the blue axis unfolds a three-dimensional color table into a standard two-dimensional texture. [GAMES104 Lecture 7 · Pages 48–50 of the PDF](https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=48) Under that model, if an input pixel is pure red and a diagnostic lookup table maps pure red to pure blue, the red test blocks on screen should shift dramatically the moment the lookup path runs. Using an exaggerated color-swap table like this for initial acceptance testing gives a far clearer signal than comparing two subtle film-grading presets.

<span id="what-happens-after-reading-the-dimensions-in-the-learning-repository" aria-hidden="true"></span>

## Inspecting the Fragment Shader and Structuring Verification

Checking the fragment shader in this revision of the learning repository reveals why swapping textures has no effect: while the shader declares the lookup-table sampler, queries its texture dimensions, and loads the source color from the input attachment, the actual texture sampling logic exists only inside comments, and the shader writes the unmodified source color straight to the output. [Color-grading fragment shader](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/color_grading.frag#L7-L23) For this GLSL source as written, changing the bound lookup table cannot alter the rendered pixels—a concrete gap between the sample codebase and the lecture design. If a locally running build behaves differently from what this source dictates, the next check is to verify whether the loaded SPIR-V binary was actually compiled from the current GLSL file.

Once the missing color-grading logic is filled in (this archive does not implement the missing shader code for the sample engine), the same two-step test routine can validate the pipeline:

* **Identity baseline pass:** Bind an identity lookup table first and confirm that grayscale ramps and primary colors pass through unchanged, ruling out unintended channel swizzles or gamma mismatches.
* **Red-blue swap and slice interpolation pass:** Switch to a table that swaps red and blue, then inspect pure red, pure blue, and a mixed color whose blue component is neither zero nor full. The primary patches confirm that sampled LUT values actually drive the output, while the intermediate blue value checks interpolation across adjacent blue slices.
