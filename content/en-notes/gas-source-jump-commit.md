---
title: "The ability has ended. Why does the debugger still reach Jump?"
subtitle: "Please compare with the example of NonInstanced to distinguish between the skill lifecycle and C++ control flow."
kind: "源码走读"
group: "GASDocumentation · Unreal Engine 5.3"
categories: ["engine", "gas", "source"]
sourceAuthors: ["Dan Kestranek"]
keywords: "GAS UE5.3 CommitAbility EndAbility NonInstanced Jump"
status: "固定版本源码走读与控制流推演"
sources: [{"label": "Jumping Strategies and Activation Paths", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L8-L39"}]
---

After you press Jump, put one breakpoint in the failed `CommitAbility` branch and one before `Jump()`. The first tells you the commit failed. The second checks whether execution continues. Both breakpoints can fire in this sample, and the explanation is in the lines that follow `EndAbility`.

## Read down from a failed commit

The sample constructor sets the jump to `NonInstanced`. On activation, the code checks authority or a prediction key before calling `CommitAbility`. When the commit fails, it calls `EndAbility`. The character cast and `Jump()` still sit in that same outer branch. Control reaches the cast unless the failure path returns.

## Marking beside the two return points

The following is a simplified outline based on the original project flow, with parameters and role transitions omitted. Whether the last line will execute can be determined by simply looking at the indentation.

```cpp
if (!CommitAbility(/* arguments for the current activation */)) {
    EndAbility(/* end this activation */);
    // There is no return here, so execution can still reach the following call.
}
Character->Jump();
```

Record activation and commit as two separate observations. When activation succeeds and commit fails, check whether control still reaches `Jump()`. Leaving the ground also depends on the character’s movement state, so the breakpoint establishes whether the request went through. This is a source trace. Runtime verification belongs in the relevant play mode.

## How to answer interview follow-up questions

If the design requires action requests only for successfully submitted jumps, the minimum modification is to return after the failed path ends. Then, cover three scenarios: successful submission, failed submission, and correction of existing predictions. Record the number of action requests and lifecycle callbacks. First, verify the game rules, and then consider whether network predictions need adjustment; both issues may appear as a single redundant jump on the screen.
