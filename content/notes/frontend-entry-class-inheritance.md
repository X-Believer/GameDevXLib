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

在游戏设置菜单里，音量和亮度原本共用同一种“文字配滑杆”的列表行。当需求变化、亮度设置需要额外展示一张校准图，而音量继续沿用旧滑杆时，并不需要把所有同类设置都拆出来重画。做法是只为亮度设置的数据子类登记一个专用行控件，同时让通用标量类继续绑定原来的滑杆控件；随后打开实际菜单，分别查看这两个数据对象最终解析到了哪一种行控件。

<span id="查找顺序本身就是显示规则" aria-hidden="true"></span>

## 沿继承链向上查找就是显示规则

映射资产根据设置数据类来查找对应的行控件类。查找过程从数据对象的实际类型出发，逐级向父类回溯，只要在某一级命中配置就立即返回。按这种查找顺序，在通用标量类上登记一个基础滑杆行，就能同时覆盖下面派生出来的各类设置；而为某个子类单独配置映射时，由于它的类型位置更靠近查找起点，会优先于父类的通用映射被选中。如果整条继承链遍历结束仍未命中，查找就会返回空结果。这也直接解释了为什么有时候只给父类补了一条映射，菜单里好几个设置项的外观就跟着一起变了。[按继承链选择行类型](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataAsset_DataListEntryMapping.cpp#L8-L23)

在实际运行菜单时，列表会根据这次查找返回的结果去生成具体类型的行控件。如果查找未命中，系统会退回到父类的默认生成逻辑；而在设计时预览界面里，列表也是直接走这套默认逻辑。因此，编辑器里预览显示正常，只能说明默认预览路径本身可以绘制，并不能代表运行时映射已经配对。为了防止遗漏，项目里还单独设了编译检查，一旦映射资产没有填写就会直接报错。此外，列表里的集合标题拥有独立的导航判断，用来防止手柄焦点停留在无法编辑的分组标题上。[运行时生成与编辑器校验](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Components/FrontendCommonListView.cpp#L11-L41)

<span id="分开验证渲染和导航" aria-hidden="true"></span>

## 渲染与导航的分组验证

要确认这套机制是否按预期工作，可以在菜单里配置“标量父类、亮度子类、声音子类”三条测试数据，并且只给标量父类和亮度子类分配对应的行控件。进入实际运行的菜单后，亮度设置应当渲染出带校准图的专用布局，而没有单独配置的音量设置则会沿继承链回退，继续使用父类的滑杆行。

接着，在这几条设置项之间插入一个集合标题，使用手柄向下移动焦点。通过这组对照测试，就能在不改动各选项底层数据存储方式的前提下，分别验证父类的默认回退、子类的精确覆盖，以及手柄导航对不可编辑标题的跳过逻辑。

<span id="对读位置" aria-hidden="true"></span>

## 源码与课程对照位置

如果需要在原始工程和教学资料中核对上述实现，英文字幕对应的位置分别在第 05 章第 007 节 07:39 处的映射表讲解，以及第 05 章第 008 节 02:47 处的列表条目生成部分。相关的参考代码固定在 Shuyang Xing 的个人学习仓库提交 `26541ff` 中。
