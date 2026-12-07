---
title: "Why Doubling Light Values Doesn’t Double Highlights on Screen"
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

During rendering debug sessions, programmers and artists often run into a familiar disconnect: a programmer doubles an emissive material's value from 2 to 4, yet the artist sees minimal change in highlight brightness on the monitor. In this situation, both parties may actually be right. The programmer is referring to linear lighting values within the scene, while the artist is evaluating the final result after display mapping. Lecture 7 explains how these two perspectives connect through the transition from high dynamic range (HDR) to standard display output. [GAMES104 Lecture 7 · Pages 42–46 of PDF](https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=42)

<span id="check-along-the-order-of-a-pixel-passing" aria-hidden="true"></span>

## Tracing a Pixel Through the Tone Mapping Pipeline

To see where the extra brightness goes, we can follow the exact order of operations a pixel undergoes inside the shader. This code revision reads color from the input attachment, multiplies it by an exposure factor, passes the value through a nonlinear curve, and normalizes it against a reference white. Afterward, the shader applies a power function before writing out the final color.

Because the nonlinear curve compresses the highlight region, doubling the scene input does not obligate the output reading to double as well. The source code also warns developers to pay close attention to the interaction between sRGB surface formats and the shader's own encoding; whenever the output surface format changes, you need to verify that this encoding step is not being applied twice. [Learning repository: exposure, tone mapping and output encoding](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/tone_mapping.frag#L13-L37)

While the course notes discuss several other filmic mappings, the specific code traced here relies on a function named `Uncharted2Tonemap`. Studying the design intent behind a single curve clarifies which highlight-compression problem it addresses, though it does not imply that the project implements every algorithm covered in the notes.

<span id="determine-where-the-difference-occurs-using-a-series-of-grayscale-levels" aria-hidden="true"></span>

## Pinpointing the Discrepancy Stage with a Grayscale Ramp

To isolate exactly where brightness differences emerge, place a row of neutral gray blocks ranging from dark to light within the same test area, keeping lighting, subsequent color grading, and camera settings strictly consistent. Capture the attachment values both before and after tone mapping to compare how the ramp behaves:

* **Convergence only at the bright end**: If the pre-mapping ratios are accurate and only the brightest gray blocks gradually converge after mapping, prioritize checking the tone mapping curve and the reference white point.
* **Midtone shifts across displays**: If identical gray blocks produce different intermediate tones across two output devices, verify the display surface format and the output encoding stage.

By anchoring the review to captured readings at specific pipeline stages, programmers and artists can point to the exact same data when discussing "overexposure," eliminating guesswork between linear math and final display output.
