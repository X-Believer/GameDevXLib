---
title: What should count as a correct meal for a robot?
subtitle: A mathematical assembly line lets players build their own solution and asks designers to distinguish the expected output from a reference layout.
kind: Jam 作品分析
group: GMTK 2025 · Mark’s Favourites
year: '2025'
categories:
- jams
- design
sourceAuthors:
- Q34
keywords: arithmetic puzzles, equivalent solutions, processing nodes, output validation
status: 评委入选记录与作者说明对读
sources:
- label: Cooking (by the) Numbers · creator’s game page
  url: https://q34dev.itch.io/cooking-by-the-numbers
- label: GMTK 2025 · official category results
  url: https://itch.io/jam/gmtk-2025/results
---

## The robot orders a result

The creator turns numbers into ingredients. A starting value passes through nodes that apply mathematical operations, and the robot receives a target number. Players build the connections themselves. The game explicitly allows multiple solutions. A validator that recognizes only the example layout can reject a valid answer. A validator satisfied with one lucky constant can also miss the intended lesson. [Creator’s game page](https://q34dev.itch.io/cooking-by-the-numbers)

## Does it work for one input or for a family of inputs?

In this archive exercise, start at 2 and aim for 6. Multiplying by three and adding four both work. If the task is to make one dish from limited nodes, accept both. If the task is to build a machine that triples any order, try 3. One machine outputs 9, the other 7. Let the wording of the task define success, then choose test inputs that check it.

## Can players inspect an intermediate result?

In your prototype, stop a number in transit. Ask what just happened to it and what happens next. If players must mentally rerun the entire line from the beginning, try showing the latest value on each connection. Test the feedback too. Putting every answer on the diagram might encourage blind adjustment until the output happens to match.

*Cooking (by the) Numbers* was one of several Mark’s Favourites in 2025. The mechanics follow the creator’s description. [Organizer’s results](https://itch.io/jam/gmtk-2025/results)
