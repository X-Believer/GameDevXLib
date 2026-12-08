---
title: "工具创建了 MI，为什么实例面板仍然没有可替换的纹理？"
subtitle: "分别追踪实例创建、父材质绑定和可覆盖参数的三个前提。"
kind: "课程对读"
group: "ExtendEditor · 材质实例"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "UMaterialInstanceConstant 材质实例 参数 继承 TextureSample AssetTools"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"创建实例是独立的可选步骤","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L71-L89"},{"label":"样本使用选中的纹理","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L371-L395"},{"label":"实例工厂与父材质绑定","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L410-L427"},{"label":"Vince Petrelli · 课程公开目录","url":"https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"},{"label":"Epic · 创建和使用材质实例","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-and-using-material-instances-in-unreal-engine"}]
---

当内容浏览器里同时出现 `M_Stone` 和 `MI_Stone` 时，美术打开实例打算给石头换一张粗糙度贴图，却发现面板里根本没有对应的槽位。实例虽然已经继承了父材质，但最终能在实例面板上调整哪些贴图，取决于父图把哪些输入公开成了参数。[Epic · 创建和使用材质实例](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-and-using-material-instances-in-unreal-engine)

<span id="创建对象和公开参数是两条路径" aria-hidden="true"></span>
## 资产生成路径与纹理参数公开

自动化工具在生成材质时，资产创建与参数暴露走的是两条不同的路径。工具先生成父材质，再根据布尔选项决定是否创建常量材质实例。创建实例时，工具会去掉名称开头的 `M_` 并加上 `MI_`，随后交给 `AssetTools` 和对应的工厂创建资产；只有强制转换成功后，才会设置父材质、通知编辑器并返回。由于该阶段失败时会走单独的错误提示，检查工具执行结果时应当分别记录父资产与实例资产是否创建成功。[创建实例是独立的可选步骤](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L71-L89) [实例工厂与父材质绑定](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L410-L427)

与此同时，在打包纹理分支中，代码给普通纹理样本直接赋值并连到材质属性。这种做法能让父材质图正常使用该纹理，却没有为节点定义一个可在实例中按名称覆盖的纹理参数。因此，如果需求是让美术在多个实例之间替换同类贴图，父图应当设计带稳定名称的纹理样本参数，实例端才会出现预期的覆盖项。[样本使用选中的纹理](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L371-L395) [Epic · 创建和使用材质实例](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-and-using-material-instances-in-unreal-engine)

<span id="先查父图再查实例" aria-hidden="true"></span>
## 父图与实例面板的排查顺序

遇到实例面板缺少可替换纹理的情况，排查时建议先查父图，再查实例。可以先在材质实例编辑器里核实 `Parent` 是否指向目标父资产，随后打开父图，选中预期可替换的纹理节点并核对节点类型与参数名。如果父图已经暴露了正确参数，再检查实例中对应项目是否启用了覆盖；按这个顺序排查，就能区分“建错了父子关系”“父图没有开放这个参数”以及“参数存在但仍继承默认值”这几类问题。

<span id="对读位置" aria-hidden="true"></span>
## 课程节点与源码对照位置

在对应课程与源码对照中，英文字幕定位到第 06 章第 017 节 `03:40` 处的材质实例生成，并可回看第 014 节 `10:17` 处的纹理样本接线。相关源码位置固定在 Shuyang Xing 的个人学习提交 `fcda5a9`。
