---
title: "《Bubble Castle》松键就发射，换方向的一瞬间怎么办？"
subtitle: "对读 Godot 发射器与泡泡脚本，拆开蓄气、转向和起跳高度之间的关系。"
kind: "Jam 作品分析"
group: "Global Game Jam · 蒙特利尔 Concordia 站"
year: "2025"
categories: ["jams","design"]
sourceAuthors: ["Jéré","Julien","Christophe","Charlo","Marie-Catherine"]
keywords: "Godot 平台跳跃 输入缓冲 蓄力 方向键 泡泡 蒙特利尔"
status: "作者源码与站点评分对读"
sources: [{"label":"项目与操作","url":"https://dimble.itch.io/ggj-2025"},{"label":"Concordia 本站评分页","url":"https://itch.io/jam/cgd-ggj-25/results"},{"label":"Godot 发射器","url":"https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/bubble_shooter.gd"},{"label":"Godot 泡泡","url":"https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/Bubble.gd"}]
---

## 一次蓄力买到多高的跳板

人物用 WASD 移动，方向键操控泡泡，松手发射。发射器按持续时间在起始尺寸和最大尺寸之间插值。若保持到充满，精灵会闪动，继续按住一段时间后手上的泡泡会破掉。对玩家来说，蓄力包含两个问题：这次要造多大的泡泡，以及还剩多久把它放出去。[作者操作说明](https://dimble.itch.io/ggj-2025) · [发射器实现](https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/bubble_shooter.gd)

泡泡脚本的 `jump_force` 取“基础弹力乘尺寸向量长度”和 400 中较大的值。小泡泡因此也有一段可用的起跳下限。可以据此提出一个具体的关卡问题：如果两处台阶都低于下限能到达的高度，玩家为什么要冒着破裂的风险继续蓄力？较高的平台、方向变化或落点空间，才可能给较大的泡泡一个有意义的用途。这里读的是公开脚本中的属性计算，导出参数在不同场景可以另行配置。[泡泡源码](https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/Bubble.gd)

## 从左改为向上时，其实松过一次手

键盘上的两根手指不会同时换键。如果系统见到某个方向的释放就立即发射，玩家可能只想抬高出射方向，却已经把半个泡泡送了出去。发射器里既有供快速点按的即时释放分支，也有短暂推迟释放的分支。按住新方向时会取消尚未完成的延迟释放。这段代码表达的是输入意图存在歧义，具体设备上能否稳定选中预期分支，还需要实测时间戳和物理帧。[释放输入的实现及注释](https://github.com/CGagnier/ggj-2025/blob/12a8575b88a84a7a277abcdc31c060ad2da5c82f/game/components/projectiles/bubble_shooter.gd)

在自己的原型中，可以先录一组快点、缓慢换指、两键重叠的输入序列。用同一组记录重放，逐次标出真正发射的时点，再决定是否调整缓冲。只测试“按住再松手”很难发现换向问题。Concordia 站的 itch.io 评分中，本作得到五份评分，创新项第一、综合第二。本文依据作者说明、源码和站点评分，未实际游玩。[站点评分](https://itch.io/jam/cgd-ggj-25/results)
