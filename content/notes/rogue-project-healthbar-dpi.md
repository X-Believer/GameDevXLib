---
title: "为什么投影血条只在某个窗口尺寸正对着角色？"
subtitle: "把世界偏移、屏幕像素与 UMG 布局单位分开，定位随 DPI 比例扩大的误差。"
kind: "课程对读"
group: "ActionRoguelike · 世界空间提示"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "UMG ProjectWorldToScreen DPI ViewportScale 偏移 血条"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"投影、缩放与控件可见性","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/UI/RogueWorldUserWidget.cpp#L10-L37"},{"label":"受伤后创建血条并指定目标","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L41-L57"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

窗口比例改了，血条离角色越走越远。如果误差随屏幕位置成比例变化，先查坐标单位；如果总是固定偏一小段，再查角色挂点和控件锚点。两种现象会指向不同的修复。

## 一个坐标跨过三套空间

AI 受伤时创建血条，将自身设为 AttachedActor。控件读取 Actor 的世界位置，先加世界偏移，再用所属玩家的视角投影到屏幕。投影得到的屏幕坐标除以 viewport scale，才交给 SizeBox 的 render translation。目标失效会移除控件；投影失败时则收起显示并保留控件，以便之后重新显示。[投影、缩放与控件可见性](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/UI/RogueWorldUserWidget.cpp#L10-L37) [受伤后创建血条并指定目标](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L41-L57)

例如投影得到横向 900 像素，视口比例 1.5，则该实现传给布局的是 600。若错误地把 900 直接用作布局单位，偏差会随着角色在画面中横向移动而扩大。这个算例只分析单位转换；控件父级布局、锚点与实际玩家视口还会影响最终位置。

## 做两次能区分原因的检查

固定相机与世界目标，分别用两种 DPI 规模，记录世界点、投影坐标、scale 与布局坐标。随后把角色移到相机后方，检查血条能否隐藏，转回来时能否恢复。当前代码用投影返回值判断是否显示，没有额外比较结果与屏幕矩形的边界；若需求是边缘指示器，还应单独定义出界时的表现。

## 对读位置

课程字幕定位到Lecture 9 第 04 节 04:57 的屏幕投影、Lecture 14 第 01 节 05:08 的投影结果处理。源码链接固定在 Shuyang Xing 的个人学习提交 be43c84。
