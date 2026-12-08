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

在游戏弹窗中，同样标着“OK”的按钮，有时出现在“下载已完成”通知里，有时出现在“是否丢弃尚未保存的配置”确认框里。前者需要记录玩家已读，后者则会触发数据变更；如果让业务代码直接依据按钮上的文字做判断，语言切换或文案微调都可能改变实际行为。

<span id="从操作意图设计结果" aria-hidden="true"></span>

## 将结果枚举与操作意图对齐

更稳妥的做法是把显示文本和结果枚举分开存放，让结果类型表达操作意图而不是按钮字面。单按钮提示可以把 OK 配置为 `Closed`；Yes/No 分别返回 `Confirmed` 和 `Canceled`；OK/Cancel 中的 OK 则返回 `Confirmed`。消费弹窗结果时，可以只让确认分支提交修改，而关闭通知时只推进提示队列。 [三类弹窗的按钮含义](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L11-L65)

<span id="一个适合手柄的验收顺序" aria-hidden="true"></span>

## 生命周期顺序与手柄验收流程

窗口初始化时，旧按钮的点击监听会先被清理，再根据当前信息对象建立新按钮。发生点击后，代码会先调用业务回调，再停用当前窗口；若业务回调立即推入下一层窗口，这个顺序有助于在焦点日志中区分是哪一个窗口正在退出。 [清理按钮与发送结果](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L67-L100)此外，在项目还在寻找默认焦点时尝试将焦点放到最后一个按钮，按钮排列因而会影响手柄用户首次确认的对象。 [初始焦点选择](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Widget_ConfirmScreen.cpp#L103-L112)

对这类弹窗做验收时，可以连续显示一次简单通知、一次丢弃修改确认，再显示一次通知，每次只记录结果和被改变的数据。首尾两次都应得到关闭结果；中间一次分别按肯定与取消，只有肯定触发丢弃。随后用手柄重复一遍，观察窗口刚开启时哪个按钮被选中；这一轮能够同时查出旧监听残留与焦点误选。

<span id="对读位置" aria-hidden="true"></span>

## 课程时间定位与源码参考

如需对照课程内容，英文字幕定位到第 03 章第 015 节 03:10 的信息对象，以及第 016 节 05:29 的弹窗初始化。相关源码位置固定在 Shuyang Xing 的个人学习提交 `26541ff`。
