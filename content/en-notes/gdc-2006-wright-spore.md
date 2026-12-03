---
title: "Players can draw it. Can the editor build it? Will Wright on prototyping Spore"
subtitle: "Will Wright describes how Spore used player sketches, simulation experiments and playable prototypes to choose which ideas to pursue."
kind: "GDC 精读"
group: "GDC 2006"
year: "2006"
categories: ["gdc", "design"]
keywords: ["Will Wright", "Spore", "procedural generation", "creature editor", "prototyping", "probability", "user-generated content"]
speakers: ["Will Wright"]
status: "全场转录精读"
related: ["gdc-2005-iwata-heart", "gdc-2020-baba-rules", "design-blockout-playtest"]
sources: [{"label": "Official GDC 2006 session and speaker", "url": "https://www.gdcvault.com/play/1014845/Will-Wright-Keynote-What-s"}, {"label": "GDC recording of the complete talk", "url": "https://www.youtube.com/watch?v=R_1js02CGLg"}, {"label": "Community machine captions for the GDC recording", "url": "https://dklassic.github.io/GDC-transcript/?v=R_1js02CGLg"}, {"label": "Spore's official game overview", "url": "https://www.spore.com/what/spore"}, {"label": "Official Creature Creator overview", "url": "https://www.spore.com/creatureCreator"}]
---

A player sketches a creature with a tiny head, protruding eyes and a trumpet mouth. Hundreds of parts later, the editor still cannot make that mouth. Ten more skins would solve a different problem. At GDC 2006 Will Wright described using drawings by prospective players and fans to test what Spore's editor could actually express. [1:02:09, player sketches](https://www.youtube.com/watch?v=R_1js02CGLg&t=3729s)

The GDC keynote is listed as *What's Next in Game Design?* Wright explains that he wants to show how a subject captures his interest and how he chooses which discoveries belong in a game. This reading follows the design decisions across the astrobiology and development sections, using community machine captions corresponding to the GDC recording, from Chris Hecker's introduction through the thanks at 1:09:19. Descriptions of the live prototypes follow Wright's narration. [GDC session](https://www.gdcvault.com/play/1014845/Will-Wright-Keynote-What-s) · [01:50, the topic Wright chose](https://www.youtube.com/watch?v=R_1js02CGLg&t=110s) · [Timed captions](https://dklassic.github.io/GDC-transcript/?v=R_1js02CGLg)

## A visible change may still leave the player with no next decision

