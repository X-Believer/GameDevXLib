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

在后处理调试中，即便把整张调色 LUT（颜色查找表）替换成色彩倾向截然不同的新贴图，屏幕上的测试色块有时依然没有任何反应。排查这类问题时，核对资源路径与描述符绑定固然必要，但还应当顺着管线往下追问：当前实际执行的片元着色器，究竟有没有真正读取查找表并用采样结果写出最终像素？

<span id="把查表想成输入颜色找输出颜色" aria-hidden="true"></span>

## 将颜色查找表视为输入与输出的映射关系

第 7 讲把 LUT 描述为一种颜色映射机制，并展示了如何沿蓝色轴进行切片，从而将三维颜色表平铺展开为二维纹理。 [GAMES104 第 7 讲 · PDF 第 48–50 页](https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=48)按照这一思路，假如输入像素为纯红，而测试用的查找表将其映射为纯蓝，那么只要查表链路确实得到执行，画面中的红色测试块就应当发生肉眼立即可辨的剧烈偏色。在初期验证管线是否连通时，使用这种色彩反转的夸张映射表来做验收，远比对比两份色调差异微弱的电影风格预设更加可靠。

<span id="在学习仓库里读取尺寸之后发生了什么" aria-hidden="true"></span>

## 源码核查与分步验证方案

进一步检查该版本学习仓库中的片元着色器源码可以发现，代码虽然声明了查找表采样器、读取了纹理尺寸，也从输入附件中取得了源颜色，但真正执行纹理采样的语句只停留在注释里，最终输出直接被赋值为未经处理的源颜色。 [学习仓库 · 调色片元着色器](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/color_grading.frag#L7-L23)因此，仅就这份 GLSL 源码而言，无论外部如何替换查找表纹理，输出结果都不会产生变化，这也构成了当前示例代码与讲义设计之间一个明确可定位的落差。如果本地编译运行后的实际画面与上述源码逻辑不一致，则还需要进一步核对程序加载的 SPIR-V 字节码是否确实由当前版本的 GLSL 源码重新构建而成。

在后续补全具体的调色实现时，可以沿用一套两阶段的测试方法来验证功能是否生效（本文并未替该示例引擎编写缺失的着色器代码）：

* **基线连通性检查：** 先绑定一张恒等查找表，确认画面中的灰阶过渡与红、绿、蓝基本色块在经过处理后保持原样，排除通道错位或伽马转换带来的额外干扰。
* **夸张映射与切片插值检查：** 随后换用红蓝通道互换的测试表，依次观察纯红、纯蓝以及带有部分蓝色分量的混合色块；前两者用于确认查找表采样结果已经真正写入输出，而带有中间蓝值的混合色则能顺带检验相邻蓝色切片之间的插值计算是否正确。
