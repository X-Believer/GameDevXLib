---
title: "How much detail does a Strange Horticulture illustration need for players to identify a plant?"
subtitle: "Programmer Rob Donkin and illustrator John Donkin repeatedly adjusted the shapes of leaves, flowers, and text descriptions, enabling players to distinguish between candidate plants on the shelves."
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2022"
categories: ["industry", "design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Rob Donkin"]
keywords: "Strange Horticulture, Bad Viking, plant identification, field guide, clues, puzzles, observation"
status: "IGF 系列原创访谈专题研读 · 鉴别、图鉴与细察工具"
sources: [{"label": "Rob Donkin · identification system / encyclopedia and clue systems", "url": "https://www.gamedeveloper.com/design/finding-right-plant-job-strange-horticulture", "interview": {"format": "Public Interview Text", "guest": "Rob Donkin"}}]
---

## A real-life encyclopedia could be extremely useful if placed on a small shelf.

You work in a shop that sells unusual plants. When a customer describes a need, pick up candidates from the shelf and compare their leaf edges, flowers or other features with the guidebook. If both plants have curled leaves and the entry only sketches one flower, that flower can help you rule out the competing candidate.

In identifying plants in the wild, there are many candidate species, so reference books need to provide sufficient illustrations and descriptions. Rob Donkin points out that there are few candidates on game shelves. If every entry had a full description of the appearance, the task would simply boil down to finding an identical image. The team varies the effective features across different questions: sometimes it relies on sketches, sometimes on text describing leaf curling, and sometimes it requires careful observation of odors and textures. [Plant Identification and Illustrated Catalog Design Q&A](https://www.gamedeveloper.com/design/finding-right-plant-job-strange-horticulture)

## Valid leads should be considered alongside other candidates.

The developers drew the plants and the small sketches, wrote the guide entries, then tried them together on the shelf. They might make two leaves look closer and move the guide’s illustration to the flowers, giving the player a different feature to check. Changing the most plausible alternative can affect the puzzle as much as redrawing the requested plant. Outside feedback also helped the developers, who differ in color perception, spot mismatches between descriptions and art. [Rob Donkin Discusses Specific Work Returns](https://www.gamedeveloper.com/design/finding-right-plant-job-strange-horticulture)

## Provide reasons for excluding each identification

Create four fictional plants, write a customer request, and ask players to explain why they chose this plant over the most similar alternative. In the second round, keep the mystery intact and only exchange the parts of the two sketches that remain. If the choice rate remains unchanged, but players have shifted from identifying the plant to using two clues to eliminate options, it indicates that this iteration has indeed changed their way of thinking. Then, convert the image to grayscale and check if there are any other possible descriptions for the key differences.
