---
title: "灯光数值翻倍，屏幕上的高光为什么没有翻倍？"
subtitle: "从 Piccolo 的色调映射与输出编码入手，区分线性场景值、显示范围和像素读数。"
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses","engine","source"]
sourceAuthors: ["GAMES104 课程组","BoomingTech"]
keywords: "GAMES104 Piccolo HDR SDR 色调映射 高光 Gamma Uncharted2"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label":"GAMES104 第 7 讲 · PDF 第 42–46 页","url":"https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=42"},{"label":"学习仓库 · 曝光、色调映射与输出编码","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/tone_mapping.frag#L13-L37"},{"label":"正式课程目录与录像入口","url":"https://games-cn.org/games104-slides/"}]
---

在日常图形渲染调试中，程序和美术常遇到这样的分歧：程序员将场景中发光材质的数值从 2 调高到 4，美术在监视器上观察到的高光亮度变化却微乎其微。遇到这种情况，双方可能都没有看错——程序员关注的是场景中的线性光照数值，而美术看到的是经过显示映射处理后的最终像素结果。第 7 讲通过高动态范围（HDR）到标准显示设备的转换原理，阐明了这两种观察视角之间的联系。[GAMES104 第 7 讲 · PDF 第 42–46 页](https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=42)

<span id="沿一个像素经过的顺序检查" aria-hidden="true"></span>

## 追踪单像素在色调映射管线中的流转

要弄清数值变化去哪了，可以顺着单个像素经过着色器的处理顺序逐步排查。该版代码提交首先从输入附件读取原始颜色，乘以曝光比例，随后送入一条非线性曲线进行处理，并以参考白点作为基准完成归一化。在此之后，着色器还会对颜色应用一次幂变换，最终输出像素值。

由于高光区域的数值在经过非线性曲线时会被压缩，因此即便场景输入端严格保持了两倍的数值比值，最终输出的像素读数也未必维持两倍关系。此外，源码中特别提醒开发者留意 sRGB 表面格式与着色器自身编码之间的配合；在切换输出表面格式时，必须检查幂变换编码这一步是否被重复执行。[学习仓库 · 曝光、色调映射与输出编码](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/tone_mapping.frag#L13-L37)

讲义中虽然也探讨了其他电影化映射方案，但这里追踪的代码具体使用的是名为 `Uncharted2Tonemap` 的函数。理解某一条色调映射曲线的设计意图，可以帮我们明确它旨在解决哪类高亮压缩问题，但这并不意味着当前项目实装了讲义中提到的每一种算法。

<span id="用一排灰阶确定差异出现在哪一段" aria-hidden="true"></span>

## 借助灰阶序列定位亮度的差异阶段

当团队需要排查亮度异常时，可以在同一片测试区域内布置一排从暗到亮排列的中性灰色块，同时确保灯光条件、后续调色参数以及相机设置完全一致。接着，分别抓取色块在色调映射前与色调映射后的附件数值进行比对：

* **仅高亮端聚拢**：如果映射前的线性数值比值完全正确，而映射后只有高亮端的几个色块逐渐聚拢在一起，应优先检查色调映射曲线的参数与参考白点设置。
* **中间调出现偏移**：如果输入完全相同的灰块，在两个不同的输出设备上连中间调都表现出差异，则需要重点核对显示表面格式以及输出编码环节是否匹配。

通过这种分段抓帧与比对的方式，程序和美术在讨论画面是否“过曝”时，就能明确指向同一渲染阶段的数值读数，从而消除沟通偏差。
