---
title: "物体平移后突然消失，为什么要先看包围盒的坐标系？"
subtitle: "沿主相机可见性列表找出视锥和包围体各自的空间，并区分粗筛与逐像素可见。"
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses","engine","source"]
sourceAuthors: ["GAMES104 课程组","BoomingTech"]
keywords: "GAMES104 Piccolo 视锥剔除 包围盒 世界空间 摄像机 可见性"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label":"GAMES104 第 4 讲 · PDF 第 44–48 页","url":"https://slides.games-cn.org/course/GAMES104_Lecture04.pdf#page=44"},{"label":"学习仓库 · 主相机可见性筛选","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/render_scene.cpp#L186-L221"},{"label":"正式课程目录与录像入口","url":"https://games-cn.org/games104-slides/"}]
---

设计师沿 X 轴移动一根长柱子，到某个位置它突然整根消失。先把柱子的包围盒与实际网格一同画出来。如果网格已经走远，包围盒还留在模型原点，材质和光照就不是第一处该查的地方。

## 视锥在和谁比较？

讲义用包围体简化相机视锥与物体的相交判断。Piccolo 的主相机路径由投影矩阵和观察矩阵建立视锥，再取每个渲染实体的网格局部包围盒，通过实体的模型矩阵变换后测试。通过测试才向主相机的可见网格列表追加节点。粗筛采用简单形状，节省的是对大量明显不在视野中的对象做进一步处理的成本。[GAMES104 第 4 讲 · PDF 第 44–48 页](https://slides.games-cn.org/course/GAMES104_Lecture04.pdf#page=44) · [学习仓库 · 主相机可见性筛选](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/render_scene.cpp#L186-L221)

## 用一个边界物体检查保守性

让一根很长的柱子只露出末端，依次做平移、旋转和非均匀缩放。记录变换后的包围盒和可见列表中是否有它。仍有几何落在视锥内时，整个实体不应因粗筛而消失；包围盒略大，保留了一件最终没有贡献像素的物体，通常只会多花一点后续处理成本。漏判和多保留的代价并不对称。

另一个容易混淆的例子是隔墙的柱子。包围盒通过相机视锥测试，说明位置上可能可见；更近的不透明物体仍能遮住它。若要验证遮挡剔除，应另行构造遮挡物和采样指标，不宜拿这份列表直接当屏幕上的对象清单。
