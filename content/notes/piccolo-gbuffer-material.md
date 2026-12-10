---
title: "从两个外观相同的球体切入，追踪延迟渲染中的粗糙度数据流"
subtitle: "读取材质写出的法线、基础色与粗糙度，先确认可见表面交给光照阶段的输入。"
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses","engine","source"]
sourceAuthors: ["GAMES104 课程组","BoomingTech"]
keywords: "GAMES104 Piccolo Deferred Shading G-buffer 粗糙度 金属度 延迟渲染"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label":"GAMES104 第 7 讲 · PDF 第 64–66 页","url":"https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=64"},{"label":"学习仓库 · 材质纹理与写入附件","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/mesh_gbuffer.frag#L33-L68"},{"label":"正式课程目录与录像入口","url":"https://games-cn.org/games104-slides/"}]
---

在调试延迟渲染管线时，如果两个几何形状完全相同的球体在同一盏灯光下呈现出几乎一致的粗糙表面，盲目调整光源位置往往很难解释为什么材质差异没有体现出来。更稳妥的做法是先停下对最终画面的猜测，转而检查光照计算之前生成的中间数据。我们结合 GAMES104 第 7 讲 PDF 第 64 至 66 页的理论内容，对照 X-Believer/Learning_Piccolo 仓库固定提交 f5053707 中的 mesh_gbuffer.frag 源码，梳理一遍从表面属性写入到后期带宽考量的完整分析脉络。 [GAMES104 第 7 讲 · PDF 第 64–66 页](https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=64) · [学习仓库 · 材质纹理与写入附件](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/mesh_gbuffer.frag#L33-L68)

<span id="一次几何处理留下哪些证据" aria-hidden="true"></span>

<span id="用两块已知材质夹住故障" aria-hidden="true"></span>

## 隔离变量：沿着 G-buffer 写入与解码链路定位差异

为了精准缩小排查范围，在构造诊断场景时应控制单一变量：只让两个球体的粗糙度取接近有效范围两端的值，同时保持法线、相机视角、灯光设置与模型几何完全一致，避免采用“一个设为金属、另一个设为塑料”这种混入多重材质变化的对比方式。

在 mesh_gbuffer.frag 的执行过程中，着色器会计算世界空间法线、读取基础色，并从材质纹理的不同通道分别提取金属度与粗糙度，再乘以各自对应的材质因子，最终将这些表面信息编码写入三个 G-buffer 输出附件中。

观察这些缓冲数据时，必须严格按照着色器的实际编码规则来解码解释，不能直接把彩色附件的截图当作最终材质外观来判读。如果编码前或正确解码后的粗糙度数值在两球之间已经没有区别，就需要沿着纹理采样通道、材质因子乘法以及后续写入编码整条链路逐级核查，找出差异究竟在哪一步丢失；反之，如果 G-buffer 中已经准确保留了粗糙度差异，最终高光表现却依然相同，排查重点就应当转向后续的光照 pass，检查它是如何读取并参与高光计算的。需要说明的是，这一流程旨在帮助开发者逐步缩小问题边界，并不能仅靠单次抓帧就排除所有上游环节的潜在异常，本文分析也未包含实际运行采集的测试数据。

## 权衡带宽存储与本文的适用边界

除了支撑基础的光照计算，G-buffer 中写入的额外中间数据还可以服务于后续的屏幕空间渲染效果，但与之伴随的显存占用和带宽开销会随着屏幕分辨率以及附件格式的选择而产生显著变化。在进行严谨的性能对比时，应当如实记录工程中实际使用的 attachment 格式与像素写入次数，以此作为判断是否需要进一步压缩或打包字段的依据。课堂讲义中给出的缓冲大小主要作为量级参考示例，具体到样例工程的实际字节开销，必须根据工程自身的配置独立核算，不能直接套用讲义里的数值，也切忌凭空引入未经核实的额外性能指标。同时需要明确本文的讨论边界：以上所有推导仅基于讲义第 64 至 66 页与指定提交的局部着色器源码，并非对整门课程体系或完整渲染器真实性能表现的全面实测报告。
