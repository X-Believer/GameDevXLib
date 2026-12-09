---
title: "窗口切成无边框后，分辨率行怎样知道该变灰？"
subtitle: "从模式更新通知追到条件重算，并解释为什么一次“能否编辑”的查询可能改动配置。"
kind: "课程对读"
group: "FrontendUI · 视频设置"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "窗口模式 分辨率 EditCondition Dependency 强制值 用户设置"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"配置无边框条件和依赖","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/OptionsDataRegistry.cpp#L280-L303"},{"label":"依赖监听和条件求值","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Base.cpp#L14-L59"},{"label":"行控件重新求值","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/ListEntries/Widget_ListEntry_Base.cpp#L72-L103"},{"label":"Vince Petrelli · 课程公开目录","url":"https://www.udemy.com/course/ureal-engine-5-cpp-advanced-frontend-ui-programming/"}]
---

假设玩家正在调整画面设置，先停留在较低的分辨率，随后把窗口模式切到无边框全屏。在玩家进行下一步操作前，设置界面需要同时回答三个问题：当前行能否编辑、为什么受到限制，以及底层分辨率应该是什么。若把这三个判断都揉进“下拉框是否可点击”，菜单开着时状态不刷新、必须重新打开才生效的问题就会很难定位。

<span id="依赖决定何时重算条件决定答案" aria-hidden="true"></span>

## 依赖触发重算，条件决定结果

注册分辨率设置项时，分辨率对象会记录它对窗口模式的依赖，并登记适用的条件规则。 [配置无边框条件和依赖](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/OptionsDataRegistry.cpp#L280-L303)无边框限制对应着解释文案以及项目选择里的强制分辨率。基类会订阅上游的数据变化，而行控件则在绑定数据以及收到依赖变更通知时重新检查可编辑性。 [依赖监听和条件求值](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Base.cpp#L14-L59)如果只写了条件判定函数却漏掉依赖绑定，往往会出现重新打开菜单时显示正常，但菜单保持打开状态时响应迟钝的情况。 [行控件重新求值](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/ListEntries/Widget_ListEntry_Base.cpp#L72-L103)

> 固定提交把无边框禁用时的强制值设为 `GetMaxSupportedResolution()`。行控件会在首次绑定对象时求值一次，也会在收到依赖变更通知后重新求值。通用的本行数据变更回调在该提交中为空。

执行可编辑性检查时，流程会跳过无效条件和已满足的条件，收集未通过条件的限制原因，并可能调用强制值 setter。对排查问题的开发者而言，这意味着观察到一次写配置调用，并不等同于刚刚发生了玩家手动输入。此外，当条件解除、行恢复为可编辑状态时，能否找回玩家此前手动选择的分辨率还需要另外核对，因为恢复逻辑并不是从这条可编辑性规则自动推导出来的。 [依赖监听和条件求值](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Base.cpp#L14-L59)

<span id="观察一次往返切换" aria-hidden="true"></span>

## 观察一次往返切换并定位源码

在支持切换窗口模式的构建中，可以从较低分辨率起步，分别记录切换前、进入无边框后，以及重新切回原模式时的三组读数：实际设置值、下拉框状态与原因文案。如果控件状态变了但设置值没变，重点排查强制值处理；如果三项都要等重新打开菜单才更新，则优先检查依赖订阅与绑定是否到位。把这三个阶段的数据分开记下，比笼统写一句“控件灰了”更有诊断价值。

<span id="对读位置" aria-hidden="true"></span>

## 课程时间点与提交锚点

对照英文字幕与代码仓库时，窗口模式条件位于第 07 章第 014 节 05:01，依赖关系位于第 015 节 02:31，界面刷新位于第 016 节 03:08。对应的源码锚点固定在 Shuyang Xing 的个人学习提交 `26541ff`。
