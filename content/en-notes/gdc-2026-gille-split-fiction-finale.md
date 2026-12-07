---
title: "How does Split Fiction let two players solve a puzzle from different worlds?"
subtitle: "Hannes Gille starts with a cable cut by accident and traces how the finale divides information, input, and attention."
year: "2026"
kind: "GDC 精读"
group: "GDC 2026"
categories: ["gdc","design"]
speakers: ["Hannes Gille"]
keywords: ["Split Fiction","Hannes Gille","Hazelight","co-op","split screen","level design","collision"]
status: "全场转录精读"
sources: [{"label":"Official GDC 2026 session index","url":"https://gdcvault.com/freecontent/gdc-26/"},{"label":"Official GDC recording and YouTube transcript","url":"https://www.youtube.com/watch?v=-pGFuhhceQA"},{"label":"Hazelight · Game page","url":"https://hazelight.se/games/split-fiction"}]
related: ["gdc-2026-peak","tga-2021-it-takes-two"]
---

An exposed cable runs through the sci-fi world. The carnivorous plant in the fantasy world is tracking the other player. To get through the same obstacle, the pair needs the plant to bite at the right moment. *Split Fiction* is a two-player adventure about Mio and Zoe, writers of science fiction and fantasy. The finale puts the two of them into different versions of one place. At GDC 2026, Hazelight designer Hannes Gille examined the first half of that level. This study contains puzzle and level spoilers. It follows the official recording's complete English automatic transcript from 00:02 through the end of Q&A at 1:12:58. [GDC 2026 session index](https://gdcvault.com/freecontent/gdc-26/) · [Official recording and transcript panel](https://www.youtube.com/watch?v=-pGFuhhceQA)

## Give both players something to say and something to do

In the first prototype, the plant bit automatically and a player occasionally solved the puzzle by wandering into the right spot. A second cable stopped the accidental solution, but exposed a deeper issue. The sci-fi player understood the puzzle and the fantasy player followed instructions. In the final version the sci-fi player controls the bite, and only the fantasy player can see the thorns beside the second cable. One chooses how to jump and the other decides when to bite. Both have information the other can use. Another puzzle places a turret in sci-fi and moving pots in fantasy. One player fills and follows a pot, while the other aims and fires across the corresponding space. Each has a different part of the plan and both see the payoff when they synchronize. [16:54, the original cable puzzle](https://www.youtube.com/watch?v=-pGFuhhceQA&t=1014s) · [20:17, the control panel and thorns](https://www.youtube.com/watch?v=-pGFuhhceQA&t=1217s) · [21:31, the pot and turret](https://www.youtube.com/watch?v=-pGFuhhceQA&t=1291s)

## Give players a few seconds to look away from themselves

Split screen is present in couch and online co-op, and the team expected players to compare both sides on their own. Playtests found that a player jumping between platforms kept watching their own character. The two free cameras were rarely aimed at comparable views either. A long safe bridge and an automatic ride gave them time to look away. Momentary camera control when a door opens lets the two environments appear from the same angle. In Q&A, Gille notes that players can also look directly at their partner's screen to solve the pot puzzle. The scene works either way because both partners still contribute. A pair can decide whether to relay a cue aloud or glance across for it. [24:28, why players rarely looked across](https://www.youtube.com/watch?v=-pGFuhhceQA&t=1468s) · [27:22, the bridge and matched framing](https://www.youtube.com/watch?v=-pGFuhhceQA&t=1642s) · [1:01:30, another valid way to solve it](https://www.youtube.com/watch?v=-pGFuhhceQA&t=3690s)

## Match the ground beneath the players and vary the backdrop

The scenes sit five kilometers apart in the editor. During the first part, each player sees a representation of the partner playing the animations from the other scene. A step or wall has to line up or the partner appears to float or clip through it. The team controlled collision shapes in the playable area and made more drastic changes in lighting, foliage, and distant backdrops. An editor overlay helped them line up the geometry. When players can cross the split, the implementation changes. Gille explains in Q&A that both players then operate on the sci-fi side, with visual copies in fantasy and a teleport hidden in the two-person door animation. Test the edge cases in a graybox with ledges, slopes, and shared landing spots. A small collision offset in the editor can look like levitation from the partner's camera. [32:45, the offset and editor overlay](https://www.youtube.com/watch?v=-pGFuhhceQA&t=1965s) · [35:21, collision constraints](https://www.youtube.com/watch?v=-pGFuhhceQA&t=2121s) · [56:57, the implementation behind crossing the split](https://www.youtube.com/watch?v=-pGFuhhceQA&t=3417s)

## Let the broken bridge introduce the change

At the beginning, two obvious pressure plates in sci-fi are tree stumps in fantasy. The first player to arrive has no reason to think they are waiting for their partner. They discover the spatial correspondence when the other player arrives. Later, the original transition into a shared view went straight into action. Some playtesters died on the first obstacle before realizing they could cross the screen. A quiet stretch at a broken bridge gave them time to notice that the route continued on the sci-fi side. Repeat testers can judge a jump or a timing window. A surprise like this needs people who have yet to see the solution. Record when each new player first moves toward the divide and when their partner sees how to follow. Those observations can tell you more about the reveal than completion time. [42:21, masking the two-player switch](https://www.youtube.com/watch?v=-pGFuhhceQA&t=2541s) · [49:39, the broken bridge](https://www.youtube.com/watch?v=-pGFuhhceQA&t=2979s) · [1:11:01, testing a first-time reveal](https://www.youtube.com/watch?v=-pGFuhhceQA&t=4261s)
