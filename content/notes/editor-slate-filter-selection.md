---
title: "切换资产筛选条件后，之前的勾选还生效吗？"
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

在编辑器工具中，常会混用三种“选中”概念：内容浏览器里选定的目录、筛选后列表展示的资产，以及用户手动勾选的候选项。如果在执行批量操作时，界面上只剩下三条筛选结果，后台却还保留着上一轮的五十个对象，操作范围就可能与肉眼所见脱节，引发意想不到的后果。

<span id="列表刷新时丢弃了哪些状态" aria-hidden="true"></span>
## 筛选重算与刷新清理：为什么勾选会被清空

该实现始终保留完整的资产数组，每次筛选都将匹配结果写入显示数组。切换筛选模式时，逻辑会从完整资产数组重新计算，因此从“未使用”切到“同名”时，第二次搜索不会局限于第一次筛选的子集。

紧接着的列表刷新会清空待处理资产与复选框缓存，随后触发列表重建。正是这一连串清理与重建动作，导致切换筛选条件后原本的勾选状态被丢弃。 [切换筛选条件与重建](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L417-L449)

## 勾选缓存与“全选”边界：已生成行不等于全部命中

列表在生成每一行时会同步创建并缓存复选框控件，并将勾选状态变化映射回资产集合；而“全选”按钮遍历的是已缓存的复选框。当资产规模达到数千项时，列表实际生成过哪些行，与筛选条件命中的总数可能并不一致，因此需要把这两组数量分开记录 [列表行与复选框的创建](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L119-L191) ·。 [全选和勾选集合](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SlateWidgets/AdvanceDeletionWidget.cpp#L289-L342)

如果产品需求将“全选”定义为选中所有筛选结果，一种更稳妥的做法是先根据显示数组构建资产集合，再让每一行依据自身对应的资产去查询勾选状态。

<span id="用只读计数验证操作范围" aria-hidden="true"></span>
## 用只读计数验证操作范围，并核对源码与课程定位

要在不实际删除资产的前提下验证这套交互，可以在支持多屏滚动的测试列表中，分别记录显示数组长度、复选框缓存长度与勾选集合长度。测试时先点击“全选”，再滚动到列表末尾查看新生成的行，最后切换筛选条件并读取这三组计数；仅观察候选清单变化即可判断批量操作是否会误伤范围之外的对象。

<span id="对读位置" aria-hidden="true"></span>

## 课程与源码定位

在课程与源码定位上，英文字幕对应的位置分别为第 04 章第 010 节 03:25 的 `SListView`、第 015 节 04:48 的刷新流程，以及第 020 节 05:10 的过滤逻辑；对应源码参考 Shuyang Xing 的个人学习提交 `fcda5a9`。
