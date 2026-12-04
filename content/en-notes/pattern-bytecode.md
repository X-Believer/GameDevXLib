---
title: "Where do the operands of a subtraction go when an expression becomes bytecode?"
subtitle: "Follow a discount calculation through a stack-based virtual machine and see where to diagnose operands popped in the wrong order."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Bytecode Stack Virtual Machine, Instructions, Operands, VM"
status: "公开章节选段与实例推演"
sources: [{"label": "Robert Nystrom · A stack machine", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/bytecode.markdown#L444-L512"}]
---

A shop applies two discounts of three to an item priced at twelve. After compilation the virtual machine reads 12, 2 and 3, then multiplies and subtracts. The arithmetic is straightforward. The part to trace is which side of the subtraction receives the discount when it comes off the stack.

## The subexpression needs to pass the result to the outer layer.

In the chapter on Bytecode, Nystrom expands nested expressions into sequential instructions. These instructions exchange intermediate results through a value stack. Constant instructions push values onto the stack, while arithmetic instructions retrieve parameters and then return the results. The sequence is written in the byte stream, but the dependencies between values are maintained by the compilation order and stack popping conventions.

## An operation that does not satisfy commutative law

The website uses a store discount formula "Original price 12 minus two items at 3 each" for calculation. By inputting 12, 2, and 3 in sequence, the result is multiplied, and the stack changes from three values to two values: 12 and 6. In subtraction, the first value 6 is taken as the right operand, followed by the second value 12 as the left operand, resulting in 6. Testing only with addition and multiplication allows errors in reversing the operands to pass unnoticed; however, with a discount formula, negative numbers are easily detected.

## How to help planners identify which rules need to be changed

Record the position of each instruction, the depth of the input stack, and the depth of the output stack. In teaching examples, removing the second constant will leave only one operand in the final subtraction operation. This instruction can be directly located during the rule loading phase and associated back with the original expression. An abnormal value after a single battle is just a symptom; it is more convenient for designers to map this to "the missing right-hand side of the subtraction in the discount rule" so that it can be independently revised.
