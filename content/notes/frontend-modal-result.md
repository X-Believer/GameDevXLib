---
title: "两个都写着 OK 的按钮，为什么会返回不同结果？"
subtitle: "区分通知、确认和取消，并处理可复用弹窗里容易遗留的点击监听。"
kind: "课程对读"
group: "FrontendUI · 确认弹窗"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "CommonUI Modal OK Confirmed Closed 回调 焦点 动态按钮"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"三类弹窗的按钮含义","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L11-L65"},{"label":"清理按钮与发送结果","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L67-L100"},{"label":"初始焦点选择","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L103-L112"},{"label":"Vince Petrelli · 课程公开目录","url":"https://www.udemy.com/course/ureal-engine-5-cpp-advanced-frontend-ui-programming/"}]
---

“下载已完成”和“是否丢弃尚未保存的配置”都能出现 OK 按钮。前者需要记录玩家已读，后者会触发数据变更。让业务代码根据按钮上的文字作决定，语言切换和文案微调都可能改变行为。

## 从操作意图设计结果

单按钮提示把 OK 配置为 `Closed`；Yes/No 分别返回 `Confirmed` 和 `Canceled`；OK/Cancel 中的 OK 则返回 `Confirmed`。显示文本和枚举独立存放。消费弹窗结果时，可以只让确认分支提交修改，关闭通知只推进提示队列。[三类弹窗的按钮含义](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L11-L65)

窗口初始化时，旧按钮的点击监听会先清理，再根据当前信息对象建立新按钮。点击后先调用业务回调，再停用当前窗口。这个顺序很重要：若回调立即推入下一层窗口，可在焦点日志中区分是哪一个窗口正在退出。项目还在寻找默认焦点时尝试将焦点放到最后一个按钮，按钮排列因而会影响手柄用户首次确认的对象。[清理按钮与发送结果](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L67-L100) [初始焦点选择](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L103-L112)

## 一个适合手柄的验收顺序

连续显示一次简单通知、一次丢弃修改确认，再显示一次通知。每次只记录结果和被改变的数据。首尾两次都应得到关闭结果；中间一次分别按肯定与取消，只有肯定触发丢弃。用手柄重复一遍，并观察窗口刚开启时哪个按钮被选中。这一轮能同时查出旧监听残留与焦点误选。

## 对读位置

英文字幕定位到第 03 章第 015 节 03:10 的信息对象、第 016 节 05:29 的弹窗初始化。源码链接固定在 Shuyang Xing 的个人学习提交 26541ff。
