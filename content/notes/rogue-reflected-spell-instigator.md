---
title: "弹回去的魔法球命中敌人，这次伤害应该记给谁？"
subtitle: "读格挡标签、发起者转移与命中分支，核对一次反弹的归属。"
kind: "课程对读"
group: "ActionRoguelike · 动作设计"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "Parry GameplayTag Instigator 魔法反弹 效果归属 命中反馈"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"动作标签的加入和移除","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L8-L36"},{"label":"格挡时转移发起者","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMagicProjectile.cpp#L23-L45"},{"label":"普通命中的表现与销毁","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueProjectileBase.cpp#L54-L63"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

在格挡窗口里打回一颗魔法球，方向变了只是最明显的视觉结果。设计还要回答：球会不会立即消失，再命中对手时谁是伤害来源，后续持续效果又该归给谁？

## 一次提前返回改变整次命中的含义

角色动作启动时把自身授予的标签加进组件，停止时移除。魔法球命中有效的其他对象时，检查该对象动作组件的格挡标签。命中格挡窗口会改写飞行方向，将 Instigator 改为格挡者，并在普通命中流程前返回。这样这一撞就不会继续施加常规伤害、添加灼烧或进入基类的命中销毁表现。[动作标签的加入和移除](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L8-L36) [格挡时转移发起者](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMagicProjectile.cpp#L23-L45) [普通命中的表现与销毁](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueProjectileBase.cpp#L54-L63)

普通命中分支读取的是当前 Instigator。球能再次命中原施法者，后续效果也能获得新的来源；若仅翻转方向而忘记交接来源，原施法者仍可能被“跳过自己的伤害”条件排除。项目在添加灼烧动作前还检查权限，调试时可将即时伤害来源、持续效果来源和视觉来源分别列出。[格挡时转移发起者](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMagicProjectile.cpp#L23-L45)

## 用三步重现一次归属转移

让 A 施法、B 在格挡窗口内接触魔法球，再令球返回 A。记录第一次接触前后 Instigator、球是否仍存在、第二次接触时的伤害与灼烧来源。再在格挡窗口结束后重复。如果连续两次接触都在播放普通命中销毁，优先查标签有效期与提前返回；若轨迹正确而得分错误，先查来源交接。

## 对读位置

课程字幕定位到Lecture 17 第 04 节 09:21 的攻击结果与 11:13 的动作组件查询。源码链接固定在 Shuyang Xing 的个人学习提交 be43c84。
