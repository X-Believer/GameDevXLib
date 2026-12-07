---
title: "After Hiding the Health Bar in a Helmet, Is Narrative Design Done?"
subtitle: Jurie Horneman uses health, ICO, and two approaches to navigation to test whether the rules, fiction, and player’s understanding fit together.
year: '2015'
kind: GDC 精读
group: GDC 2015
categories:
- gdc
- design
speakers:
- Jurie Horneman
keywords:
- ICO
- narrative design
- Jurie Horneman
- health
- fiction
- Deus Ex
- interface
- feedback
status: 全场转录精读
sources:
- label: GDC · official recording
  url: https://www.youtube.com/watch?v=f8VIlfTtypg
- label: GDC Vault · session and speaker
  url: https://gdcvault.com/play/1022306/The-Design-in-Narrative
- label: Speaker’s 72 slides and accompanying notes
  url: https://speakerdeck.com/jurie/the-design-in-narrative-design
- label: English machine transcript of the recording
  url: https://dklassic.github.io/GDC-transcript/?v=f8VIlfTtypg
related:
- gdc-2015
- gdc-2008-portal
---

When a game needs to tell players whether they can take another hit, displaying a health number is the most obvious solution. If the protagonist happens to wear a vital-signs-monitoring exoskeleton, putting that exact same number inside a helmet visor makes intuitive sense. During his GDC 2015 talk, however, Jurie Horneman pushed the question further: in a fictional world without that technology, does the designer still need a health bar?

This archive cross-checked the speaker’s public 72-slide presentation and slide notes against 501 English machine-transcript entries from the GDC 2015 recording. The text spans from 00:03 to 22:00, capturing the audience Q&A that followed the formal acknowledgments in the notes. [Speaker’s notes](https://speakerdeck.com/jurie/the-design-in-narrative-design) · [Official session](https://gdcvault.com/play/1022306/The-Design-in-Narrative) · [Recording transcript](https://dklassic.github.io/GDC-transcript/?v=f8VIlfTtypg)



## Step Back from Displaying Health to the Judgment Players Need to Make

Horneman used *ICO* to pull the conversation away from interface overlays and back into active play. When a player leads a companion through a castle—approaching a perilous ledge, hearing her in trouble, or seeing shadow creatures move in to take her—the immediate priority is deciding where to go next. [The speaker's slides and notes](https://speakerdeck.com/jurie/the-design-in-narrative-design) Designers must first isolate the specific action judgment required of the player before deciding whether a number, an environmental shift, or a character response should deliver that information. Once that order of operations is clear, the talk's navigation comparisons fall right into place.



## Give a Rule a Place in the Fiction, Then Let the Fiction Reshape the Rule

Continuing with *ICO*, Horneman noted that designers can structure danger so the situation itself makes lethal consequences legible, or let impeded movement and slowing express a compromised state directly. [Around 03:00 · Health and ICO](https://www.youtube.com/watch?v=f8VIlfTtypg&t=180s)

Moving from a numerical readout to environmental legibility alters far more than the HUD. How an encounter telegraphs danger, the exact moment failure occurs, and how much time the player has to react must all be engineered together. Reskinning an existing health bar costs relatively little; shifting its informational workload into the game world demands dedicated production time for level design and physical feedback.

Horneman also drew a sharp line between a prewritten story and the world players are asked to accept—a distinction that applies even to games with minimal scripted cutscenes. Comparing the diegetic car-light turn signals in *The Getaway* with the direct navigation cues in *GTA: Vice City*, he pointed out a key trade-off: if players repeatedly miss a signal embedded in the world, they break flow to guess the designer’s intention. In such cases, a conspicuous interface convention can actually help keep them engaged with the scene. [Navigation examples in the slide notes](https://speakerdeck.com/jurie/the-design-in-narrative-design) During the Q&A, an audience member added that a single clever match between fiction and mechanic may count for very little against a genre’s accumulated conventions. [Around 17:00 · Q&A on genre conventions](https://www.youtube.com/watch?v=f8VIlfTtypg&t=1020s) Finding a plausible fictional excuse for one element is never enough on its own; designers must evaluate it across a complete stretch of play.

Placing that navigation problem alongside an actual turn illustrates why. A driver approaching a junction may be actively steering at the exact moment the car's indicator lights demand attention. During a design review, a team can trigger the cue slightly earlier and record whether players notice the signal yet choose the wrong turning, or only notice the cue after driving past. Those two failure modes point to entirely different revisions.



## Review the Design of a Freight Elevator

To turn this framework into a practical exercise, our site proposes reviewing a freight elevator that is about to shut down. Start by isolating the core decision the player must make: can one more crate fit inside before the doors close?

Build two test variants around that question. Variant A displays a numerical countdown, while Variant B relies strictly on door movement and warning sounds to communicate remaining time. Place newcomers at the exact same distance with the same time remaining, then record how many crates they expect to load and which specific signal informed their estimate. If Variant B routinely causes players to overestimate their window, the team can either advance the first physical or audio warning or simply keep the number. Framing the test around a concrete player decision allows art, systems, and narrative teams to discuss immersion in the exact same terms.
