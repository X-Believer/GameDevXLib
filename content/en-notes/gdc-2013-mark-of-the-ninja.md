---
title: "Not Reflexes, But Foresight: How Mark of the Ninja Turns Stealth into a Plannable Puzzle"
subtitle: "Nels Anderson explains how readable guards, unlimited Focus time and short retries let players plan their own stealth encounters."
kind: "GDC 精读"
group: "GDC 2013"
year: "2013"
categories: ["gdc","design"]
keywords: ["Nels Anderson", "Mark of the Ninja", "stealth", "Focus", "feedback", "checkpoint design", "level layout"]
speakers: ["Nels Anderson"]
status: "作者讲稿精读"
sources: [{"label": "Nels Anderson's publication notes", "url": "https://www.above49.ca/2013/04/gdc-13-slides-text.html?m=0"}, {"label": "Author's Word manuscript and slide deck", "url": "https://www.dropbox.com/s/3khp4y3voia7dxk/GDC_13%20-%20Nels%20-%20Ninja.zip?dl=0"}, {"label": "GDC Vault recording", "url": "https://www.gdcvault.com/play/1017791/Of-Choice-and-Breaking-New"}]
related: ["gdc-2013","gdc-2008-portal","gdc-2012-decisions"]
---

Many action games test how fast your fingers react the split second danger appears, yet the 2D side-scrolling stealth game Mark of the Ninja deliberately pulls the focus one step back: it asks you to read the room, project consequences, and execute your own plan before making a move. Even if you have never played the game, the core loop is easy to picture. Imagine hanging upside down from a ceiling while a guard patrols the corridor below and a floor lamp floods the path with light. Dropping straight down exposes you immediately; shattering the lamp mid-fall lets you land safely in darkness, provided you account for whether the sound of breaking glass will draw the guard's attention. [The speaker's publication notes](https://www.above49.ca/2013/04/gdc-13-slides-text.html?m=0)

To unpack the design philosophy behind this system, we studied lead designer Nels Anderson’s publicly released talk script—from the opening remarks up to the Q&A transition—and cross-checked it page by page against the accompanying deck of 83 OpenDocument slides. Note that in his release notes, Anderson mentions that his spoken phrasing during the live presentation differed from the written script. Accordingly, references in this post follow the slide numbers, while live demonstrations and Q&A details belong to the conference video recording; the script, release notes, and video represent three distinct source materials. [Publication notes](https://www.above49.ca/2013/04/gdc-13-slides-text.html?m=0) · [Manuscript and slides](https://www.dropbox.com/s/3khp4y3voia7dxk/GDC_13%20-%20Nels%20-%20Ninja.zip?dl=0) · [Conference recording](https://www.gdcvault.com/play/1017791/Of-Choice-and-Breaking-New)

<span id="what-does-the-world-do-while-the-player-is-hidden" aria-hidden="true"></span>

## Moving from Reactive Defense to Active Projection

Across slides 27 to 38, Anderson reflects on lessons from the classic stealth title Thief. When guards have no idea where the player is, they stick to their patrol routines. That calm window is essential: it lets the player observe the space, intervene deliberately, and anticipate the chain reaction. If entering a room immediately triggers an enemy attack, the problem instantly collapses into surviving an active brawl. Instead, the team wanted players to have the breathing room to ask themselves beforehand: "What happens if I make a noise right here?"

Anderson also openly acknowledges that player-driven planning and author-scripted encounters sit along a continuous spectrum rather than acting as strict opposites, and great games can exist at either end. Mark of the Ninja simply commits firmly to the planning end by giving players clear, predictable rules. [Slides 27–38](https://www.dropbox.com/s/3khp4y3voia7dxk/GDC_13%20-%20Nels%20-%20Ninja.zip?dl=0)

<span id="make-the-cause-of-a-guards-reaction-visible" aria-hidden="true"></span>

## Making Invisible Information Legible

Wanting players to plan means little unless the game puts critical variables right in front of their eyes. Slides 39 to 45 show how the team used restrained visual cues to communicate stealth rules without clutter:

Light and Shadow: Rather than relying on a complex visibility meter, the game communicates a binary "lit" or "dark" state directly through how the ninja is drawn. The rules stay consistent: standing too close to a guard still gets you spotted even in the dark, while a brief glimpse across a brightly lit distance typically makes a guard suspicious first rather than blowing your cover outright.

Sound Propagation: Noise appears as an expanding blue ring. Whenever that ring touches a guard's head, he hears it—and for certain actions, the interface previews the expected sound radius before you commit.

Source Attribution: When a guard grows suspicious, the alert icon shares the color of the exact sound or trigger that caught his attention. Once a guard loses line of sight, the game leaves behind a "last known position" silhouette. Separating "I heard something over there" from "I remember seeing you right here" gives players two distinct pieces of information to build completely different follow-up moves around. [Slides 39–45](https://www.dropbox.com/s/3khp4y3voia7dxk/GDC_13%20-%20Nels%20-%20Ninja.zip?dl=0)

To appreciate how cleanly this feedback works, consider a quick observation exercise: after lining up a throw, watch why the guard changes his movement. If shattering a lamp leaves him walking his usual beat, you only altered local lighting; if the crash pulls him off his route, sound independently reshaped his path. Being able to tell those two outcomes apart turns every move into a readable tactical trade-off.

<span id="which-decision-does-unlimited-aiming-time-protect" aria-hidden="true"></span>

## Removing Execution Barriers with Focus

Return for a moment to that mid-air plan of breaking a lamp before landing in shadow. If pulling it off required pinpoint aiming within a fraction of a second while falling, the game would no longer be testing tactical foresight—it would just be gating progress behind raw hand speed.

Slides 46 to 50 explain how the Focus mechanic solves this. Holding the Focus button pauses the simulation indefinitely so you can aim at your own pace: you can cancel or adjust marked targets, lock onto up to three targets at once, and even swap gadgets while paused. Releasing the button automatically throws your projectiles in sequence. Early in development, the team experimented with limiting Focus usage, only to conclude that restrictions simply made the tool clunky and less enjoyable. [Slides 46–50](https://www.dropbox.com/s/3khp4y3voia7dxk/GDC_13%20-%20Nels%20-%20Ninja.zip?dl=0)

From our own design perspective, before debating whether to put resource limits on an assistive mechanic like this, a team first has to decide what its levels are actually testing: mechanical aiming proficiency, or the ability to judge target priority and cascading consequences. Mark of the Ninja clearly chose the latter.

<span id="retry-distance-changes-willingness-to-experiment" aria-hidden="true"></span>

## Tightening Encounters to Lower the Cost of Experimentation

Planning only thrives when players feel free to experiment, and slides 51 to 61 turn to encounter scale and failure recovery. The team noticed that if a player carefully learned how to bypass patrols A and B, only to slip up on C and get forced to wait through A and B all over again, frustration piled up fast. Frequent checkpoints between encounters and near-instant restarts dramatically lowered the cost of trying things out—giving even instant-kill traps enough room for trial and error.

At the same time, early prototypes featured large, open-ended 2D levels that tended to leave players disoriented. The team eventually tightened individual encounters, clustering options like wall-running, ceiling clings, grappling hooks, and air vents within compact local spaces. Anderson notes that their benchmarks for how much information a player can comfortably track came from hands-on playtesting of the game itself, explicitly stating that the team ran no formal empirical studies. As our own recommendation to readers: if you plan to adapt these spatial principles to a 3D stealth game, you will need to re-measure those readable scales for 3D sightlines and navigation rather than treating the speaker's observations as 3D research conclusions. [Slides 51–61](https://www.dropbox.com/s/3khp4y3voia7dxk/GDC_13%20-%20Nels%20-%20Ninja.zip?dl=0)

<span id="an-unreal-test-for-too-much-or-too-little-information" aria-hidden="true"></span>

## A Blueprint for Developers: An Unexecuted UE Greybox Test

If you are building your own stealth mechanics and want to verify whether a space genuinely supports player planning, consider this unexecuted Unreal Engine greybox test design (offered as a practical validation method rather than empirical test data):

Build a Minimal Test Room: Place a single patrolling guard, one piece of line-of-sight cover, and two distinct lure interaction points inside a greybox level.

Run Two Contrast Rounds: Bring in first-time players and ask them to predict aloud—before throwing a lure—whether the guard will turn his head and where he will walk next. In round one, display only the current real-time state of the room; in round two, add visual previews for expected noise radius and suspicion source markers.

Track Three Signals: Record whether players predict outcomes accurately, whether they can explain what went wrong after failing, and whether they deliberately pick a different route on their second attempt.

When reviewing the sessions, if players can clearly explain why they were spotted while multiple viable routes remain open, your feedback systems are likely supporting genuine planning. Conversely, if testers simply wait passively for a single obvious prompt to appear before acting, it is worth checking whether the encounter offers meaningful choices at all.
