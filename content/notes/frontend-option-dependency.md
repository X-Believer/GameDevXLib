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

假设玩家正在查看分辨率，然后切换到无边框全屏。下一次操作前，界面需要同时回答三个问题：现在可否编辑、为什么受限、底层分辨率应该是多少。把这三件事都藏进“下拉框是否可点击”，重开菜单才更新的故障就很难定位。

## 依赖决定何时重算，条件决定答案

注册设置项时，分辨率对象保存对窗口模式的依赖，并登记适用条件。无边框限制带有解释文字和项目选择的强制分辨率。基类订阅上游的数据变更，行控件在绑定数据及收到依赖变化时重新检查可编辑性。只加判定函数而忘记建立依赖，会造成重新打开菜单是对的，菜单开着时却反应迟钝。[配置无边框条件和依赖](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/OptionsDataRegistry.cpp#L280-L303) [依赖监听和条件求值](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Base.cpp#L14-L59) [行控件重新求值](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/ListEntries/Widget_ListEntry_Base.cpp#L72-L103)

可编辑性检查会跳过无效和已满足的条件，收集失败条件的原因，还可能调用强制值 setter。对调试者来说，这意味着看到一次写配置，不代表刚刚发生了玩家输入。恢复为可编辑时，能否找回玩家上次手选的分辨率也要另查；恢复操作没有从这条规则自动推导出来。[依赖监听和条件求值](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Base.cpp#L14-L59)

## 观察一次往返切换

在支持切换窗口模式的构建里，以较低分辨率开始。记录切换前、进入无边框、重新切回后的实际设置值、下拉框状态和原因文案。若状态变了而值没变，检查强制值处理；若两者都要重开菜单才变化，先检查依赖绑定。把三个读数分别记下，比只写“控件灰了”更有诊断价值。

## 对读位置

英文字幕定位到第 07 章第 014 节 05:01 的窗口模式条件、第 015 节 02:31 的依赖、第 016 节 03:08 的界面刷新。源码链接固定在 Shuyang Xing 的个人学习提交 26541ff。
