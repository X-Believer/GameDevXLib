---
title: "Where Do the Left and Right Sides of Subtraction Go After an Expression Becomes a Sequence of Instructions?"
subtitle: "Follow a discount calculation through a stack-based virtual machine and see where to diagnose operands popped in the wrong order."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Bytecode Stack Virtual Machine, Instructions, Operands, VM"
status: "公开章节选段与实例推演"
sources: [{"label": "Robert Nystrom · A stack machine", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/bytecode.markdown#L444-L512"}]
---

A shop system needs to apply two discounts of 3 to an item priced at 12. Once this pricing rule is compiled into bytecode, the virtual machine reads 12, 2, and 3 in order, then executes multiplication followed by subtraction. Getting 6 as the final result is straightforward arithmetic, yet the detail that keeps the calculation valid is which side of the subtraction operator receives the discount when it pops off the top of the stack.

<span id="the-subexpression-needs-to-pass-the-result-to-the-outer-layer" aria-hidden="true"></span>

## How Nested Expressions Hand Off Intermediate Results on a Value Stack

In the chapter on Bytecode, Nystrom expands nested expressions into a flat sequence of sequential instructions. Because the byte stream has no tree pointers connecting child expressions to outer layers, those instructions exchange intermediate results through a shared value stack.

During execution, constant instructions push values onto the stack in sequence, while arithmetic instructions retrieve their required parameters from the stack and push the computed results back. Although the execution order is fixed inside the byte stream, the actual dependencies between values still rely on both the compilation order and the stack popping conventions working together.

<span id="an-operation-that-does-not-satisfy-commutative-law" aria-hidden="true"></span>

## Why Non-Commutative Operations Are Needed to Catch Reversed Operands

To trace how operands move across the stack, the website walks through the store discount formula "Original price 12 minus two items at 3 each." After pushing 12, 2, and 3 in sequence, the virtual machine executes multiplication, reducing the stack from three values down to two: 12 and 6. When subtraction runs next, the first value popped off the stack—6—must be assigned as the right operand, followed by 12 as the left operand, yielding 6.

If a test suite relies only on commutative operations like addition and multiplication, a bug that reverses the left and right operands will still produce the expected numbers and pass unnoticed. Introducing a subtraction-based discount formula immediately exposes a reversed pop order, because subtracting in the wrong direction produces a negative number.

<span id="how-to-help-planners-identify-which-rules-need-to-be-changed" aria-hidden="true"></span>

## Tracking Stack Depth to Map Instruction Errors Back to Designer Rules

When bytecode grows longer, seeing a wrong number in game only reveals a symptom rather than the broken rule. To make errors actionable, we can record the position of each instruction, the depth of the input stack, and the depth of the output stack.

In teaching examples, removing the second constant from the instruction stream leaves the final subtraction instruction with only a single operand on the stack. With stack depth tracked per instruction, the loader can flag and pinpoint that exact subtraction instruction during the rule loading phase and associate it back with the original expression. An abnormal value observed after a single battle is merely a surface symptom; mapping that failure directly to "the missing right-hand side of the subtraction in the discount rule" allows designers to locate and revise the rule independently.
