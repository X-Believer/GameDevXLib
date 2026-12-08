---
title: "接好了 ORM 纹理，金属却为何像磨砂塑料？"
subtitle: "验证一个纹理样本的三个独立通道、数据采样方式和文件命名约定。"
kind: "课程对读"
group: "ExtendEditor · 材质工具"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "ORM 遮罩 压缩 sRGB Roughness Metallic Ambient Occlusion"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"打包和普通纹理模式分流","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L52-L69"},{"label":"掩码设置与三通道连接","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L371-L405"},{"label":"Vince Petrelli · 课程公开目录","url":"https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"},{"label":"Epic · 纹理遮罩的打包和采样","url":"https://dev.epicgames.com/documentation/unreal-engine/using-texture-masks-in-unreal-engine"}]
---

当你在视口里看到一块金属材质球看起来像磨砂塑料时，急着调整场景灯光往往解决不了根本问题。ORM 纹理通常把环境遮蔽（AO）、粗糙度（Roughness）和金属度（Metallic）打包进一张贴图的不同通道，让快速材质工具可以一次读取并把对应的标量值送入材质引脚，但前提是导出预设、纹理采样设置与材质连线必须遵守同一套通道约定。正如 Epic 的纹理遮罩文档所说明的，在线性空间正确读取遮罩数据十分关键，光看材质图里是否连了三根线很难发现隐藏的错位。[Epic · 纹理遮罩的打包和采样](https://dev.epicgames.com/documentation/unreal-engine/using-texture-masks-in-unreal-engine)

<span id="认出文件后工具还改了原纹理" aria-hidden="true"></span>

## 自动化建材质时工具做了什么与隐藏风险

在自动化生成材质的流程中，工具会先根据所选的打包模式进行分支判断。如果是 ORM 模式，它会检查文件名是否包含配置字符串来识别目标纹理，随后把纹理压缩设为遮罩压缩、关闭 sRGB，并通知编辑器纹理资源已发生变更，接着创建使用 Masks 采样的节点，将 R 通道连向环境遮蔽、G 通道连向粗糙度、B 通道连向金属度。需要注意的是，这些修改会直接作用在已选中的纹理资产上，如果其他材质也引用了同一张贴图，它们的采样预期同样值得顺带核对。[打包和普通纹理模式分流](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L52-L69) [掩码设置与三通道连接](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L371-L405)

这套 R 对应 AO、G 对应粗糙度、B 对应金属度的连线符合本项目的 ORM 约定，但在其他美术管线中，金属度也可能被放在 R 通道，或者存储的是与粗糙度方向相反的光滑度。仅仅依靠文件名匹配并不足以保证通道内容布局正确，尤其是当识别逻辑采用子串匹配时，命名巧合的贴图也可能被一同纳入处理。

<span id="用纯色掩码逐通道排查" aria-hidden="true"></span>

## 通道错位如何瞒天过海与纯色掩码排查

假设某个导出示例把金属度写进了绿色通道，而工具仍按本约定把蓝色通道当成金属度，此时文件名依然可以匹配，最终生成的材质也能正常编译，表面上看整个建材质操作没有任何报错。在这种情况下，逐层检查采样节点的输出和材质引脚才更容易定位问题，同时也要留意是否还有其他材质依赖同一张已被修改导入设置的贴图。

排查时可以构造 R、G、B 三张仅单一通道为 1 的测试纹理，先在材质编辑器中单独预览采样节点的各个输出，再观察它们连接到的材质属性。按本约定，纯绿输入应对应粗糙度 1 与金属度 0，纯蓝输入则相反；如果单通道读数正常但球面表现相反，重点检查引脚连接，若中灰遮罩在采样阶段就已经偏离目标数值，则应进一步核查 sRGB 与压缩设置。



## 对读位置

相关命名匹配可参考英文字幕第 06 章第 008 节 06:05，打包贴图节点连接可对照第 014 节 10:17，对应源码位于 Shuyang Xing 的个人学习提交 fcda5a9。
