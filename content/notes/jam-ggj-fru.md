---
title: "《FRU》怎样让一位玩家的身体成为另一位脚下的平台？"
subtitle: "从 Kinect 轮廓到双人过关，分析移动角色和改变地形之间的时机配合。"
kind: "Jam 作品分析"
group: "Global Game Jam 2014 · 布雷达"
year: "2014"
categories: ["jams","design"]
sourceAuthors: ["Through Games","Christian Kokott"]
keywords: "FRU Kinect 身体轮廓 遮罩 合作 平台解谜 布雷达 A MAZE Collider Award"
status: "作者材料与获奖记录对读"
sources: [{"label":"开发成员的项目档案","url":"https://kokott.art/projects-fru-release.php"},{"label":"英国国家电子游戏博物馆的双人玩法说明","url":"https://thenvm.org/games/fru/"},{"label":"A MAZE. Collider Award 历届结果","url":"https://2025.amaze-berlin.de/awards-history/"},{"label":"GGJ 作品沿革","url":"https://globalgamejam.org/ggj-success-stories"}]
---

《FRU》早期来自 2014 年 Global Game Jam，商业版使用 Xbox One 的 Kinect 深度摄像头。在博物馆展示的双人玩法里，一位玩家按手柄带着角色过关，另一位站在摄像头前改变关卡中露出的画面。两人共享同一屏幕。读这篇时可以先跟完一个起跳动作，再看玩家是怎样分工的。

## 这一次，队友要站成一条路

英国国家电子游戏博物馆描述的双人玩法中，一人操作戴着狐狸面具的女孩，另一人通过 Kinect 投射自己的身体轮廓，显现平台并创造通路。开发成员 Christian Kokott 把轮廓形容为两个世界之间的遮罩。理解这条规则，可以先想象一块本来就存在于第二层的踏板：轮廓覆盖到那里时，操作角色的人才有机会借它穿过这一段。[博物馆的玩法说明](https://thenvm.org/games/fru/) · [开发成员的制作记录](https://kokott.art/projects-fru-release.php)

## 双方为什么需要知道对方何时完成动作？

控制地形的人能看见自己的轮廓到了哪里，控制角色的人最清楚何时打算起跳。假如地形玩家刚移开手，角色玩家才落到那块位置，两人可能都理解了规则，却在时机上错开。设计类似关卡时，值得分开观察两件事：平台是否已经可用，以及另一人有没有看懂此刻就能行动。前者关系到碰撞与画面的同步，后者关系到两位玩家能否从同一屏幕读出共同的时机。

不用体感设备也能先测试沟通环节。在纸上画固定平台，拿带孔卡纸模拟轮廓，一人移动卡纸，另一人移动棋子。先允许随时移动，再约定每次落脚前停顿一拍。观察失败发生在“还没露出来”“位置已经变了”还是“以为队友已经落地”。这是本站的桌面练习。它只能检验协作信号；真实体感的识别延迟和动作范围仍需要设备测试。

练习里如果两次失败看起来一样，分开问两位参与者「你以为哪里能落脚」「你以为什么时候能跳」。第一个问题检查他们对地形的理解，第二个检查时机。对照答案后，可以先补一个平台出现时的提示，再决定是否限制遮罩移动速度。

## 原型、发行与评奖

GGJ 把原型记在 2014 年布雷达站点。开发成员记录其制作时间为 48 小时，后续 Xbox One 商业版在 2016 年发行。A MAZE. 的官方历史名单将 Through Games 的《FRU》列为 **2017 年 Collider Award** 得主。这一奖项覆盖另类控制器、互动装置等跨领域作品。[GGJ 项目记录](https://globalgamejam.org/ggj-success-stories) · [A MAZE. 奖项档案](https://2025.amaze-berlin.de/awards-history/)

