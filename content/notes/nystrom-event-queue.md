---
title: "同一声提示，为什么队列读得越快反而会响两次？"
subtitle: "读 Bob Nystrom 的《Event Queue》，逐步核对播放请求的生命周期、满队列处理，以及一次容易被当成“同一帧去重”的合并。"
kind: "文章精读"
group: "游戏架构"
year: "2014"
categories: ["engine","authors"]
keywords: ["Bob Nystrom","Robert Nystrom","Game Programming Patterns","Event Queue","事件队列","音频请求","环形缓冲区","ring buffer","SoundId","消息合并","背压","游戏循环"]
sourceAuthors: ["Bob Nystrom"]
status: "原文精读"
sources:
  - label: "Bob Nystrom · Event Queue · 作者公开书稿"
    url: "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown"
  - label: "作者的 C++ 教学代码 · 环形缓冲与合并示例"
    url: "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L212-L321"
related: ["gdc-2022-knockout-city","audio-quarles-ducking","ue-gameplay-timer-cadence"]
---

玩家切换菜单，界面理应轻响一声。若这行调用恰好触发从磁盘载入音效，光标也可能跟着卡住。这是 Bob Nystrom 在《Game Programming Patterns》里选择音频作为事件队列案例的起点。换成队列之后，菜单能先返回。但另一件事变得微妙：音响系统越晚处理两次请求，它们反而越有机会被合成一次。[作者提出的三个问题](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#say-what) · [原文合并小节](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#aggregating-requests)

**阅读依据**　已读完作者仓库中包含示例代码的排印版整章，从意图、动机到对象所有权与延伸阅读，并对照同一提交的 C++ 源文件。下面用原书的字段和控制流解释设计，末尾可运行的容量试验采用本站自定的拒收政策。[作者书稿](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown) · [作者代码](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h)

## 菜单交出去的究竟是什么？

书中的同步实现接收音效 ID 和音量，加载音效资源，寻找可用声道，再启动播放。改造后的 `playSound()` 将两个**值**写入待处理记录 `PlayMessage`。音频系统稍后在 `update()` 使用记录中的 ID 查资源、找声道。当调用返回时，玩法层只知道自己提出了请求。只有消费端掌握何时有条件执行。这样也让“同一批里还有哪些声音待播”变成一个能回答的问题。[请求记录与更新](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#sample-code) · [从队首选择声道](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L245-L257)

这两个字段没有保存整段波形、发声者的位置或指向场景对象的引用。对于菜单提示，ID 和音量已经够用。设想另一个需求：展厅里的钟敲响后，展台会移动，音响系统下一帧才处理它。如果要在敲钟的原位置播放，就在入队时复制当时的坐标。如果声音理应跟着移动的钟走，则携带可再次查找的标识，并约定钟消失后怎么办。两种行为都合理，单靠一个通用的“播放声音”消息无法替设计者挑选。书中用世界在事件处理前已变化的例子说明这个问题，钟是本站的类比。[世界状态可能改变](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#the-state-of-the-world-can-change-under-you) · [消息的生命周期](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#what-is-the-lifetime-of-the-objects-in-the-queue)

## 不要把最后一个空格算成容量

作者先用数组暂存整批请求，随后改成能逐条取出的环形缓冲。`head` 指向最老的请求，`tail` 指向下一次写入位置。两者相等被约定为空。如果推进一次写指针就会碰上读指针，则当前已满。源文件这一版的数组有 16 格，按该判定最多容纳 **15 条待播请求**。[环形缓冲说明](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#a-ring-buffer) · [容量、指针及满队列断言](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L225-L241)

满队列和没有声道是两种情况。前者发生在生产端，书中用断言检查边界，另提到需要时可扩容，未给出演示代码在发布版本中的拒收、覆盖或重试政策。后者发生在消费端，发现没有空声道便返回，读指针还留在原处。这条最老请求会挡在后续请求前面。向玩法程序员承诺“入队成功”时，不能顺带承诺它已经播出。[扩容讨论](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#a-ring-buffer) · [检查声道后何时推进 head](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L245-L257)

## “重复”由哪个时间窗口决定？

书中的合并条件是 **相同 SoundId 已经在等待队列里**。生产端扫描仍待处理的项目，命中时把已有音量更新为两次请求的较大值，保留这一项原来的位置。这样先来的弱提示可以被后来的强提示抬高，稍后再来的弱提示也不会把它压低。若先来的请求已被取走，下一次同 ID 就是新项目。决定边界的是消费进度，未必恰好是一个游戏帧。[作者对合并窗口的说明](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#aggregating-requests)

这里有个读示例代码时值得核对的细节。书稿明确说明取较大值。配套头文件里用于展示片段的 `max(a, b)` 却只返回第一个参数，而且“没有命中时如何入队”用注释代替。直接把这份教学片段当成完整实现，会让后来一个较轻的提示覆盖较响的请求。下面的试验使用 Python 的实际 `max` 来验证书中描述的语义。[示例桩与省略处](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L286-L305)

## 可复算的小试验：同一串请求，两次消费时机

把环形数组缩成三格，因此最多等待两项。音量是只用于比较的整数。本站给满载情形定一条明确政策：如果同 ID 仍待播，照常合并。如果已满且来了新 ID，就拒收并记下它。为便于阅读，下面用 Python 3.7 及以上保留插入顺序的字典表示待播项目。试验只模拟顺序和容量。

```python
def simulate(play_first):
    pending = {}
    played, refused = [], []
    requests = [("钟", 4), ("门", 2), ("钟", 9), ("钟", 3), ("灯", 7)]

    for i, (sound, volume) in enumerate(requests):
        if sound in pending:  # 更新待播项，保留原有顺序
            pending[sound] = max(pending[sound], volume)
        elif len(pending) < 2:
            pending[sound] = volume
        else:
            refused.append(sound)  # 本站试验的满载政策

        if i == 0 and play_first:  # 唯一改变的条件
            played.append((sound, pending.pop(sound)))

    return played + list(pending.items()), refused
```

| 消费时机 | 最终依次播放 | 被拒收 |
| --- | --- | --- |
| `simulate(False)`，收齐五条再播 | 钟 9、门 2 | 灯 |
| `simulate(True)`，先播掉第一声钟，再收其余请求 | 钟 4、门 2、钟 9 | 灯 |

第一轮第三条请求到达时队列已经满了，但钟仍待播，能够原位从 4 提升到 9。第二轮第一声钟已经播完，门先占了一格，后来那声钟只能排到门后面。若项目要求“两次独立操作必须各有一次听觉反馈”，就要重新定义哪些事件允许合并。仅换一个更大的缓冲区，改变不了合并的意义。

在 UE 里复现时，可以先在同一个游戏线程的两个显式阶段运行这五条输入，分别记下请求、合并、拒收和播放的时刻。引入工作线程后，还要单独解决并发保护。作者在该章只讨论了线程间交接需要的条件。与《Knockout City》对照，McEvoy 关心同一事件内谁能看见跨组件待提交的写入。Nystrom 这里决定的是服务稍后取走哪些请求，以及取走前哪些请求算同一件事。[原书的线程交接讨论](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#spanning-threads) · [站内《Knockout City》精读](/notes/gdc-2022-knockout-city/)
