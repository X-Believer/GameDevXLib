---
title: "How to Tell If Players Understand a Music Toy Without Scores or Enemies"
subtitle: "Satoru Iwata's Electroplankton demonstration and early Super Smash Bros. playtest suggest what to observe when players disagree about a prototype."
kind: "GDC 精读"
group: "GDC 2005"
year: "2005"
categories: ["gdc", "design"]
keywords: ["Satoru Iwata", "Nintendo DS", "Electroplankton", "Super Smash Bros.", "playtesting", "interaction design"]
speakers: ["Satoru Iwata"]
status: "全场转录精读"
related: ["design-blockout-playtest", "interview-super-mario-wonder", "gdc-2020"]
sources: [{"label": "GDC's Heart of a Gamer session", "url": "https://gdcvault.com/play/1014847/Heart-of-a"}, {"label": "Official GDC keynote recording", "url": "https://www.youtube.com/watch?v=RMrj8gdUfCU"}, {"label": "Nintendo World Report's publication of the official text", "url": "https://www.nintendoworldreport.com/pr/10378/satoru-iwata-gdc-keynote-transcription"}, {"label": "English machine captions for the recording", "url": "https://dklassic.github.io/GDC-transcript/?v=RMrj8gdUfCU"}]
---

Imagine two playtesters facing the exact same interactive prototype—one with no scoreboard and no fail state. The first tester scans the edges of the screen looking for a point counter or clear condition, while the second repeatedly drags sound-emitting objects around, listening closely to subtle shifts in pitch and rhythm. If this were your early playtest, should your next build introduce a scoring system, or hold off?

To answer this, we can look closely at Satoru Iwata’s 2005 GDC keynote, Heart of a Gamer. While discussing Nintendo DS’s experimental direction, translator Bill Trinen took the stage to demonstrate the unreleased music software Electroplankton. [GDC session](https://gdcvault.com/play/1014847/Heart-of-a) · [46:32, live demonstration](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=2792s)

<figure class="archive-photo">
  <img src="../../labs/archive-photos/gdc-2005-entrance.webp" width="640" height="480" loading="lazy" decoding="async" alt="Entrance to the 2005 Game Developers Conference">
  <figcaption>The entrance to the 2005 conference, where Satoru Iwata delivered his keynote.<br>Mike Rowehl · CC BY-SA 2.0 · Resized proportionally and encoded as WebP<br><a href="https://commons.wikimedia.org/wiki/File:Game_Developers_Conference_2005_entrance.jpeg">Source photo</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/">License</a></figcaption>
</figure>

<span id="watch-for-the-players-second-intention" aria-hidden="true"></span>
## Separating the First Touch from the Second Intention

In one mode of *Electroplankton*, Trinen uses the stylus to place creatures on the screen, then drags one to a new spot, changing the sound it makes. Watching a tester perform these actions requires separating two moments: the first touch might be purely exploratory, whereas deliberately moving the same object a second time may indicate that the player has formed an idea about what they just heard. Iwata recalls that some testers looked for a score or an opponent while others wanted to continue, though he reported no proportions and did not establish that everyone asking about scores understood how position mapped to sound. [47:04, movement and pitch](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=2824s) · [50:32, playtest reactions](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=3032s)

In our design analysis of this demonstration, "I don't know what to do" leaves at least two distinct possibilities to investigate. For someone who hears the difference in sound and wants an objective, you can invite them to create a sound they like and observe whether they revise or keep it. For someone who has not noticed that dragging alters the sound, isolating the selected object's audio helps test whether input and feedback connect clearly. Placing the same quest marker on the prototype for both players would conflate two separate diagnoses.

<span id="four-questions-for-one-musical-toy" aria-hidden="true"></span>
## Four Lenses and the Role of Prior Rules

While presenting the DS, Iwata outlined four angles for evaluating a concept: novelty, intuitive operation, reasons to stay, and the form of interaction. Applying them to this musical toy raises four distinct questions: What can players express that was difficult before? Can they predict how the next drag will change the sound? Once they grasp that relationship, do they want to modify it again? And would the gesture and result still make sense on a different input device? Asking the same tester to answer each question separately preserves useful combinations for the next iteration—such as finding an idea fresh, missing a specific mapping, and still wanting another try. [25:02, Iwata's four criteria](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=1502s)

Another segment from the same keynote offers a useful contrast. Before demonstrating *Mario Kart DS*, Trinen explained the controls to the participants onstage, and during the race he pointed out what the zoomed-in and full-course map views each revealed. Experienced racing players can rely on a familiar objective while focusing their attention on new interface elements, whereas *Electroplankton* lacks that built-in foundation. When asking veteran testers to evaluate onboarding, it is worth checking what rules they already knew before drawing conclusions about a newcomer's first minute. [29:01, explaining the controls](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=1741s) · [30:38, the two maps](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=1838s)

<span id="what-can-a-playable-pitch-show" aria-hidden="true"></span>
## What a Pitch Document Misses and a Playable Exchange Shows

Reflecting on the pitch for the original *Super Smash Bros.*, Iwata noted that placing familiar Nintendo characters into a fighting game initially met with reservations. The turning point he remembered happened once testers actually held the controllers, began laughing, and started calling out to one another. A character roster alone cannot test an experience that happens between two opponents, whereas a brief playable round with inputs, feedback, and room for a response makes that dynamic observable. Even then, laughter requires context: a player might be reacting to a clumsy input or already planning a new tactic. [56:43, doubts about the pitch](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=3403s) · [58:04, the early playtest](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=3484s)

Pairing that recollection with his early memory of building a baseball game on a calculator highlights a practical question for scoping prototypes. That calculator prototype only displayed numbers, yet he still remembered friends playing it. When defining a minimum playable version for a new project, writing down the exact player behavior you want to witness first helps determine how much art, systems, or networking the build actually needs. [02:51, calculator prototype](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=171s)

<span id="a-ue-table-with-three-sound-making-objects" aria-hidden="true"></span>
## A UE Greybox Study: One Table and Three Sound Objects

Building on these observations, we have outlined a proposed observational study—currently without participant data—using a single table with three draggable objects. Moving each object horizontally alters its pitch, and each continues looping after release. Invite participants with varying levels of rhythm-game experience to explore freely without a score or a prompt to compose. Record which object is moved, its position, the resulting sound change, and what preceded the second deliberate adjustment to the same object; afterward, ask the player to predict what the next movement will do. Two touches on the same object do not establish understanding on their own, so asking for a prediction provides a second piece of evidence.

| Observation | Change one thing | Question for the next session |
| --- | --- | --- |
| The player sweeps the screen but cannot predict pitch direction | Emphasize only the dragged object's sound until release | Was the ensemble masking feedback? |
| The player predicts the result, then looks for a score | Offer a short optional melody to imitate | Does an initial goal lead them to alter the melody? |
| The player keeps editing and describes a desired sound | Save the current arrangement and start from a different one | Are they reconstructing a result or exploring further? |

If a prototype aims to reach unfamiliar players, the analysis should retain each participant's prior musical and gaming background, comparing the moments they first understand the mapping, make their first intentional edit, and decide to stop.

**Reading scope.** This archive cross-checked 756 English machine-caption entries from the full GDC recording against the official text published in 2005. Iwata finishes thanking the audience around 1:00:01, followed by brief audience sounds. While the official text condenses several live demonstrations, descriptions of the stylus and driving controls here follow Trinen's spoken account in the recording. [Official text](https://www.nintendoworldreport.com/pr/10378/satoru-iwata-gdc-keynote-transcription) · [Timed English captions](https://dklassic.github.io/GDC-transcript/?v=RMrj8gdUfCU)
