---
title: "一个模型加载失败，先查文件路径还是资源结构？"
subtitle: "看 Piccolo 怎样把资源地址变成磁盘文件、JSON 和运行时类型，辨认三个不同的故障边界。"
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses","engine","source"]
sourceAuthors: ["GAMES104 课程组","BoomingTech"]
keywords: "GAMES104 Piccolo AssetManager 资源加载 序列化 JSON 资源地址"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label":"GAMES104 第 2 讲 · PDF 第 12–13 页","url":"https://slides.games-cn.org/course/GAMES104_Lecture02.pdf#page=12"},{"label":"学习仓库 · 路径、文件、解析和反序列化","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/resource/asset_manager/asset_manager.h#L19-L46"},{"label":"学习仓库 · 对象资源的实际调用方","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L81-L98"},{"label":"正式课程目录与录像入口","url":"https://games-cn.org/games104-slides/"}]
---

在资源浏览器里能看到文件，运行时却加载不出来。“文件存在”和“引擎获得了可用的对象”之间还有几步。第 2 讲把离线导入、运行时引用和生命周期分别放在资源层讨论，读示例时可以先沿一个具体的地址前进。[GAMES104 第 2 讲 · PDF 第 12–13 页](https://slides.games-cn.org/course/GAMES104_Lecture02.pdf#page=12)

这里沿用 GAMES104 的 Piccolo C++ 教学引擎。比如我们要让测试场景里的一只箱子出现，运行时先按资源地址加载对象定义，再按定义装配绘制它所需的网格组件。调试时记下两个可以分别观察的信号，一个是运行时有没有创建这只箱子的对象，另一个是该对象有没有拿到网格组件。前者失败时从定义加载入口看，前者成功而后者失败时要沿定义里的组件列表继续查。这样，屏幕上同样的一片空白就有了不同的诊断入口。

## 一次读取要跨过三道边界

AssetManager 的 loadAsset 接受资源地址和目标类型，先用 getFullPath 得出路径并打开文件，再把文本交给 JSON 解析器。打不开与解析报错有不同日志，都会返回 false。之后才会调用 Serializer::read 填充目标。外层返回成功所代表的事实，是代码已经走完这条读取路径；要确认“这个类型需要的字段都正确”，还需要观察类型约束和调用方用到的数据。[学习仓库 · 路径、文件、解析和反序列化](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/resource/asset_manager/asset_manager.h#L19-L46)

## 怎样让排查结果有区分度？

可以为同一对象准备三份练习输入：不存在的路径、缺少闭合括号的 JSON、语法合法但缺少预期组件的定义。前两项分别瞄准文件和语法错误；第三项应继续检查目标对象以及后续装配。GObject 的定义加载失败会直接返回，成功时则继续处理组件。因此“没有生成角色”和“角色生成了却没有网格”值得分别记录。[学习仓库 · 对象资源的实际调用方](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L81-L98)

讲义还展示了 GUID 等引用方案；本例所追踪的入口实际使用字符串地址。若要在项目中支持资源重命名，先确定是导入器、重定向表还是持久标识负责修复旧引用，再给改名前后的存档各做一次加载测试。
