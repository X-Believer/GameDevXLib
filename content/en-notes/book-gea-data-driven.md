---
title: "Does Putting Ability Numbers in a Table Make the System Reusable?"
subtitle: "Use a second dash ability to find the boundary between exposing numbers and exposing reusable behaviour."
kind: "章节研读"
group: "游戏引擎架构 · 英文第三版"
categories: ["books","engine"]
sourceAuthors: ["Jason Gregory"]
keywords: "data-driven design assets engine architecture dash behaviour reusable executor"
status: "第三版公开样章选节研读"
sources: [{"label":"Third-edition public sample · the engine reusability spectrum","url":"https://api.pageplace.de/preview/DT0400.9781351974288_A36190729/preview-9781351974288_A36190729.pdf#page=31"}]
---

A designer increases a dash from 400 to 600 and can try it after editing one record. Later the project needs a roll with its own activation rules, and that second request shows how much of the behavior the first data model can actually express.



## Use the Second Ability to Test the First

Imagine a dash record with a distance, a duration and an effects asset. Changing the distance from 400 to 600 without compiling proves the tuning path works. This dash is an exercise for the archive, where the next dash must end early when it reaches a wall. If a collision can already trigger an end behaviour chosen in data, both abilities can share an executor; if code must branch on the ability’s name, the table currently exposes only values.


<span id="what-can-the-next-designer-actually-change" aria-hidden="true"></span>

## From Capability Limits to Restrained Tooling

Gregory’s section 1.3 describes a continuum from a special-purpose program to a general engine. Compare rendering code that explicitly recognises a particular character with code that provides reusable materials and drawing capabilities. Apply that distinction to abilities: where their numbers live is the first question, and the real test is whether designers can express the next plausible request using the capabilities they have. [Third-edition sample, printed pp. 11–12](https://api.pageplace.de/preview/DT0400.9781351974288_A36190729/preview-9781351974288_A36190729.pdf#page=30)



## How Much Editor Do You Need?

Take two real pieces of content through authoring, testing and revision, then record which changes recur and which call for a different decision each time. Recurring rules make good configuration options, while explicit code can keep the rest easier to debug. In an interview, follow “we used data tables” with the files you changed to ship the second ability and the first request that required an executor change.
