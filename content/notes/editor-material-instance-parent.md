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

内容浏览器里同时有 `M_Stone` 和 `MI_Stone`。美术打开实例，想给石头换一张粗糙度贴图，却找不到那一项。实例已经继承了父材质，能在实例上调整哪些贴图，还要看父图把哪几个输入公开成参数。 [Epic · 创建和使用材质实例](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-and-using-material-instances-in-unreal-engine)

## 创建对象和公开参数是两条路径

工具先生成父材质，按布尔选项决定是否创建常量材质实例。实例命名移除开头的 M_，加上 MI_，再交由 AssetTools 和对应工厂创建。强制转换成功后才设置父材质、通知编辑器并返回。若该阶段失败，源码走单独的错误提示，因此检查工具结果时应分别记录父资产与实例资产是否创建成功。[创建实例是独立的可选步骤](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L71-L89) [实例工厂与父材质绑定](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L410-L427)

在打包纹理分支，代码给普通纹理样本直接赋值，然后连到材质属性。这个赋值让图能使用该纹理，但没有为这个节点定义一个可在实例里按名字覆盖的纹理参数。如果需求是美术在多个实例间换同类贴图，父图应设计带稳定名称的纹理样本参数，实例端才能出现预期的覆盖项。[样本使用选中的纹理](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L371-L395) [Epic · 创建和使用材质实例](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-and-using-material-instances-in-unreal-engine)

## 先查父图，再查实例

在材质实例编辑器中核实 Parent 指向目标资产。随后打开父图，选中预期可换的纹理节点并核对节点类型和参数名。若父图已经暴露正确参数，再检查实例对应项目是否启用覆盖。这个顺序能区分“建错了父子关系”“父图没有开放这个参数”和“参数存在但仍继承默认值”。

## 对读位置

英文字幕定位到第 06 章第 017 节 03:40 的材质实例生成，并回看第 014 节 10:17 的纹理样本接线。源码链接固定在 Shuyang Xing 的个人学习提交 fcda5a9。
