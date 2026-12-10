---
title: "Why That Shelf in Unpacking—Just Too Short for All the Cups—Matters"
subtitle: "Technical Director Tim Dawson discussed a specific choice of space. The room provides some friction for the players, and it is up to the players to decide what the layout should look like."
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2022"
categories: ["industry", "design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Tim Dawson"]
keywords: "Unpacking Witch Beam: Item Narrative, Spatial Design, Self-expression, Level, Clearance Criteria"
status: "IGF 系列原创访谈专题研读 · 房间表面、放置与自由度"
sources: [{"label": "Tim Dawson · Room Layout and Free Placement: A Pair of Q&A", "url": "https://www.gamedeveloper.com/design/telling-story-someones-belongings-unpacking", "interview": {"format": "Public Interview Text", "guest": "Tim Dawson"}}, {"label": "GDC Vault · Witch Beam's Object Narrative Presentation Session", "url": "https://gdcvault.com/play/1027934/Independent-Games-Summit-Unpacking-a"}]
---

<span id="where-an-item-can-be-placed-depends-on-where-the-player-wishes-to-put-it" aria-hidden="true"></span>

## How One Left-Out Cup Reshapes an Entire Kitchen

Opening boxes, pulling out everyday belongings, and finding a spot for them in a new home forms the core loop across the protagonist's many moves in *Unpacking*. Faced with a room full of items to unpack, some players simply want to finish the job as quickly as possible. Others, however, want a set of cups to stay together and are willing to shift several already-placed objects just to make room for them. In an interview conducted by Joel Couture for Game Developer, Tim Dawson of Witch Beam shared insights into how the team used spatial constraints to foster this emergent behavior. Here, GameDevXLib unpacks these design choices to examine how limited shelf space prompts players to create their own organizing logic.

Tim Dawson watched players rearrange an entire kitchen just to keep a set of cups together. Because the game accepts multiple valid arrangements, keeping the set intact is not a mandatory puzzle condition—it is a constraint those players set for themselves. The development team deliberately shortened certain shelves, which can force similar objects apart; a drawer might fit everything inside only after you rotate a few items, even while the counter right beside it still has room to spare. [Dawson Discusses Spatial Constraints and Player Custom Rules](https://www.gamedeveloper.com/design/telling-story-someones-belongings-unpacking) That localized tightness prompts players to take extra steps as they decide which belongings truly belong next to one another.

<span id="a-limited-shelf-can-lead-to-more-choices-than-just-a-decoration-score" aria-hidden="true"></span>

## Lenient Checks and Object Wear: Better Narrative Anchors Than a "Decoration Score"

If a system directly scored microwave placement or cleanup speed, players would quickly learn to optimize for the grading rules, pushing their own domestic habits aside in favor of a single "correct" layout. Instead, the team checks item placements with some latitude once all the boxes are empty, leaving players free to experiment and rearrange as they go.

Alongside this breathing room in validation, the belongings themselves carry part of the story. A spatula brought over from the parents' house, for example, might show different wear and color compared to a newly bought one. [Q&A on Scoring and Object Origins](https://www.gamedeveloper.com/design/telling-story-someones-belongings-unpacking) Combined with an unhurried unpacking pace free from score pressure, these lived-in details invite players to piece together the character's history through where they choose to place each object.

<span id="just-change-the-length-of-the-shelf-and-then-ask-the-player-to-describe-his-kitchen" aria-hidden="true"></span>

## A Prototyping Test: Shorten One Shelf and Ask About Their Kitchen

When designing similar spatial organizing mechanics, you can run a controlled comparison to see whether physical constraints actually translate into player expression. Set up two rooms with identical belongings and the exact same total usable area: in the first room, a group of similar items can fit neatly in a row; in the second, shift a small amount of area off that specific shelf and redistribute it elsewhere in the room.

Afterwards, ask players which object they are least willing to move and where they would keep items for daily use. If the shorter shelf gets them talking about their favorite tea and how they organize their routine around it, the spatial constraint has successfully paired a fitting problem with a chance to express personal habits. If players only struggle to fit the objects due to repeated placement failures, you should inspect your snapping behavior and size feedback first.
