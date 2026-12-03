---
title: "调色 LUT 已绑定，换了整张图为什么画面丝毫没变？"
subtitle: "用一张能交换红蓝通道的测试图，判断调色资源是否真正参与像素输出。"
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses","engine","source"]
sourceAuthors: ["GAMES104 课程组","BoomingTech"]
keywords: "GAMES104 Piccolo LUT Color Grading 调色 着色器 直通 采样"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label":"GAMES104 第 7 讲 · PDF 第 48–50 页","url":"https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=48"},{"label":"学习仓库 · 调色片元着色器","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/color_grading.frag#L7-L23"},{"label":"正式课程目录与录像入口","url":"https://games-cn.org/games104-slides/"}]
---

换一张差别很大的调色 LUT（颜色查找表）以后，画面连测试色块都没变。这时查看文件路径当然有用，但还应多问一步：当前执行的着色器，到底有没有用采样结果写最终像素？

## 把查表想成“输入颜色找输出颜色”

第 7 讲把 LUT 描述为颜色映射，并展示了怎样沿蓝色轴切片，将三维颜色表铺到二维纹理上。假设输入是纯红，测试表将它映射成纯蓝；只要这条链路被执行，红色色块就应该出现很明显的变化。用这种夸张映射来验收，比比较两份差异很细微的电影预设有效。[GAMES104 第 7 讲 · PDF 第 48–50 页](https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=48)

## 在学习仓库里，读取尺寸之后发生了什么？

该版本的片元着色器声明了查找表采样器，读取纹理尺寸，也从输入附件读到源颜色。不过真正的纹理采样只出现在注释中，最终直接将源颜色赋给输出。因此，就这份 GLSL 源码而言，更换查找表无法改变输出。这是示例代码和讲义设计之间一个可以精确指出的差距。若实际运行表现与此不同，还应核对加载的 SPIR-V 是否由当前源码构建。[学习仓库 · 调色片元着色器](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/color_grading.frag#L7-L23)

验证时先使用恒等表，确认灰阶与基本色保持不变；再使用交换红蓝的表，分别观察纯红、纯蓝和带有部分蓝分量的混合色。最后一类输入还能帮助检查相邻切片之间的插值。这个测试方法适用于以后补全调色实现，本文没有替示例引擎填写缺失的着色器。
