---
title: "If the artist can open the model, why does the engine need to build it again?"
subtitle: "Trace a model through editing, export and packaging in section 1.7.2. What must survive each handoff?"
kind: "章节研读"
group: "游戏引擎架构 · 英文第三版"
categories: ["books","engine"]
sourceAuthors: ["Jason Gregory"]
keywords: "asset conditioning pipeline DCC mesh cooking platform differences"
status: "第三版公开样章选节研读"
sources: [{"label":"Third-edition sample · §1.7.2 The Asset Conditioning Pipeline","url":"https://api.pageplace.de/preview/DT0400.9781351974288_A36190729/preview-9781351974288_A36190729.pdf#page=80"}]
---

A street lamp placed in an editor needs to remain adjustable so an artist can change the shade, bracket or bolts. On a phone, the game needs to draw it on time as a player walks past. Opening the source file simply shows that an authoring tool understands it. Jason Gregory describes the conversion to a form suitable for a target device as asset conditioning. Here the same lamp gives both sides of the pipeline a concrete job to do.

## Artists need the editable process. The runtime needs its result.

An authoring file may retain a node hierarchy, editing history and high-level representations that an artist can still change. In section 1.7.2, Gregory explains that a game typically consumes only a subset. The source format can also be slow to read. After export, a pipeline may combine geometry by material, split it by size or reorganise it for the target hardware. [Public sample, section 1.7.2](https://api.pageplace.de/preview/DT0400.9781351974288_A36190729/preview-9781351974288_A36190729.pdf)

## Two valid builds of the same street light

Suppose an artist delivers a street light. Designers need to change its shade colour, while the artist wants to keep the screws and supports editable. For a mobile build, test whether combining parts that never move independently reduces draw submissions. The shade still needs to be addressable after the merge. Two platforms can build different runtime models from one source file. Write down what each merge must preserve before choosing a common polygon budget.

Write a short list of what must survive the conversion. The shade changes color independently, the collision shape can stay simple around the bolts, and the build should expose the expected material slots. With those checks in place, compare the rendering submissions and packaged data. Then a smaller output can be judged against both playback cost and visual behavior.

## Did the exporter lose it, or did a platform build lose it?

Record the source asset ID, the number of parts after export and the number of material slots in the platform build. Change only the shade colour and rebuild incrementally. If the shade is already missing from the intermediate asset, inspect export. If it disappears only after merging for one platform, inspect that platform’s rules. Artists and programmers can then trace the same piece of data through the same steps.
