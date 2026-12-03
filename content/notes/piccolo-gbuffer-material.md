---
title: "屏幕上的金属变成塑料，怎样用 G-buffer 缩小排查范围？"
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

两个同形球体在同一盏灯下看起来一样粗糙。此时继续移动灯光当然能产生新截图，却不一定能解释为什么两种材质没有差别。可以先查看光照计算之前的中间数据。

## 一次几何处理留下哪些证据？

第 7 讲把延迟渲染拆成表面信息写入和随后用光照读取两个阶段，也提醒读者中间附件需要带宽和存储。Piccolo 的网格片元着色器计算世界法线，读基础色，并从材质纹理的不同通道取金属度与粗糙度、乘上各自因子，再编码进三份 G-buffer 输出。观察时要按编码方式解读，不能把某个彩色附件截图直接当最终底色。[GAMES104 第 7 讲 · PDF 第 64–66 页](https://slides.games-cn.org/course/GAMES104_Lecture07.pdf#page=64) · [学习仓库 · 材质纹理与写入附件](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/shader/glsl/mesh_gbuffer.frag#L33-L68)

## 用两块已知材质夹住故障

准备两个只在粗糙度上不同的球，将测试值固定为接近两端的数值，法线、相机、灯和几何都保持相同。先检查编码前或正确解码后的粗糙度，确认两者的差异已经到达 G-buffer。若这里相同，继续核对纹理通道和材质因子；若此处差异正确却看不出高光变化，再查光照 pass 的读取与计算。这个顺序让一次抓帧就能支持下一步判断。

额外的中间数据还能帮助后续效果，但成本随分辨率与附件格式变化。做性能比较时记录真实 attachment 格式和写入次数，再决定是否值得压缩某项字段。讲义的缓冲大小算例可用来理解量级，示例工程的实际字节数要独立计算。
