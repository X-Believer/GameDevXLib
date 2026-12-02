---
title: "一次挪动两盏灯，为什么一次撤销就该把两盏都放回去？"
subtitle: "从 Shuyang 的 UE 5.3 批量变换工具读出操作语义，再在编辑器里记录一次移动、撤销与重做的坐标。"
group: "UE 编辑器工具"
kind: "源码走读"
categories: ["engine","source"]
keywords: ["ExtendEditor","Editor Utility Widget","编辑器扩展","批量编辑","撤销","重做","事务","FScopedTransaction","UObject::Modify","根组件","变换","Ctrl+Z"]
sourceAuthors: ["Shuyang Xing","Epic Games"]
status: "源码与编辑器实测"
sources:
  - label: "Shuyang Xing · QuickActorActionsWidget.cpp · 固定提交"
    url: "https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/ActorAction/QuickActorActionsWidget.cpp#L110"
  - label: "Epic · UE 5.3 ScopedEditorTransaction"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/ScopedEditorTransaction?application_version=5.3"
  - label: "Epic · UObject::Modify"
    url: "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/CoreUObject/UObject/Modify"
  - label: "Epic · FScopedTransaction"
    url: "https://dev.epicgames.com/documentation/unreal-engine/API/Editor/UnrealEd/FScopedTransaction"
related: ["shuyang-projects","looman-framework-lifetime"]
---

关卡设计师选中两盏灯，按一次批量偏移。结果破坏了原本的构图，于是他按一次 Ctrl+Z。他需要两盏灯同时回到操作前的位置。要满足这个预期，先要说清楚按钮究竟改了什么，再决定这次操作怎样进入编辑器的撤销历史。

## 源码里的一次点击做了什么

在 Shuyang 的 UE 5.3 学习工程里，`UQuickActorActionsWidget::RandomizeActorTransform` 先检查是否开启了某个变换选项，再向 Editor Actor Subsystem 取得选中对象。它逐个读取 Actor，跳过空指针，按启用的选项写入旋转、缩放与位置。[工具实现，第 110 行起](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/ActorAction/QuickActorActionsWidget.cpp#L110)

| 选项 | 实际写入 | 给使用者的含义 |
| --- | --- | --- |
| Yaw、Pitch、Roll | 每个启用的轴各采样一次，在当时读回的角度上相加 | 轴可单独启用，调整会受物件原本朝向影响 |
| 缩放 | 采样一个值，把三个轴都设成这个值 | 原比例为 (2, 1, 1) 的物件若抽到 0.5，结果为 (0.5, 0.5, 0.5) |
| 偏移 | 世界坐标的 X、Y 各取一个随机值，Z 明确填 0 | 头文件的上下限都是三维向量。即使把两个 Z 都设为 50，这条路径也不会抬高物件 |

这里有个适合面试的追问。假如美术把模型沿 X 拉长来适配门框，再执行“随机缩放”，他会希望留下什么？面试时可以先复述现有行为，再讨论另一种规格——用同一个系数乘原有三个轴，保留长宽比例。评估任一设计，都可以用上表的输入在 Details 面板核对结果。[缩放与位移实现](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Private/ActorAction/QuickActorActionsWidget.cpp#L162) · [偏移范围声明](https://github.com/X-Believer/Learning_ExtendEditor/blob/fcda5a998cdb57b9c4b4ddce1c45dcaac461af5a/Plugins/SuperManager/Source/SuperManager/Public/ActorAction/QuickActorActionsWidget.h#L99)

## 一次批量操作怎样进入撤销历史

该 C++ 函数体没有显式建立编辑器事务。想判断某个实际按钮能否正确撤销，还要核对按钮的外围调用和参与修改的对象。Epic 的 C++ `FScopedTransaction` 用作用域确定一次编辑器操作的起止；Python 的对应类型在进入和退出 `with` 块时建立、结束事务。`UObject::Modify` 让符合条件的对象在被改动前记录状态。对本例中的点光源，位置写在根组件所表示的变换上。[FScopedTransaction](https://dev.epicgames.com/documentation/unreal-engine/API/Editor/UnrealEd/FScopedTransaction) · [UObject::Modify](https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/CoreUObject/UObject/Modify) · [UE 5.3 的 Python 作用域](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/ScopedEditorTransaction?application_version=5.3)

下面是本站验证脚本的操作部分。`actors` 是同一张临时关卡里的两盏点光源。用固定的 20 厘米替代随机数，可以直接比较每次读回的坐标。它演示的是独立编辑器事务，学习仓库中原控件的执行路径见上节。

```python
with unreal.ScopedEditorTransaction("Move two lights"):
    for actor in actors:  # 循环放在事务里面，两盏灯共享一次撤销。
        root = actor.get_editor_property("root_component")
        actor.modify()
        root.modify()     # 在位置写入之前记录组件状态。
        p = actor.get_actor_location()
        actor.set_actor_location(unreal.Vector(p.x, p.y + 20, p.z), False, False)
```

## 在 UE 5.3.2 中读回四次位置

在空白实验工程里生成两盏点光源，运行以上操作。退出作用域后分别执行一次编辑器命令 `TRANSACTION UNDO` 和 `TRANSACTION REDO`，每一步都重新调用 `get_actor_location()`。下面是实际返回的世界坐标，单位为厘米。

| 时刻 | 灯 A | 灯 B |
| --- | --- | --- |
| 操作以前 | (0, 0, 40) | (120, 30, 40) |
| 向世界 Y 移动 20 | (0, 20, 40) | (120, 50, 40) |
| 撤销一次 | (0, 0, 40) | (120, 30, 40) |
| 重做一次 | (0, 20, 40) | (120, 50, 40) |

这个实验验证了两件事：一次撤销恢复两个对象各自的起点，一次重做恢复两个对象各自的终点。把同样的测试用于随机工具时，先把第一次采样后的变换保存下来，再逐对象比较重做结果。重新抽取随机数，即便仍落在合法范围，也可能破坏设计师刚刚挑中的构图。

**可以继续追问。** 两盏灯如果分别挂在带旋转的父对象下，规格里的“向右挪”指的是世界右方、各自父对象的右方，还是本地右方？先固定其中一种，再选一个已旋转 90 度的父对象，记录子物件操作前后的世界与相对坐标。这会把变换空间选错与撤销记录出错分成两个可独立复现的问题。
