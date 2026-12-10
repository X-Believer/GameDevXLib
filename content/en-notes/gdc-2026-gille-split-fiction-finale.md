---
title: "Two Worlds on One Screen: Breaking Down the Finale Level Design of Split Fiction"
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

In Split Fiction, sci-fi writer Mio and fantasy writer Zoe embark on a two-player adventure that culminates in a finale where their fictional worlds collide—rendering the exact same physical space in two completely different styles on either side of the screen. In a 1-hour, 12-minute, and 58-second talk, Hazelight level designer Hannes Gille walked through how this finale evolved across information distribution, attention guidance, and cross-world spatial alignment. Our editorial team reviewed the full official English auto-transcript from 00:02 to 1:12:58, including the Q&A session. Note that the following breakdown discusses key mechanical twists and puzzle solutions from the finale. [GDC 2026 session index](https://gdcvault.com/freecontent/gdc-26/) · [Official recording and transcript panel](https://www.youtube.com/watch?v=-pGFuhhceQA)

<span id="give-both-players-something-to-say-and-something-to-do" aria-hidden="true"></span>

## Splitting Information and Action: Moving Beyond One-Way Commands

One of the easiest traps in co-op level design is handing one player all the answers while reducing the other to following orders. Gille used several iterations of an early cable puzzle to illustrate how the team broke away from one-way communication (16:54). In the earliest prototype, the sci-fi side featured an exposed cable while the fantasy side had a carnivorous plant that followed the player and snapped automatically; if the fantasy player happened to stand in the right spot, the plant bit the cable and solved the puzzle. To fix this, the team added a second cable, which eliminated those accidental solutions. However, the new setup turned cooperation into a one-way street: the sci-fi player held all the answers, leaving the fantasy player to simply follow instructions and move into place. [16:54, the original cable puzzle](https://www.youtube.com/watch?v=-pGFuhhceQA&t=1014s)

In a later revision (20:17), the team redistributed both information and agency. The sci-fi player was given a switch to trigger the plant's bite, while the fantasy side grew thorns—visible only from the fantasy perspective—right where the second cable sat. Now, the fantasy player had to explain the environmental hazard and decide how to jump, while the sci-fi player timed the bite. With each player holding distinct information and actions, genuine two-way cooperation emerged. [20:17, the control panel and thorns](https://www.youtube.com/watch?v=-pGFuhhceQA&t=1217s)

A similar dynamic drove the water-jug puzzle (21:31): the fantasy player filled a moving jug with water and tracked its position, while the sci-fi player manned a turret and waited for the callout to fire. [21:31, the pot and turret](https://www.youtube.com/watch?v=-pGFuhhceQA&t=1291s)

<span id="give-players-a-few-seconds-to-look-away-from-themselves" aria-hidden="true"></span>

## Managing Split-Screen Attention: Creating Windows to Look Across

Split Fiction uses split-screen in both local and online play, which quickly surfaced a practical hurdle (24:28): during intense platforming sequences, players stay locked onto their own half of the screen, and their free-look cameras frequently point in completely different directions. [24:28, why players rarely looked across](https://www.youtube.com/watch?v=-pGFuhhceQA&t=1468s)

To draw players' eyes toward their partner's view, the designers deliberately paced the level with long, safe bridges and automated traversal rides (27:22). These low-stress stretches freed up enough mental bandwidth for players to glance across the split and see what was happening in the other world. Additionally, during shared door-opening moments, the game briefly took over both cameras to frame a unified composition. [27:22, the bridge and matched framing](https://www.youtube.com/watch?v=-pGFuhhceQA&t=1642s)

During the Q&A (1:01:30), Gille candidly addressed "screen-peeking": even if players looked directly at the other half of the screen to solve the water-jug puzzle, the team never forced strict verbal-only communication. Whether shared aloud or spotted visually, the core experience of discovering rules and acting together remained intact. [1:01:30, another valid way to solve it](https://www.youtube.com/watch?v=-pGFuhhceQA&t=3690s)

<span id="match-the-ground-beneath-the-players-and-vary-the-backdrop" aria-hidden="true"></span>

## Cross-World Alignment: A 5-Kilometer Illusion and Collision Constraints

Rendering two visually distinct worlds in the exact same spot required a clever shift under the hood. In the editor, Gille noted, the sci-fi and fantasy environments were actually built 5 kilometers apart (32:45). Throughout the first half of the finale, the teammate you saw on your screen was a proxy model mirroring the other player's movements. Consequently, the silhouettes of all playable steps and walls had to match strictly, or the partner would appear to float or clip through geometry on the opposite screen. [32:45, the offset and editor overlay](https://www.youtube.com/watch?v=-pGFuhhceQA&t=1965s)

Because collision shapes in playable zones were tightly constrained (35:21), the team pushed dramatic stylistic contrasts into lighting, foliage, and unreachable backgrounds, using editor overlays to verify spatial alignment. [35:21, collision constraints](https://www.youtube.com/watch?v=-pGFuhhceQA&t=2121s) In the second half of the finale, once player interactions crossed the split-screen boundary, the underlying setup changed (56:57): both players were actually moved into the sci-fi environment while the fantasy world remained as a visual projection, with the transition hidden seamlessly inside a two-player door-opening animation. [56:57, the implementation behind crossing the split](https://www.youtube.com/watch?v=-pGFuhhceQA&t=3417s)

Building on this technical setup, our editorial team proposes a greybox QA check—not yet tested in practice—for similar dual-world designs: testers can inspect narrow ledges, slopes, shared landing spots, and climbable surfaces while watching both their own feet and their partner's, ensuring minor collision discrepancies do not turn into visible floating across screens.

<span id="let-the-broken-bridge-introduce-the-change" aria-hidden="true"></span>

## Pacing the Reveal: Testing Spatial Intuition with First-Time Players

The finale's central dramatic twist relies on players realizing that both sides of the split screen occupy the exact same physical space. In an early version (42:21), a prominent co-op pressure plate on the sci-fi side corresponded to a tree stump on the fantasy side; whichever player arrived first often had no idea they were waiting for their partner until the two actually met and recognized the spatial overlap. [42:21, masking the two-player switch](https://www.youtube.com/watch?v=-pGFuhhceQA&t=2541s)

Once the screen merges in the second half (49:39), an earlier build threw players straight into an action challenge, causing playtesters who didn't realize they could cross the dividing line to die at the very first obstacle. The team later replaced this immediate threat with a safe, broken-bridge pause, giving players a moment to notice that the path cut off on the fantasy side actually continues across the sci-fi side. [49:39, the broken bridge](https://www.youtube.com/watch?v=-pGFuhhceQA&t=2979s)

Toward the end of the session, Gille emphasized that validating a first-time reveal requires true first-time playtesters (1:11:01); repeat playthroughs are useful for tuning jump physics and synchronization windows, but returning testers already know the twist. Following this insight, we suggest tracking when playtesters first step toward the screen boundary and when their partner chooses to follow across—two behavioral cues that reveal far more about whether the spatial twist landed than total completion time alone. [1:11:01, testing a first-time reveal](https://www.youtube.com/watch?v=-pGFuhhceQA&t=4261s)
