---
title: "内容浏览器里出现三个同名资产，哪一个才是重复文件？"
subtitle: "用短名分组，用对象路径定位；避免把命名冲突误读成内容相同。"
kind: "课程对读"
group: "ExtendEditor · 资产审查"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "TMultiMap FAssetData 同名资产 对象路径 Content Browser 性能"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"短名分桶与去重输出","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L586-L612"},{"label":"用资产路径同步浏览器","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L614-L619"},{"label":"Vince Petrelli · 课程公开目录","url":"https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"}]
---

在虚幻引擎项目中排查资源时，如果发现两个不同的关卡目录下各有一个名为 `T_Rock` 的资产，仅凭文件名无法判断它们究竟是误导入的重复文件，还是分别代表花岗岩与砂岩的不同材质贴图。短名称的作用在于提示哪些对象值得优先审查，而要确认文件实质上是否相同，必须进一步核查资产内容、原始导入源以及实际使用位置。

<span id="同一个流程需要两种键" aria-hidden="true"></span>

## 同一排查流程中的双键分工

在具体的编辑器检索逻辑中，项目会从每条 `FAssetData` 记录里提取 `AssetName`，并将其存入允许重复键的 `TMultiMap` 容器中。随后的第二次遍历会逐一查出同名分组，只要某个分组内包含至少两项成员，就会把这些成员加入最终结果列表，同时调用 `AddUnique` 防止同一个成员因反复遍历同一分组而被重复展示。当用户在结果列表里点击定位某个资产时，代码又会把该资产具体的完整资产路径交给内容浏览器。在这个界面流程里，短名称负责筛选出需要核对的候选分组，完整路径则负责在浏览器中精确定位到单个成员，两者贯穿同一界面但各自承担不同的职责。[短名分桶与去重输出](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L586-L612) [用资产路径同步浏览器](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L614-L619)

<span id="用四个名字复算分组" aria-hidden="true"></span>

## 用四条路径复算分组边界与性能改进

为了单独验证上述分组规则而不依赖实际运行虚幻引擎或比对纹理像素，本站使用 Python 脚本按路径的末段名称进行计数，输入了 `A/T_Rock`、`B/T_Rock`、`A/T_Grass` 和 `C/T_Rock` 四条测试路径。运行模型后，脚本筛出了三个同名候选对象，而它们对应的完整路径唯一值依然保持为四个。

这种按输入逐条回查的实现方式在面对大规模数据时存在明显的冗余开销。假设同一个资产名称在项目中出现了五百次，该个人学习实现会对这五百个输入逐一再次查询相同的分组桶，然后再把桶内的所有成员反复送给 `AddUnique` 去重。一种更节省计算工作的做法是直接遍历容器中的唯一键，让每个分组桶只被访问一遍；如果界面对展示顺序有明确要求，还可以再按完整路径做一次稳定排序，方便开发者顺着目录结构把跨目录的成员逐一打开核实。需要强调的是，这份同名候选报告只提供了初步排查线索，基于它直接自动删除其中任意一个资产都缺乏充分依据。

<span id="对读位置" aria-hidden="true"></span>

## 源码与课程节点对照

上述关于同名查询与浏览器定位的实现细节，可对照课程英文字幕中的两个具体时间点：第 04 章第 024 节的 03:10 演示了同名资产的查询过程，第 025 节的 06:15 展示了在内容浏览器中定位具体结果的操作。相关的参考源码固定在 Shuyang Xing 个人学习仓库的 `fcda5a9` 提交记录中。
