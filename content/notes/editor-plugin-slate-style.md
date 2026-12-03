---
title: "菜单项能点击却没有图标，该从哪里查？"
subtitle: "把插件目录、Slate 样式集与菜单引用的键逐项对齐。"
kind: "课程对读"
group: "ExtendEditor · 插件样式"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "Slate FSlateStyleSet FSlateImageBrush 资源目录 菜单图标 插件生命周期"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"样式资源和命名键","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/CustomStyle/SuperManagerStyle.cpp#L29-L58"},{"label":"样式集注册与注销","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/CustomStyle/SuperManagerStyle.cpp#L8-L26"},{"label":"模块启动与关闭","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L22-L49"},{"label":"内容浏览器菜单引用","url":"https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L80-L103"},{"label":"Vince Petrelli · 课程公开目录","url":"https://www.udemy.com/course/unrealengine5-c-one-course-solution-for-extending-editor/"}]
---

自定义菜单项上的文字和命令都正常，左侧图标却是空的。动作能执行，只能说明菜单委托有效。Slate 查找图片还要经过插件的资源目录、样式注册表，以及菜单声明的样式名和资源键。

## 从显示处反查到磁盘

本项目在插件基础目录下面查找 Resources，给 PNG 建立标称绘制大小为 16×16 的图像画刷，然后将画刷放进具名样式集。菜单项引用样式集名和相应的键；这比把图像绝对路径写进每个菜单项更适合移植。核对时先比较两个字符串，再查看 PNG 的实际文件名与插件包中的相对位置。16×16 是绘制尺寸，单独改它解决不了键名拼错。[样式资源和命名键](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/CustomStyle/SuperManagerStyle.cpp#L29-L58) [内容浏览器菜单引用](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L80-L103)

模块启动先建立和注册样式，再初始化菜单。关闭时注销样式、释放持有的共享指针。样式创建有有效性检查，但注册调用在检查之外；若改成允许工具在运行期间多次“刷新样式”，还要明确重复注册与旧画刷的处理方式。[样式集注册与注销](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/CustomStyle/SuperManagerStyle.cpp#L8-L26) [模块启动与关闭](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/SuperManager.cpp#L22-L49)

## 缩小问题的三个观察点

如果所有图标都消失，先查插件资源根和样式集注册；如果只有一个消失，优先比对该项的键名及文件。若编辑器运行正常而分发给同事后缺图，直接查看分发包里是否保留 Resources 下的图片，避免把本机已有文件误当成插件内容的一部分。

## 对读位置

英文字幕定位到第 05 章第 004 节 05:08 的样式注册、第 005 节 02:46 的菜单图标引用。源码链接固定在 Shuyang Xing 的个人学习提交 fcda5a9。
