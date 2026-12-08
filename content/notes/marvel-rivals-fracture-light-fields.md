---
title: "《漫威争锋》的墙碎了，为什么光还像被墙挡着？"
subtitle: "网易团队把 Chaos 的碎块和 Lumen 需要的距离场对齐，一面墙由此揭开了两套引擎系统之间的依赖。"
kind: "开发者访谈"
group: "Unreal Engine · 网易互娱"
year: "2025"
categories: ["industry","engine"]
sourceAuthors: ["Epic Games"]
interviewees: ["阮伟康"]
keywords: "漫威争锋 Marvel Rivals Chaos Geometry Collection Lumen 软件光追 距离场 动态光照 环境破坏"
status: "文字访谈专题研读 · 场景破坏与软件光追"
sources: [{"label":"网易首席技术策划阮伟康谈场景破坏与距离场","url":"https://www.unrealengine.com/developer-interviews/unreal-engine-powers-marvel-rivals-to-create-a-new-multiverse-of-marvel-heroes?lang=zh-CN","interview":{"format":"公开文字访谈","guest":"阮伟康"}}]
---

<span id="玩家打开了缺口渲染器怎样得知新形状" aria-hidden="true"></span>

## 墙体坍塌之后，渲染器如何感知新的空间轮廓

在《漫威争锋》的团队对抗中，玩家频繁使用英雄技能争夺关键区域，原本封锁巷道的掩体一旦被击碎，防守方后面的目标就会暴露在视野中，进攻队友也能借机开辟新的切入路线。对技术美术而言，要让这个缺口在行动路径、视线阻挡以及画面明暗上保持一致，场景破坏就必须同步更新物理碰撞体和参与光照计算的几何表达。

建筑坍塌形成的洞口边界，直接决定了室内能看到多少天空以及哪些区域应当变亮。据阮伟康回忆，研发团队在升级至 UE5 时采用了基于距离场的软件光线追踪方案，但当时 Chaos 物理系统所使用的 Geometry Collection 无法生成这套光照路径所需的距离场数据。 [原访谈中关于 Lumen 和 Chaos 的问答](https://www.unrealengine.com/developer-interviews/unreal-engine-powers-marvel-rivals-to-create-a-new-multiverse-of-marvel-heroes?lang=zh-CN)在这个特定的资产结构与渲染管线下，即便墙体在玩法层面上已经真实破碎，光影表现仍可能停留在墙体未倒塌的状态，或者在不该透光的区域出现漏光。

<span id="让计算照明的形状跟上参与破坏的碎块" aria-hidden="true"></span>

## 让参与光照计算的几何体同步跟随破碎组件

为了解决渲染数据缺失的问题，团队在资产切割阶段将建筑的简化碰撞体转换为静态网格体，沿着相同的碎块边界与建筑主体一并切分，并为这些碎块赋予了相近的材质颜色。随后，每一块能够生成距离场的静态网格体都会与对应的 Geometry Collection 碎块进行绑定，同时关闭静态网格体自身的常规画面渲染，使可见的墙面、产生物理碰撞的墙面以及提供光照参考的墙面各自拥有独立的几何表达，并依靠制作工具链维持三者之间的对应关系。 [阮伟康描述资产加工步骤](https://www.unrealengine.com/developer-interviews/unreal-engine-powers-marvel-rivals-to-create-a-new-multiverse-of-marvel-heroes?lang=zh-CN)

<span id="在自己的关卡里留下两张诊断图" aria-hidden="true"></span>

## 利用同机位对照图快速定位光影异常的排查方向

在关卡调试阶段，开发者可以在固定机位下分别截取墙体破坏前后的常规渲染画面与距离场可视化视图，并在墙体后方铺设一块便于观察明暗变化的浅色地面作为参照。如果常规画面中墙体已经出现破洞，但距离场视图里依然显示为一整面完整的墙，排查工作就应当优先从资产生成、碎块空间变换以及组件状态更新这三个环节入手；如果两张视图中的破洞轮廓完全吻合，则需要转而检查光照系统的参数设置。这种对比记录的方法，能够帮助团队通过一次直观观察，迅速判断接下来该深入哪一套底层系统进行诊断。
