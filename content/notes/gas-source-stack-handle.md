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

样例接收一个效果标签，在新增回调中检查资产标签与授予标签是否精确匹配；匹配后给具体的 ActiveHandle 注册层数变化监听。对外广播同时带标签和句柄。标签回答「这是哪类效果」，句柄回答「这次变化属于哪一个活动实例」，两者共同决定 UI 的解释方式。

## 用事件序列表明应该隐藏哪一行

本站的教学序列是实例 A 新增、B 新增、A 层数变成二、A 被移除。若产品希望分实例显示，最后应只剩 B；若希望显示合计，则应先删除 A 的计数再汇总其余实例。样例的新增广播固定给出新旧层数 1、0，移除给出 0、1，真实层数变更则由专门的回调透传。将「移除广播里的旧值」直接当作合计中要减的量，可能无法反映 A 的最近层数。

## 审查与运行验证分开做

这份实现把最近一次新增的句柄保存到一个成员字段，EndTask 通过它解绑定具体实例的层数事件。用两个同标签句柄时，应逐一检查注册和解注册是否对称，以及宿主销毁对委托生命周期有什么影响。可以给监听开始、结束及各次回调打印句柄，先确认实际效果的堆叠策略是否会产生两个实例，再检查台账。本文分析固定提交的代码，没有把这一推演写成已复现的 UE 故障。
