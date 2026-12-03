---
title: "表达式写成一串指令之后，减号的左右两边去哪了？"
subtitle: "用一个折扣表达式走读栈式虚拟机的求值顺序，并给错误指令留出诊断位置。"
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books","engine","source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Bytecode 栈式虚拟机 指令 操作数 VM"
status: "公开章节选段与实例推演"
sources: [{"label":"Robert Nystrom · A stack machine","url":"https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/bytecode.markdown#L444-L512"}]
---

## 子表达式要把结果传给外层

Nystrom 在 Bytecode 一章把嵌套表达式展开成顺序指令；指令通过一段值栈交换中间结果。常量指令把值压栈，运算指令取出参数，再把结果放回。顺序写在字节流里，值之间的依赖却要由编译顺序和弹栈约定共同维护。

## 带上一种不满足交换律的运算

本站用商店优惠「原价 12 减去两份各 3 的折扣」推演。依次压入 12、2、3，相乘后栈从三个值变成两个值 12 和 6。减法先取出的 6 是右操作数，再取出的 12 是左操作数，最终得到 6。只拿加法和乘法做测试，会让反写操作数的错误悄悄通过；换成折扣式便很容易发现负数。

## 让策划能找到哪条规则需要改

对每条指令记录指令位置、输入栈深和输出栈深。在教学示例中，把第二个常量删掉，会让最后一条减法只剩一个操作数。可以在规则载入阶段直接定位这条指令，并把它关联回原始表达式。单次进入战斗后数值异常只是症状；能把它映射到「折扣规则的减法右项缺失」，才方便设计者独立修订。