An early concept borrowed the Drake equation. Each stage set a parameter; together they generated a galaxy the player could enter. Wright recalls that most combinations produced dull worlds. Chemistry and cell simulations raised similar questions. A working system could be interesting to simulate without holding the interest of the audience for The Sims. Research gave the team reasons to abandon as well as pursue directions. [09:33, parameters for an early galaxy](https://www.youtube.com/watch?v=R_1js02CGLg&t=573s) · [13:44, chemistry and cells](https://www.youtube.com/watch?v=R_1js02CGLg&t=824s)

A simulation prototype asks what states emerge from rules. A playable prototype adds player input and asks whether acting on those states is satisfying. In a galaxy demonstration the first attempt to seed life did not develop as expected; Wright suggested radiation as a possibility. He later advanced a point directly to intelligent life to show its spread. That switch helps a designer observe the later state, but cannot show whether players will wait for it. In a greybox, separately time the first change the rules produce and the first change that gives a player reason to revise a decision. [17:24, adding player input](https://www.youtube.com/watch?v=R_1js02CGLg&t=1044s) · [45:30, seeding the demonstration](https://www.youtube.com/watch?v=R_1js02CGLg&t=2730s) · [46:17, jumping ahead](https://www.youtube.com/watch?v=R_1js02CGLg&t=2777s)

## Share the creation while keeping control of the clock

In The Sims players could fast-forward through waits and switch between pursuing goals and freely arranging a house. A shared clock in The Sims Online makes one person's fast-forward difficult. Sharing custom content also raises bandwidth and data constraints. More furniture would not restore the individual rhythm of time and authorship. [06:10, fast-forward and shared time](https://www.youtube.com/watch?v=R_1js02CGLg&t=370s)

Spore separated generating a creation from distributing it into someone else's game. Editors now had a second audience: would the recipient recognize an imported creature and want to approach it? Wright treated editor usability as a production risk and collected early creations to learn how to categorize them. The released game's description retains the distinction between progressing in your own world and encountering others' work. [20:37, creation and sharing](https://www.youtube.com/watch?v=R_1js02CGLg&t=1237s) · [27:09, collecting early creations](https://www.youtube.com/watch?v=R_1js02CGLg&t=1629s) · [31:18, the recipient's experience](https://www.youtube.com/watch?v=R_1js02CGLg&t=1878s) · [Released game overview](https://www.spore.com/what/spore)

## Start with the sketch, then choose how far one part can bend

Some team members favored scientific speculation and others preferred cute creatures. Wright wanted players to decide. The team asked people to draw prospective aliens, studied fan drawings, and broke down varied concept silhouettes. Eyes and mouths strongly conveyed expression; mouth designs also suggested feeding functions. Giving individual modeled parts a useful deformation range expanded what one choice could communicate. [59:03, contrasting visual tastes](https://www.youtube.com/watch?v=R_1js02CGLg&t=3543s) · [1:02:29, fan art as reference](https://www.youtube.com/watch?v=R_1js02CGLg&t=3749s) · [1:03:21, eyes and mouths](https://www.youtube.com/watch?v=R_1js02CGLg&t=3801s) · [1:04:05, deforming parts](https://www.youtube.com/watch?v=R_1js02CGLg&t=3845s)

Ask a tester to build from their sketch. Can another person recognize two intended features without seeing the drawing? Play an animation and ask again. Failure in the editor might indicate a missing part or one buried in the UI. Failure only in motion suggests deformation, pose or occlusion. Generated animation was an early risk because every editable form eventually needed to move. The released Creature Creator supported building, painting and trying actions. [25:21, development risks](https://www.youtube.com/watch?v=R_1js02CGLg&t=1521s) · [Creature Creator](https://www.spore.com/creatureCreator)

## Give an unusual planet a chance to feel unusual

The team wrote backgrounds and illustrated terrain, towns and residents for several reference planets to establish a range of intended worlds. Wright wanted mostly familiar terrain with occasional striking forms. Reference images ask whether the tools can produce the result. Frequency shapes what finding it means. Players might be surprised by their creations in motion, yet should still be able to recognize what they intentionally chose. [1:05:26, reference planets](https://www.youtube.com/watch?v=R_1js02CGLg&t=3926s) · [1:06:03, uncommon forms](https://www.youtube.com/watch?v=R_1js02CGLg&t=3963s) · [49:54, surprise at one's own creation](https://www.youtube.com/watch?v=R_1js02CGLg&t=2994s)

## Three landings in a ten-planet sector

In this paper exercise, ten cards represent eight ordinary planets and two wonders. Visitors can land on three distinct planets. With identical backs and random choice there are 120 three-card combinations, 56 entirely ordinary. The chance of seeing at least one wonder is `(120 − 56) / 120 = 8/15`, about 53.3%. With only one wonder the chance becomes `3/10`. The chance of seeing **no** wonder rises from about 46.7% to 70%, which matters when planning short playtests.

Restore both wonders and mark the back of one with a recognizable ring. A player who understands the clue and prioritizes wonders finds one immediately. The chance of finding the other with two blind landings among nine remaining cards is `2/9`. Ask where the player plans to land and why before revealing each card. Someone who understands the clue but prefers an ordinary planet is following a different strategy from the one for which the first discovery is certain (100%).

In a UE greybox, a common actor and two booleans can represent “has wonder” and “clue visible before landing.” Log landing order, when the clue entered view, and the next choice. The paper calculation supplies a random baseline. Three-dimensional distance, occlusion and preferences change the distribution. Only the combinatorial example has been evaluated here.
