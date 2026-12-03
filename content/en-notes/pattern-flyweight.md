---
title: "Which parts of a forest can six thousand trees share?"
subtitle: "Distribute the materials, models, and the positions of each tree to different locations. First, calculate the memory requirements, and then discuss the rendering overhead."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Flyweight Instantiation Memory Shared Data Rendering Forest"
status: "公开书稿选节与实例推演"
sources: [{"label": "Original Author's Manuscripts · A Thousand Instances and The Flyweight Pattern", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/flyweight.markdown#L99-L158"}]
---

## Two trees look the same, but their positions are different.

Nystrom explains the shared models, textures, and other intrinsic data using trees, while preserving each tree's unique external state. The sharing is based on the premise that the same data cannot be arbitrarily written into a new state that belongs only to a single tree. For example, if one tree is made to shine when selected, and if the material parameters being modified are shared among all instances, the entire forest may shine together. [Corresponding Sections of the Manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/flyweight.markdown#L99-L158)

## First, calculate the memory account clearly.

Using a simplified calculation, six thousand pieces of data, each measuring 1280 bytes, would require 7,680,000 bytes. If the 1280-byte content is stored only once per instance, an additional 24 bytes are needed for each instance, totaling 145,280 bytes. This result does not include overheads such as containers, alignment, texture compression, or graphics card drivers. It serves merely to illustrate the savings achieved by eliminating duplicate content. When publishing data, it is necessary to recalculate using actual assets.

## Why can't we simply announce an increase in frame rate even if it saves memory?

If each tree is drawn separately, the shared grid may not reduce the number of drawing calls. During verification, it is possible to record two sets of data: resource usage and number of instances, as well as the number of drawing submissions and the cost of instance updates. By changing the color of one tree and then verifying that the other trees remain unchanged, it is also possible to check the ownership of instance data. This approach allows for testing both cases where sharing is insufficient and cases where sharing is excessive.
