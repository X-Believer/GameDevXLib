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

当程序员把发光材质从 2 调到 4，美术看到的亮度变化却很小，两人可能都没有看错：前者在说场景里的线性值，后者在看经过显示映射的结果。第 7 讲用高动态范围到标准显示的转换解释了二者如何联系。[GAMES104 第 7 讲 · PDF 第 42–46 页](https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=42)

## 沿一个像素经过的顺序检查

此提交从输入附件读取颜色，先乘以曝光比例，再经过一条非线性曲线，以参考白点作归一化。之后代码还应用一次幂变换，再输出颜色。高光区受到曲线压缩，因此即使输入保持两倍的比值，输出读数也没有义务保持两倍。源码还提醒开发者注意 sRGB 表面格式和着色器自身的编码；切换输出格式时需要检查这一步是否重复。[学习仓库 · 曝光、色调映射与输出编码](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/tone_mapping.frag#L13-L37)

## 用一排灰阶确定差异出现在哪一段

在同一片区域布置从暗到亮的中性灰色块，保持灯光、后续调色和相机设置一致。抓取色调映射前与映射后的附件值。如果映射前的比值正确，映射后只有高亮端渐渐聚拢，优先检查曲线与白点。若所有输入相同的灰块在两个输出设备上中间调都不同，则要核对显示表面格式和输出编码。这样讨论“过曝”时，双方能够指向同一阶段的读数。

讲义也讨论其他电影化映射。这里的代码使用名为 Uncharted2Tonemap 的函数；读一种曲线的设计意图，并不等于项目采用了讲义里每一种算法。
