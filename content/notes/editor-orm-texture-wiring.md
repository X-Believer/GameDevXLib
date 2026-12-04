---
title: "ORM 纹理已经接上，为什么金属却像磨砂塑料？"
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

材质球外观不对时，只看“连了三根线”很容易错过问题。打包纹理的每个颜色通道在此代表一个标量值。导出预设、采样设置和材质引脚三者都要遵守同一套约定。Epic 的纹理遮罩文档也解释了在线性空间读取遮罩数据的重要性。[Epic · 纹理遮罩的打包和采样](https://dev.epicgames.com/documentation/unreal-engine/using-texture-masks-in-unreal-engine)

ORM 是一张合并了环境遮蔽（AO）、粗糙度（Roughness）和金属度（Metallic）的数据纹理。快速材质工具读取这一张图，再把代表三个数的通道分别送入材质。美术可以复用一次采样，但从导出到引擎的约定必须一致。看到一块金属像塑料时，应先判断节点到底收到怎样的数，而不是急着改光照。

## 认出文件后，工具还改了原纹理

先由所选打包模式分流。ORM 分支用文件名是否包含配置字符串来识别纹理；随后设置遮罩压缩，关闭 sRGB，并通知编辑器纹理发生变化。接着创建使用 Masks 采样的节点，将 R 接环境遮蔽、G 接粗糙度、B 接金属度。修改的是已经选中的纹理资产；若其他材质也引用它们，同样值得核对采样预期。[打包和普通纹理模式分流](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L52-L69) [掩码设置与三通道连接](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/AssetActions/QuickMaterialCreationWidget.cpp#L371-L405)

这套连线与本项目的 ORM 约定对应。其他美术管线也可能把金属度放在 R，或存储与粗糙度方向相反的光滑度。文件名“看起来匹配”并不能证明内容布局正确，尤其当前判断使用子串匹配，容易把命名巧合的贴图也归进来。

例如导出示例把金属度写进绿色，工具却按约定拿蓝色当金属度。文件名和模式仍能匹配，最终材质也可以正常编译，所以表面上整个建材质操作都成功了。检查采样输出和材质引脚才有办法定位问题，尤其当同一张贴图还被其他材质依赖时。

## 用纯色掩码逐通道排查

构造 R、G、B 三张只有一个通道为 1 的测试纹理，先在材质编辑器中单独预览采样节点的各个输出，再看连接到的属性。纯绿输入按本约定应提供粗糙度 1、金属度 0；纯蓝则相反。若独立通道读数正确而球面反应相反，查引脚；若中灰遮罩在采样阶段就偏离目标数值，再查 sRGB 与压缩设置。

## 对读位置

英文字幕定位到第 06 章第 008 节 06:05 的命名匹配、第 014 节 10:17 的打包贴图节点。源码链接固定在 Shuyang Xing 的个人学习提交 fcda5a9。
