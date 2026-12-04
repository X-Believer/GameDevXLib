---
title: "两个增益共用一个标签，HUD 该显示一层还是两份效果？"
subtitle: "沿新增、层数变化和移除三个回调追踪 ActiveGameplayEffectHandle。"
kind: "源码走读"
group: "GASDocumentation · Unreal Engine 5.3"
categories: ["engine","gas","source"]
sourceAuthors: ["Dan Kestranek"]
keywords: "GAS UE5.3 EffectHandle 层数 增益 GameplayEffect ASC"
status: "固定版本源码走读与控制流推演"
sources: [{"label":"新增、层数与移除广播","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L41-L74"},{"label":"监听注册与清理","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L6-L39"}]
---

## 同一个标签可以出现在两个实例上

HUD 订阅一个效果标签，例如题中的两个增益都用同一标签。样例在新增回调对资产标签和授予标签查找精确匹配，然后把层数变化监听绑到匹配效果的 `ActiveHandle`。HUD 同时收到标签和句柄，先用标签找到该类效果，再用句柄知道这次该更新哪一条。

## 用事件序列表明应该隐藏哪一行

按顺序加上 A 和 B，让 A 从一层变成两层，再移除 A。若 HUD 分行显示，此时只留 B；若显示合计，则删掉 A 这条记录后再汇总。样例在新增时固定广播层数从 0 到 1，移除时固定广播从 1 到 0，中间的实际变化才从专门的层数回调发出。因此不能用移除通知里的 1 推算 A 离场前有几层。

## 审查与运行验证分开做

结束监听时，`EndTask` 只拿成员字段里的最近一条句柄来解绑。若效果配置允许同标签的 A 和 B 同时存在，就在每次注册、解绑和回调旁打印句柄，查两个实例的监听各自去了哪里。再单独试宿主销毁，看看它怎样结束委托。以上是根据固定提交提出的运行验证办法。
