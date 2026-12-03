---
title: "玩家同时瞄准、移动准星和射击，哪一种准星反馈该赢？"
subtitle: "把短暂冲击、持续姿态、目标高亮分别插值，再组合成动态材质参数。"
kind: "课程对读"
group: "FPSMultiplayer · HUD 表现"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "准星 材质参数 FInterpTo 动态反馈 UMG 状态组合"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"准星的初始显示和状态","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L24-L56"},{"label":"各视觉因素独立插值与求和","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L66-L84"},{"label":"按当前角色监听相关事件","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L86-L108"},{"label":"Stephen Ulibarri · 课程公开目录","url":"https://www.udemy.com/course/ue5-first-person-shooter/"}]
---

玩家按住瞄准时触发一发射击，随后又把准星移到对手身上。若三个事件都给材质写入“最终准星大小”，最后到达的事件就会覆盖前两个，画面容易出现跳变。

## 每个事件只贡献一部分变化

UI 监听当前受控角色的战斗组件。射击因素随时间向零回落，瞄准因素随布尔状态追向相应配置值，目标因素也在命中玩家与普通状态间插值。每种因素可以使用不同的速度。圆角缩放由三者相加，形状切割厚度只由射击和瞄准两项相加。最终每帧写一次对应的动态材质参数。[各视觉因素独立插值与求和](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L66-L84) [按当前角色监听相关事件](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L86-L108)

因此“锁定角色时厚度为何没有改变”应先回到组合式确认这项反馈有没有参与该属性；一味调快瞄准速度不会改变贡献关系。界面初始还把图像透明度设为零，等待可用状态。完全没有准星与准星动画幅度不对，应分两条路径排查。[准星的初始显示和状态](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L24-L56) [各视觉因素独立插值与求和](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L66-L84)

## 拆出四段有可比性的录像

依次记录普通移动、只瞄准、瞄准时射击、保持瞄准并移向对手。每段打印各因素与最终材质参数。若某个单项变化正确而最终效果过大，先复查叠加和材质的取值范围；若最终数值合理却没有画面变化，检查控件持有的动态材质实例是否仍对应当前装备。

## 对读位置

课程字幕定位到第 05 章第 009 节 07:38 的准星参数、第 010 节 08:25 的瞄准状态、第 011 节 08:45 的目标状态。源码链接固定在 Shuyang Xing 的个人学习提交 eb646e5。
