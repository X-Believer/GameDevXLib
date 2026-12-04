---
title: "Why can players pause indefinitely to aim in Mark of the Ninja?"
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

**Reading scope.** The archive read Nels Anderson's published Word manuscript from the opening to the handoff to questions, checking its sections against all 83 OpenDocument slides in the same package. Anderson notes that he varied the wording onstage. For the live questions and demonstrations, use the recording. References below use slide order. [Publication notes](https://www.above49.ca/2013/04/gdc-13-slides-text.html?m=0) · [Manuscript and slides](https://www.dropbox.com/s/3khp4y3voia7dxk/GDC_13%20-%20Nels%20-%20Ninja.zip?dl=0) · [Conference recording](https://www.gdcvault.com/play/1017791/Of-Choice-and-Breaking-New)

Mark of the Ninja is a side-view stealth game. The player finds concealment on a wall, above a room or through a vent, then decides whether a tool can change the route. Focus is a pause for choosing targets before throwing a tool. Those verbs make the speaker's idea of planning concrete. You might choose to deal with a light before dropping into the space it illuminates. [The speaker's publication notes](https://www.above49.ca/2013/04/gdc-13-slides-text.html?m=0)

## What does the world do while the player is hidden?

Anderson recalls Thief. A guard who does not know where the player is keeps patrolling, giving the player time to observe, intervene and predict what comes next. A guard who attacks on entering the room poses a different question about reacting to an attack already underway. Mark of the Ninja aimed to let players ask what would happen **if** they made a sound now. Anderson treats player planning and authored encounters as ends of a continuum with worthwhile games across it. [Slides 27–38](https://www.dropbox.com/s/3khp4y3voia7dxk/GDC_13%20-%20Nels%20-%20Ninja.zip?dl=0)

## Make the cause of a guard's reaction visible

The team reduced lighting feedback to light and dark, shown on the ninja himself. A guard can still see someone very close in darkness, and a distant glimpse in light may begin with suspicion. Expanding blue rings show sound reaching a guard's head. Some actions preview their noise before commitment. A suspicion marker shares a color with its cause; losing sight leaves the last known player position visible. Those cues distinguish “he heard something over there” from “he knows where I was.” Each suggests a different next move. [Slides 39–45](https://www.dropbox.com/s/3khp4y3voia7dxk/GDC_13%20-%20Nels%20-%20Ninja.zip?dl=0)

## Which decision does unlimited aiming time protect?

Suppose a ninja drops from the ceiling and wants to break a light before landing. Requiring real-time precision can make a sound plan inaccessible because of hand speed. Focus suspends the simulation, lets players revise or cancel marks, select up to three targets, change tools, and throw on release. Which light to break or where smoke should fall can now form part of one plan. The team tried limiting Focus and found the restriction made the tool less useful. Decide whether a room is meant to test accurate aiming or the order and consequences of targets before limiting the resource. [Slides 46–50](https://www.dropbox.com/s/3khp4y3voia7dxk/GDC_13%20-%20Nels%20-%20Ninja.zip?dl=0)

## Retry distance changes willingness to experiment

A player who has learned patrols A and B but fails at C will probably repeat A and B, including the waiting. The team aimed to put checkpoints between encounters and restart quickly. With shorter retries, even a lethal trap can support exploration. Large open 2D spaces also left testers lost. Tighter encounter spaces kept alternatives local: walls, ceilings, grapple points and vents. The memorable scale Anderson discusses came from this game's playtests. He explicitly disclaims a rigorous empirical measurement, so a 3D prototype should measure its own needs. [Slides 51–61](https://www.dropbox.com/s/3khp4y3voia7dxk/GDC_13%20-%20Nels%20-%20Ninja.zip?dl=0)

Choose one target in the pause and watch what the guard does after time resumes. If disabling the light leaves his patrol intact, the tool changed visibility. If a sound draws his attention, the route has changed in another way. Clear feedback for both consequences helps the player take a lesson into the next room.

## An Unreal test for too much or too little information

Place one patrolling guard, cover and two possible lure locations. Ask first-time players to predict whether the guard will turn and where the guard will go. First show only current state; in the comparison add predicted sound radius and the cause of suspicion. Record prediction accuracy, whether the player can explain failure, and whether they voluntarily choose a different second route. Better explanations alongside several viable approaches suggest the preview supports planning. If everyone waits for one prescribed cue, inspect how many genuinely different approaches the encounter offers. This is a proposed archive exercise.
