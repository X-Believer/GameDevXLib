---
title: "两个宝箱同时进入交互范围，提示会跟随哪一个？"
subtitle: "从镜头的球形扫掠到复用提示框，查清这套交互系统怎样选出焦点。"
kind: "课程对读"
group: "ActionRoguelike · 交互设计"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "交互接口 SweepMulti 视点 碰撞筛选 焦点 提示"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"本地角色与扫掠形状","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L27-L68"},{"label":"过滤候选与复用提示","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L70-L113"},{"label":"交互请求和目标","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L116-L131"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

在两只紧挨着的宝箱之间微调视角，画面上的交互提示有时会突然跳向另一只。这种“准星仿佛没动多少，焦点却已切换”的手感，往往源于“哪些物体能进入候选集合”与“系统如何从多个候选中敲定唯一目标”这两套逻辑的分离。

<span id="从视点得到一个目标" aria-hidden="true"></span>

## 视线扫掠与首命中截取机制

在当前的机制实现中，只有本地控制的 Pawn 会在每次更新时主动执行交互搜索。组件以角色的眼睛位置为起点，沿视线方向发射带有一定半径的球形扫掠，依据指定的对象通道收集碰撞命中结果。

拿到命中集合后，系统会先清空上一帧的旧焦点，随后直接遍历结果列表，并在遇到第一个实现交互接口的 Actor 时立刻停止搜索 [本地角色与扫掠形状](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L27-L68)。 [过滤候选与复用提示](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L70-L113)这套源码流程既没有额外计算物体与屏幕中心的夹角，也没有为上一帧已锁定的目标增加保持权重。正因如此，单纯调大扫掠半径虽然能让视野边缘的物体更容易被纳入候选，却未必能让玩家更容易选中正盯着的目标。

锁定当前焦点后，组件会创建或复用同一个提示控件，仅通过更改其 `AttachedActor` 属性来切换依附对象；若未能找到有效焦点，则直接将该控件移出视口。 [过滤候选与复用提示](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L70-L113)当玩家按下交互键时，客户端会把这一瞬间记录的焦点随请求发往服务端，最终由接口在服务端触发具体的交互行为。 [交互请求和目标](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueInteractionComponent.cpp#L116-L131)在排查目标错位问题时，建议分别打印“画面提示当前依附的对象”和“按键瞬间实际提交的对象”，尤其是在镜头仍处于转动状态的情况下。

<span id="让一次对比能检验选择规则" aria-hidden="true"></span>

## 候选排序的验证与改良思路

想要直观检验这套选择规则，可以在测试场景中将两个可交互物体摆在相近的距离上，让其中一个靠近屏幕中心，另一个偏于一侧。控制角色缓慢横移并观察两者的切换临界点，同时记录下底层返回的候选列表顺序与最终锁定的焦点。

如果项目的交互设计确实希望优先响应屏幕中心的物体，可以在保留原有球形扫掠收集机制的前提下，改写后续的筛选逻辑：先对所有实现接口的候选者按视线夹角与距离进行综合评分，再为上一帧的旧焦点设置一定的粘滞阈值，使两者分差极小时优先保留原目标。这种对筛选规则的调整仅作用于“选谁”，与后续提示框控件的挂载和绘制完全独立。

<span id="对读位置" aria-hidden="true"></span>

## 课程与源码定位

若要对照查阅具体的代码实现与讲解推导，可以参考以下时间节点与提交记录：

* **视点读取**：Lecture 4 第 02 节 09:07
* **碰撞通道配置**：Lecture 18 第 03 节 10:45
* **本地与网络查询分工**：Lecture 19 第 02 节 13:13
* **源码对照版本**：Shuyang Xing 的个人学习提交 `be43c84`
