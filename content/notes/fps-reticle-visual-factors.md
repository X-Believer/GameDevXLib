---
title: "瞄准、移动准星与射击并行时，准星反馈该如何仲裁"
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

想象一下这样一个典型的交火瞬间：玩家先按住瞄准，紧接着触发一发射击，随后又把准星移到对手身上。如果这三个动作各自往材质里写入一份“最终准星大小”，后到的事件就会直接盖掉前面的结果，画面随之出现生硬的跳变。要避免这种互相覆盖，更稳妥的做法是让每个输入来源只交出自己负责的那一部分变化量，再由统一的计算逻辑把它们合在一起。

<span id="每个事件只贡献一部分变化" aria-hidden="true"></span>
## 按贡献度叠加因素，每帧统一刷新材质

在界面这一层，UI 会监听当前受控角色的战斗组件，把不同来源的反馈拆成独立因素来演进。射击因素随着时间向零回落，瞄准因素则根据布尔状态追向对应的配置值，目标因素也在命中玩家与普通状态之间插值；各因素各自拥有独立的变化速度，彼此互不抢写最终值。[按当前角色监听相关事件](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L86-L108)

到了合成材质参数的步骤，不同视觉属性并不一定收齐全部因素。圆角缩放由射击、瞄准与目标三项因素相加得出，而形状切割厚度只把射击和瞄准两项加在一起，最后再在每帧统一写入一次对应的动态材质参数。[各视觉因素独立插值与求和](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L66-L84)


## 先核对公式归属，再分路定位异常表现

当出现“锁定角色时，准星厚度却没有改变”这类假设情况时，值得优先回到组合公式里核对目标因素是否参与了厚度计算；仅靠调快瞄准插值速度，并不能凭空补出原本缺失的贡献关系。[各视觉因素独立插值与求和](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L66-L84)

界面初始化时还会把图像透明度设为零，先等状态进入可用阶段再显示。因此排查表现异常时，完全看不到准星与准星动画幅度不对应当走两条不同的检查路径，不要混为一谈。[准星的初始显示和状态](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/UI/ShooterReticle.cpp#L24-L56)

<span id="拆出四段有可比性的录像" aria-hidden="true"></span>
## 拆出四段可比录像与源码锚点

为了把多动作交织时的状态变化看清楚，可以按顺序拆出四段具有可比性的录像：普通移动、只瞄准、瞄准时射击，以及保持瞄准并移向对手。记录过程中把各个因素和最终材质参数一并打印出来，方便逐段对照。

如果单个因素的变化没问题，但最终画面效果却显得过大，建议先复查组合逻辑以及材质本身的取值范围。反过来，当最终计算出的数值很合理，屏幕上却没有任何画面变化，则应检查控件所持有的动态材质实例是否仍然对应着当前装备。

<span id="对读位置" aria-hidden="true"></span>
## 课程时间点与源码提交位置

若要回看对应的讲解与实现细节，课程字幕在时间轴上的定位分别为：第 05 章第 009 节 07:38 讲解准星参数，第 010 节 08:25 讲解瞄准状态，第 011 节 08:45 讲解目标状态。

源码参考则固定在 Shuyang Xing 的个人学习提交 eb646e5，可结合上述时间点与四段对照记录交叉核对。
