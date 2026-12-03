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

两个关卡目录中各有一个 T_Rock，可能是误导入的副本，也可能分别代表花岗岩和砂岩。短名能提示值得审查的对象，文件是否相同则需要进一步检查资产内容、导入源和使用位置。

## 同一个流程需要两种键

项目从每条 FAssetData 取 AssetName，放进允许重复键的 TMultiMap。第二次遍历时查出同名组，组里至少有两项就把成员加入结果；AddUnique 避免同一成员因重复遍历同一组而反复展示。用户在列表里定位资产时，代码把具体的资产路径交给内容浏览器。分组用短名，导航用完整路径，两者贯穿同一界面而职责不同。[短名分桶与去重输出](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L586-L612) [用资产路径同步浏览器](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L614-L619)

## 用四个名字复算分组

本站用 Python 按末段名称计数，把 A/T_Rock、B/T_Rock、A/T_Grass、C/T_Rock 作为输入。模型得到三个同名候选，完整路径的唯一值仍有四个。这里验证的是分组规则，未运行 UE 或比较纹理像素。

若同一个名字出现五百次，个人实现会对这五百个输入逐一再次查询相同的桶，再把组内成员送给 AddUnique。一个更省工作的实现可以把每个桶只访问一遍。对排序有要求时再按完整路径稳定排序，便于用户把跨目录的成员逐一打开核实。基于这一候选报告直接自动删除其中任意一个都缺少依据。

## 对读位置

英文字幕定位到第 04 章第 024 节 03:10 的同名查询、第 025 节 06:15 的内容浏览器定位。源码链接固定在 Shuyang Xing 的个人学习提交 fcda5a9。
