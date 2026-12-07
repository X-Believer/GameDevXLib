---
title: "How Detailed Should Strange Horticulture’s Guidebook Be for Plant Identification?"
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

Working in a shop that sells unusual plants, you have to track down specific botanicals based on a customer's request. The process requires picking up several candidates from the shelf and cross-referencing their leaf edges, flowers, or other observable traits against your guidebook. If two plants both feature curled leaves and the entry only sketches the flower of one, that single floral detail becomes the lever you use to rule out the competing candidate.

<span id="a-real-life-encyclopedia-could-be-extremely-useful-if-placed-on-a-small-shelf" aria-hidden="true"></span>

## Avoiding the "Matching Picture" Trap

Identifying plants in the wild involves sifting through a massive pool of species, which is why real-world reference books require exhaustive illustrations and descriptions. In a game setting, however, the constraints are completely different. Rob Donkin points out that because there are very few candidates sitting on the game's shelves, providing a full visual depiction of every plant in the guidebook would reduce the puzzle to simply finding an identical picture. To keep the deduction engaging, the team varies the effective features across different requests: sometimes a player relies on partial sketches, sometimes on text describing how a leaf curls, and other times on careful observation of odors and textures. [Plant Identification and Illustrated Catalog Design Q&A](https://www.gamedeveloper.com/design/finding-right-plant-job-strange-horticulture)

<span id="valid-leads-should-be-considered-alongside-other-candidates" aria-hidden="true"></span>

## Calibrating Clues Together on the Shelf

Once the developers finished drawing the plants, creating the small detail sketches, and writing the guide entries, they placed everything together on the shop shelf to playtest in context. Adjusting a puzzle often meant tuning the relationship between neighboring candidates rather than editing a plant in isolation. They might make two plants' leaves look closer to one another and shift the guide’s illustration to the flowers, nudging the player to inspect a different trait. Changing the most plausible alternative can reshape the puzzle just as much as redrawing the requested plant itself. Outside playtesting also proved crucial for the two developers—who differ in color perception—helping them catch mismatches between the colors described in the text and the actual artwork. [Rob Donkin Discusses Specific Work Returns](https://www.gamedeveloper.com/design/finding-right-plant-job-strange-horticulture)

<span id="provide-reasons-for-excluding-each-identification" aria-hidden="true"></span>

## Testing Exclusion Logic and Grayscale Readability

When prototyping a similar identification system, a useful exercise is to create four fictional plants alongside a single customer request, asking playtesters to explain not only why they picked a specific plant, but also why they ruled out the closest alternative. For a second round of testing, keep the target answer intact and simply swap which plant parts are shown in the two remaining sketches. If the overall success rate stays the same while players shift from matching a single image to cross-referencing two clues for elimination, the iteration has successfully changed how they think. As a final check, convert the screen to grayscale to verify whether the key differences still hold up through other available descriptions when color cues are removed.
