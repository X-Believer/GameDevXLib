---
title: "音量已经恢复默认，为什么“重置”按钮还可能亮着？"
subtitle: "用项目真实的 0–1 滑杆和 0–2 音量范围，复算默认值比较。"
kind: "课程对读"
group: "FrontendUI · 音频设置"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "Scalar Slider Range 音量 默认值 百分比 单位 回归"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"总音量范围和默认配置","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/OptionsDataRegistry.cpp#L134-L150"},{"label":"读写两个方向的范围映射","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Scalar.cpp#L22-L48"},{"label":"重置判断与实际写入","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Scalar.cpp#L50-L72"},{"label":"Vince Petrelli · 课程公开目录","url":"https://www.udemy.com/course/ureal-engine-5-cpp-advanced-frontend-ui-programming/"}]
---

滑杆停在中点，配置文件里的数值恰好是 1。这两个读数可以同时正确。项目给总音量设置了 0–1 的显示范围、0–2 的输出范围，默认字符串是 1。因此“恢复默认”应将滑杆送回中点。[总音量范围和默认配置](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/OptionsDataRegistry.cpp#L134-L150)

## 顺着单位追一个条件分支

读取配置时，数据对象把输出值映射为显示值；拖动时，反向映射再调用 setter。这两个方向使用带夹取的映射。问题出现在重置资格检查：它把已映射的当前显示值，与默认字符串直接转出的数比较。随后执行重置时，setter 接收的却是原样的默认字符串。两个步骤各自看起来都合理，连接起来就会出现单位不一致。[读写两个方向的范围映射](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Scalar.cpp#L22-L48) [重置判断与实际写入](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Widgets/Options/DataObjects/ListDataObject_Scalar.cpp#L50-L72)

## 一个可以复算的反例

下面是独立运行的 Python 数值模型，直接采用这一项设置的范围。它只验证比较式，没有启动 UE。

```python
stored = 1.0                         # 配置中已是默认输出值
slider = min(max(stored / 2, 0), 1)   # 把输出换算到滑杆空间
print(slider, abs(slider - 1.0) > 0.01)
# 0.5 True：按钮资格判断仍认为存在偏差
```

若把滑杆推到最右，输出变成 2，显示值反而与默认字符串中的 1 相等。修正时可选一种统一单位：用未经显示映射的输出值与默认输出值比较，或先把两者都映射为滑杆位置。将“当前等于默认”和“当前位置恰好等于默认数字”分别作为测试，更容易拦下这类缺陷。

## 对读位置

英文字幕定位到第 06 章第 008 节 02:41 的标量数据对象、第 013 节 03:16 的滑杆写入。源码链接固定在 Shuyang Xing 的个人学习提交 26541ff。
