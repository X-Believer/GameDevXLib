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

玩家在界面里切换菜单选项，光标理应干脆地轻响一声。但如果这行播音代码恰好触发了从磁盘加载音效资源，整个操作响应就可能跟着卡顿一下。这正是 Bob Nystrom 在《Game Programming Patterns》里挑选音频系统作为事件队列入门案例的起点。引入事件队列解耦之后，菜单逻辑不用等播放完成就能立刻返回，但一个直觉之外的副作用随之出现：音响系统在后台处理队列的速度越快，连续发出的两次同类请求反而越容易真正响出两声；反而是消费得越晚，它们越有机会被合并成一次播放。[作者提出的三个问题](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#say-what) · [原文合并小节](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#aggregating-requests)

本文的分析建立在阅读作者仓库中排印版完整章节（涵盖设计意图、演进动机、对象所有权及延伸阅读）并对照同一提交下 C++ 源码的基础上。下文将直接沿用原书的数据字段与控制流来拆解这一机制，并在文末给出一个结合本站自定拒收策略的可运行容量试验。[作者书稿](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown) · [作者代码](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h)


## 菜单交出去的究竟是什么？

在最初的同步方案里，播放调用必须当场接收音效 ID 和音量，接着完成资源加载、寻找空闲声道并启动硬件播放。改用异步队列后，`playSound()` 的职责被大幅收窄，它仅仅把这两个数值打包写进一条名为 `PlayMessage` 的待处理记录，随后便直接返回；音频系统则等到稍后执行 `update()` 时，再凭记录里的 ID 去检索资源并分配声道。对玩法层而言，函数返回只代表“播放请求已经提交”，唯有消费端才掌握何时具备实际的执行条件，而这也顺带让“同一批队列里还有哪些声音正在排队”成了一个可以在运行期直接查询的问题。[请求记录与更新](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#sample-code) · [从队首选择声道](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L245-L257)

值得注意的是，`PlayMessage` 里的这两个字段既不包含完整的波形数据，也没有记录发声体的空间坐标或指向场景对象的引用。对于无方位的界面菜单提示，只有 ID 和音量已经完全够用。但如果换一个更复杂的场景：假设展厅里有一口钟敲响后，承载它的展台随即开始移动，而音响系统直到下一帧才从队列取出这条消息。此时设计师必须做出明确取舍：若希望声音留在敲钟瞬间的原位响起，就得在入队当下把当时的坐标一并复制进去；若希望声音跟随移动中的展台走，消息里就必须携带能够重新定位目标的标识，同时还要预先约定好“万一钟在播放前被销毁该如何处理”。这两种表现各有道理，单靠一条通用的“播放声音”消息无法替团队自动做决定。原书正是通过“世界状态在事件处理前已经发生变化”的案例来剖析这一矛盾，而这里的展厅铜钟则是本站为方便理解所设的类比。[世界状态可能改变](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#the-state-of-the-world-can-change-under-you) · [消息的生命周期](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#what-is-the-lifetime-of-the-objects-in-the-queue)


## 不要把最后一个空格算成容量

为了避免整批搬运数据的开销，作者先用普通数组暂存批量请求，随后将其改造成支持逐条取出的环形缓冲区。在这个结构中，`head` 指针始终指向当前最老的那条待播请求，`tail` 指针则指向下一次写入的空位。当 `head` 与 `tail` 相等时，队列被约定为空状态；而如果把写指针向前推进一格就会撞上读指针，队列便判定为已满。源文件这一版的底层数组一共开了 16 个槽位，按照这套判满规则，它实际最多只能容纳 15 条待播请求，必须留出一个空格来区分“全空”与“全满”。[环形缓冲说明](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#a-ring-buffer) · [容量、指针及满队列断言](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L225-L241)

在实际运行中，“队列已满”和“没有可用声道”是发生在两端的不同状况。前者出现在生产端，原书示例代码通过断言直接检查容量边界，并在正文中提到工程上可以按需扩容，但并未针对发布版本给出具体的拒收、覆盖或重试策略。后者则发生在消费端：当音频系统取出请求却发现硬件上没有空声道时，它会直接中止本次处理并返回，同时把读指针留在原地不动。这意味着这条最老的未播请求会一直挡在队列最前面，阻塞后续所有请求。因此，架构上向玩法程序员承诺“入队成功”时，绝不能顺带让人误以为声音已经播了出去。[扩容讨论](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#a-ring-buffer) · [检查声道后何时推进 head](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L245-L257)


## “重复”由哪个时间窗口决定？

回到开头那个“响一次还是响两次”的问题，原书给出的合并条件非常直接：只要队列里已经躺着一条相同 `SoundId` 的待播请求，就算重复。每当新请求到来，生产端就会扫描当前尚未被取走的排队项目；一旦命中同 ID，它不会追加新条目，而是把已有条目的音量更新为新旧两次请求中的较大值，同时保持该条目在队列里的原始排队位置不变。这套策略确保了先发出的弱提示能被紧随其后的强提示抬高音量，而稍后再来的弱提示也不会把已经抬高的音量压下去。反之，只要先前的请求已经被消费端取走，哪怕下一毫秒又来一个相同 ID，在队列看来也是一条全新的独立项目。由此可见，决定两次请求是否算“重复”的时间窗口，完全取决于消费端的推进进度，它未必刚好对齐一个游戏帧的时长。[作者对合并窗口的说明](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#aggregating-requests)

不过在翻阅配套源码时，有一个极易踩坑的实现细节值得核对。原书正文明确写明合并时应当取两次音量的较大值，但配套头文件为了演示片段而写的辅助函数 `max(a, b)` 却只直接返回了第一个参数，并且把“未命中同类项时如何入队”的逻辑用注释一笔带过了。如果读者直接把这份教学片段当成完整生产代码照搬，就会导致后来一个较轻的提示反而覆盖掉前面较响的请求。为了准确验证原书正文描述的合并语义，下文的可复算试验采用了 Python 内置的真实 `max` 函数。[示例桩与省略处](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L286-L305)


## 可复算的小试验：同一串请求，两次消费时机

为了把现象压缩到肉眼一眼能看清的规模，我们把环形数组缩小到只有 3 个槽位，按留一格判满的规则，队列里最多同时允许 2 条请求等待。试验中的音量简化为仅供大小比较的整数，同时本站为满载状态补充了一条明确的处理政策：新请求到达时，若队列中已有同 ID 待播则照常原位合并；若队列已满且来的是新 ID，则直接拒收并记录下来。为方便阅读，下面使用 Python 3.7 及以上版本默认保留插入顺序的字典来模拟排队状态，整个脚本只关注入队顺序与容量边界。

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

对比仅改变消费时机后的两组输出结果：

| 消费时机 | 最终依次播放 | 被拒收 |
| --- | --- | --- |
| `simulate(False)`，收齐五条再播 | 钟 9、门 2 | 灯 |
| `simulate(True)`，先播掉第一声钟，再收其余请求 | 钟 4、门 2、钟 9 | 灯 |

观察第一轮运行：当第三条请求 ("钟", 9) 到达时，队列里已经装了“钟”和“门”两项，处于满载状态；但由于“钟”仍在等待队列中，它成功触发了原位合并，音量从 4 提升到 9，后续的 ("钟", 3) 也被一并吸收，只有新来的“灯”因没有空位遭到拒收。再看第二轮：由于消费端在第一条请求刚入队后就立刻取走并播出了 ("钟", 4)，队列随即腾出空位，“门”先占住了第一格，等后面那条 ("钟", 9) 再来时，前一声钟早已不在队列里，它只能作为一条新事件老老实实排到“门”的后面，最终让“钟”前后响了两次。如果项目需求明确要求“两次独立操作必须各自给出一次完整的听觉反馈”，开发者就必须从源头重新定义哪些事件允许合并，单纯把缓冲区容量调大并不能改变合并机制本身的语义。

如果要在 Unreal Engine 里复现并观察这一过程，可以先在同一个游戏线程的两个显式阶段里依次喂入这五条测试输入，并分别打点记录每条请求入队、合并、拒收与实际播放的时间戳。一旦后续引入独立的工作线程来消费音频队列，就必须额外解决多线程并发访问的同步保护问题——原书在这一章里仅讨论了线程间安全交接所需满足的前提条件。顺带一提，若将此处的思路与《Knockout City》的架构实践作个对照，McEvoy 关注的是在同一个事件推进周期内，谁能够看见跨组件待提交的写入状态；而 Nystrom 在这里解决的则是消费服务稍后究竟要取走哪些请求，以及在被取走之前，哪些连续请求应当被算作同一件事。[原书的线程交接讨论](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#spanning-threads) · [站内《Knockout City》精读](/notes/gdc-2022-knockout-city/)
