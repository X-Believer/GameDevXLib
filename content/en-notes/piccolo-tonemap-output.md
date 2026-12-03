---
title: "Why doesn’t doubling a light’s intensity double the highlights on screen?"
subtitle: "Trace Piccolo's tone mapping and output encoding to separate linear scene values, the display range and the pixel reading."
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses", "engine", "source"]
sourceAuthors: ["GAMES104 课程组", "BoomingTech"]
keywords: "GAMES104 Piccolo HDR SDR Color Mapping High-Light Gamma Uncharted2"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label": "GAMES104 Lecture 7 · Pages 42–46 of PDF", "url": "https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=42"}, {"label": "Learning Repository · Exposure, Tone Mapping, and Output Encoding", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/tone_mapping.frag#L13-L37"}, {"label": "Formal Course Catalog and Video Access", "url": "https://games-cn.org/games104-slides/"}]
---

When the programmer adjusts the lighting material from level 2 to level 4, the brightness change observed by the artist is minimal. Both parties may be correct: the former is referring to the linear values in the scene, while the latter is examining the results after display mapping. Lecture 7 explains how these two concepts are related through the transition from high dynamic range to standard display. [GAMES104 Lecture 7 · Pages 42–46 of PDF](https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=42)

## Check along the order of a pixel passing

This revision reads color from the input attachment, applies exposure, passes it through a nonlinear curve and normalizes against a reference white. It then applies a power function and writes the result. The curve compresses highlights, so doubling scene input need not double the output reading. The source also calls attention to sRGB surface formats and the shader's own encoding. On an output-format change, verify that this step is not applied twice. [Learning repository: exposure, tone mapping and output encoding](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/tone_mapping.frag#L13-L37)

## Determine where the difference occurs using a series of grayscale levels

Arrange neutral gray blocks from dark to light in the same area, maintaining consistency in lighting, subsequent color grading, and camera settings. Capture the values of the attachment before and after tone mapping. If the ratio before mapping is correct, only the highlight end gradually converges after mapping. Prioritize checking the curve and white point. If the same gray blocks on both inputs have different intermediate tones on two different output devices, verify the display surface format and output encoding. In discussing "overexposure," both parties should be able to refer to the same readings at the same stage.

The course notes discuss other filmic mappings. The code traced here uses a function named Uncharted2Tonemap. Reading the design intent of one curve establishes which problem it addresses, not that the project implements every algorithm in the notes.
