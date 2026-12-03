---
title: "资产列表换了筛选条件，之前勾选的项目还算数吗？"
subtitle: "沿着 Slate 列表的数据源、行控件和操作集合，查清“全选”到底覆盖什么。"
kind: "课程对读"
group: "ExtendEditor · 资产管理"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "SListView Slate 虚拟列表 选择集 过滤 刷新 编辑器工具"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"列表行与复选框的创建","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L119-L191"},{"label":"全选和勾选集合","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L289-L342"},{"label":"切换筛选条件与重建","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L417-L449"},{"label":"Vince Petrelli · 课程公开目录","url":"https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"}]
---

工具里有三种“选中”：内容浏览器选的目录、筛选后列表里的资产、用户真正勾起的候选项。做批量操作时，屏幕上只剩三条结果，内部却还记着上一页的五十个对象，会带来非常意外的结果。

## 列表刷新时丢弃了哪些状态？

这个实现保留完整资产数组，筛选结果写到显示数组里。切换模式总从完整数组重新求结果，因而“未使用”再切换到“同名”不会把第二次搜索局限于第一次的子集。随后刷新列表会清空待处理资产和复选框缓存，再触发列表重建。这也是为什么切换筛选会取消原有勾选。[切换筛选条件与重建](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L417-L449)

每次生成行时创建复选框、缓存控件，并把勾选状态变化映射回资产集合。“全选”按钮遍历的是已缓存的复选框。项目有数千项时，列表实际生成过哪些行与筛选命中多少数据可能不同，应当把这两组数量分开记录。若产品把全选定义为选中所有筛选结果，更稳妥的方式是先由显示数组生成资产集合，行再根据自己的资产查询勾选状态。[列表行与复选框的创建](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L119-L191) [全选和勾选集合](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L289-L342)

## 用只读计数验证操作范围

在能滚动多屏的测试列表中，分别记录显示数组长度、复选框缓存长度和勾选集合长度。先点全选，再滚到末尾查看新显示的行，最后切换筛选并读三组计数。只观察候选清单即可验证交互；全程无需实际删除资产。

## 对读位置

英文字幕定位到第 04 章第 010 节 03:25 的 SListView、第 015 节 04:48 的刷新与第 020 节 05:10 的过滤。源码链接固定在 Shuyang Xing 的个人学习提交 fcda5a9。
