---
title: "Why Are 1,000 Mine Carts Reading the Maintenance Manual Every Frame?"
subtitle: "Use hot and cold fields to estimate how much data a single pass touches and identify the fields the update actually needs."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Data Locality, Cold-Warm Separation, Caching, Sequential Access"
status: "公开章节选段与实例推演"
sources: [{"label": "Robert Nystrom · Hot/cold splitting", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/data-locality.markdown#L614-L671"}]
---

When a mine cart rolls down the track, the game loop updates its speed and distance every single frame, whereas fields like its maintenance record index are only read when someone opens the maintenance screen. Once you scale that update loop across an entire fleet of carts, the cost of how those fields sit in memory becomes hard to ignore.

<span id="find-the-field-that-is-actually-touched-by-the-loop-on-each-frame" aria-hidden="true"></span>

## Trace the Specific Loop to Isolate Hot Fields

To illustrate hot/cold data splitting, Robert Nystrom uses the example of an AI component: when state that updates every frame is packed into the same struct as drop data used only occasionally, the memory stride of the traversal loop widens unnecessarily.

The justification for splitting a structure comes down to actual access frequency, not naming conventions. Labeling a field "configuration" or "state" does not automatically tell you whether it is cold or hot. Before refactoring any layout, you have to return to the exact loop you are optimizing and trace which fields it genuinely touches on each frame.

<span id="count-as-one-teaching-level" aria-hidden="true"></span>

## Estimate the Traversal Span Without Confusing Bytes for Speedup

To put a concrete scale on this difference, this site uses a simplified teaching model: assume a fleet of 1,000 mine carts, where each cart's speed, distance, and other hot state total 16 bytes, while cold fields such as maintenance notes occupy 48 bytes.

In a tightly packed layout that ignores alignment overhead, iterating through a mixed array spans 64,000 bytes per frame. Separating the layouts so the loop walks only the contiguous hot array drops that span to 16,000 bytes.

However, those figures only measure the span across consecutive memory addresses. On real hardware, cache line granularity, hardware prefetching, and contention from other threads all shape actual memory traffic—meaning a fourfold reduction in address span cannot be treated as proof that the program runs four times faster.

<span id="find-a-disadvantageous-scenario-for-the-splitting-solution" aria-hidden="true"></span>

## Stress-Test Against an Unfavorable Scenario

Because splitting data introduces trade-offs, you should deliberately test the layout against an unfavorable scenario. Alongside measuring normal fleet movement, benchmark a "depot overhaul" phase that specifically requires reading cold data for every cart individually.

Keep the cart count, release build configuration, and update measurement windows identical across runs, recording both the median frame times and the slower tail samples—while verifying that split indices still map accurately to the right vehicles. If normal per-frame movement saves negligible time while the overhaul phase suffers from heavy scattered memory access, you have clear grounds to reconsider your split granularity or storage order.
