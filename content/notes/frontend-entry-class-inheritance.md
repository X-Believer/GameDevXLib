---
title: "给设置项新增一个子类，需要再画一份列表行吗？"
subtitle: "沿着运行时类型向父类查找行模板，再检查编辑器预览与手柄导航的边界。"
kind: "课程对读"
group: "FrontendUI · 选项列表"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "ListView CommonUI 数据驱动 继承 映射 GameplayTab 导航"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"按继承链选择行类型","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataAsset_DataListEntryMapping.cpp#L8-L23"},{"label":"运行时生成与编辑器校验","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Components/FrontendCommonListView.cpp#L11-L41"},{"label":"Vince Petrelli · 课程公开目录","url":"https://www.udemy.com/course/ureal-engine-5-cpp-advanced-frontend-ui-programming/"}]
---

设置菜单里，音量和亮度原本都用一行文字配滑杆。现在亮度要多放一张校准图，音量继续沿用旧行。可以给亮度设置的数据子类登记一个专用行，通用标量类仍登记旧的滑杆。打开实际菜单，从两个数据对象分别查到行控件，看看哪一个走了子类映射。

## 查找顺序本身就是显示规则

映射资产用数据类查找对应的行控件类，从对象的实际类型出发，逐次取父类。一旦查到就返回。这样注册一个通用标量行就能覆盖派生类型；专属映射的位置更近，会优先于通用映射。遍历结束仍未命中则返回空。这个顺序可以直接解释为什么加了一条父类映射后，好几个设置同时换了外观。[按继承链选择行类型](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataAsset_DataListEntryMapping.cpp#L8-L23)

列表运行时根据结果生成具体类型的行。未命中时走父类的默认生成逻辑；设计时也直接走默认逻辑。因此编辑器预览看起来正常，只能说明预览路径可绘制。项目另设编译检查，映射资产没填会报错。集合标题又有单独的导航判断，避免手柄焦点停在不能编辑的分组上。[运行时生成与编辑器校验](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Components/FrontendCommonListView.cpp#L11-L41)

## 分开验证渲染和导航

建立“标量父类、亮度子类、声音子类”三条数据，只给父类和亮度配行。进入实际菜单，亮度应显示专用布局，声音仍继承滑杆行。再把一个集合标题放在它们之间，用手柄向下移动。这样可以分别验证父类回退、精确覆盖和不应停留的标题，无需改动每种选项的数据存储方式。

## 对读位置

英文字幕定位到第 05 章第 007 节 07:39 的映射表、第 008 节 02:47 的条目生成。源码链接固定在 Shuyang Xing 的个人学习提交 26541ff。
