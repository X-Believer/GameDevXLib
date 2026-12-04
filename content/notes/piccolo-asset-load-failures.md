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

让一只箱子出现在 Piccolo 的测试场景里，先得从资源地址加载对象定义，再按定义装配网格组件。有路径记录却看不到箱子时，可以先在对象列表里找它。箱子没创建，就追定义加载。箱子已经在列表里而网格为空，再看定义里的组件是否装上。 [GAMES104 第 2 讲 · PDF 第 12–13 页](https://slides.games-cn.org/course/GAMES104_Lecture02.pdf#page=12)

## 一次读取要跨过三道边界

AssetManager 的 loadAsset 接受资源地址和目标类型，先用 getFullPath 得出路径并打开文件，再把文本交给 JSON 解析器。打不开与解析报错有不同日志，都会返回 false。之后才会调用 Serializer::read 填充目标。外层返回成功所代表的事实，是代码已经走完这条读取路径；要确认“这个类型需要的字段都正确”，还需要观察类型约束和调用方用到的数据。[学习仓库 · 路径、文件、解析和反序列化](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/resource/asset_manager/asset_manager.h#L19-L46)

## 怎样让排查结果有区分度？

可以为同一对象准备三份练习输入：不存在的路径、缺少闭合括号的 JSON、语法合法但缺少预期组件的定义。前两项分别瞄准文件和语法错误；第三项应继续检查目标对象以及后续装配。GObject 的定义加载失败会直接返回，成功时则继续处理组件。因此“没有生成角色”和“角色生成了却没有网格”值得分别记录。[学习仓库 · 对象资源的实际调用方](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L81-L98)

讲义还展示了 GUID 等引用方案；本例所追踪的入口实际使用字符串地址。若要在项目中支持资源重命名，先确定是导入器、重定向表还是持久标识负责修复旧引用，再给改名前后的存档各做一次加载测试。
