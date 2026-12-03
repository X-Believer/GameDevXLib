---
title: "Why does replacing a bound colour-grading LUT leave the image unchanged?"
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

After changing the color LUT (color lookup table) significantly, even the test color blocks in the image did not change. In this case, checking the file path is useful, but one should also ask another question: Does the currently executing shader actually use the sampled results to generate the final pixels?

## Think of table lookup as "inputting a color to find the corresponding output color"

Lecture 7: Describing the LUT as a color mapping, and demonstrating how slicing along the blue axis can transform a three-dimensional color table into a two-dimensional texture. Assuming the input is pure red, the test table maps it to pure blue; as long as this process is executed, the red color blocks should undergo significant changes. Using such an exaggerated mapping for acceptance testing is more effective than comparing two slightly different movie presets. [GAMES104 Lecture 7 · Pages 48–50 of the PDF](https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=48)

## What happens after reading the dimensions in the learning repository?

This revision's fragment shader declares the lookup-table sampler, reads the texture dimensions and loads the source color from its input attachment. The actual texture sampling appears only in comments. The shader writes the source color directly to the output, so switching lookup tables cannot change the result of this GLSL code. That is a specific difference between the sample and the design in the notes. If a running build behaves differently, check whether its loaded SPIR-V was compiled from this source. [Color-grading fragment shader](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/color_grading.frag#L7-L23)

Start with an identity lookup table and verify that grays and primary colors stay unchanged. Then swap red and blue and test pure red, pure blue and a mixed color whose blue component is neither zero nor full. That last input also tests interpolation between adjacent slices. The same cases can validate a future color-grading implementation. The missing shader in the sample engine was not implemented for this article.
