---
title: "屏幕空间血条的坐标系与DPI缩放陷阱：UE源码对读笔记"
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

在开发基于Unreal Engine的3D动作游戏时，世界空间投影到屏幕空间的血条（World-to-Screen Health Bar）是一个常见需求。但在实际测试中，改变游戏窗口尺寸或调整系统DPI缩放时，原本精准贴合在角色头顶的血条往往会发生明显的视觉偏移。观察屏幕上的异常表现可以给我们提供初步的排查线索：如果血条的偏移误差随着角色在屏幕上的位置成比例扩大，首要排查方向应当是屏幕像素坐标与UMG布局单位之间的换算问题；如果出现的只是固定数值的小幅偏差，则应优先检查3D世界挂点的偏移量设置以及UI控件自身的锚点配置。当然，这只是基于现象的排查方向，具体根因仍需结合源码逻辑来确认。



## 一个坐标跨过三套空间

本次源码对读基于Tom Looman的ActionRoguelike课程，对照的是Shuyang Xing个人学习仓库Learning_ActionRoguelike中的特定提交be43c84。在实际的工程链路中，当RogueAICharacter角色受到伤害时，逻辑会触发创建血条控件，并将受击角色自身赋值给控件的AttachedActor属性。在每帧更新渲染位置时，RogueWorldUserWidget首先获取目标Actor的世界坐标并叠加预设的世界空间偏移量，随后调用所属玩家控制器的ProjectWorldToScreen接口将其投影到屏幕空间。拿到原始屏幕投影坐标后，代码会将其除以当前的viewport scale，再把换算后的结果传递给ParentSizeBox的render translation属性以驱动位移。在生命周期管理上，一旦检测到目标Actor失效，控件会直接从视口中移除；而如果仅仅是投影失败，控件只会被设置为折叠隐藏（Collapsed），其实例依然保留在内存中，等待后续投影重新成功时再次恢复显示。值得注意的是，当前代码并没有额外将投影结果与屏幕矩形边界进行比对，因此不能将投影接口返回成功直接等同于目标一定处于画面可见范围内；如果后续需要实现屏幕边缘的指示器功能，必须另外编写明确的出界判定规则。 [投影、缩放与控件可见性](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/UI/RogueWorldUserWidget.cpp#L10-L37) · [受伤后创建血条并指定目标](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L41-L57)

> **API 定位：** 固定提交实际调用的是 `UGameplayStatics::ProjectWorldToScreen` 静态辅助函数，`GetOwningPlayer()` 提供玩家控制器参数；该函数使用这个玩家的视角进行投影。

我们可以通过一个简化的算例来直观理解视口缩放换算的必要性。假设某帧计算出的目标投影横坐标为900像素，而当前视口的viewport scale为1.5。按照这套实现逻辑，应当传递给控件渲染平移的值是900除以1.5，即600控件单位。如果跳过这一步直接传入900，在DPI缩放的影响下，控件在屏幕上的实际渲染位置就会产生随横向坐标成比例放大的严重漂移。不过需要明确的是，这个算例仅仅隔离并演示了像素到控件单位的换算环节。在实际的UMG渲染管线中，父级容器的布局规则、控件锚点设定以及具体玩家视口的划分同样会影响最终的视觉落点，因此不能片面地认为只要除以缩放比例就能消除所有的定位误差。



## 做两次能区分原因的检查

为了在本地环境中稳妥验证上述机制，建议按照以下两步执行排查与复验。第一步，保持游戏摄像机镜头与目标角色的世界坐标点完全静止，在两种不同的系统DPI缩放规模下分别运行测试，逐一记录下目标的世界坐标、投影得出的屏幕像素坐标、当前的viewport scale数值以及最终计算出的布局坐标，核对换算关系是否严格成立。第二步，手动将目标角色移动到摄像机视野后方，然后再移回镜头前方，观察血条控件是否能够平滑地触发折叠隐藏并在目标重回视野后正确恢复显示。以上仅为提供给开发者的标准复验步骤，目前尚未附带实际的测试运行数据。



## 对读位置

如果希望结合视频课程进一步对照理解，可以参考Tom Looman ActionRoguelike课程中的两个关键节点：Lecture 9第04节04:57处讲解了基础的屏幕空间投影逻辑，而Lecture 14第01节05:08处则深入展示了如何妥善处理投影结果与控件状态。读者可以结合公开的课程目录与固定提交be43c84的源码记录进行对照研读。
