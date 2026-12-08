---
title: "How Virginia uses editing to imply a conversation just happened without dialogue"
subtitle: "The co-director, Jonathan Burroughs, adds sound effects before and after the scene transitions, using movements, music, and cuts to keep the relationships between characters moving forward."
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2017"
categories: ["industry", "design"]
sourceAuthors: ["Chris Kerr"]
interviewees: ["Jonathan Burroughs"]
keywords: "Virginia Variable State: Narrative Editing, Sound Bridges, No Dialogue, Action Scenes, Dynamic Score"
status: "IGF 系列原创访谈专题研读 · 无对白、声音与实时剪辑"
sources: [{"label": "Chris Kerr Interviews Jonathan Burroughs · Questions and Answers on Sound and Editing", "url": "https://www.gamedeveloper.com/design/road-to-the-igf-variable-state-s-i-virginia-i-", "interview": {"format": "Public Interview Text", "guest": "Jonathan Burroughs"}}]
---

Stepping into the shoes of a newly qualified FBI agent investigating a missing boy in *Virginia*, you never trudge through long travel sequences or listen to spoken lines. Instead, the first-person narrative adventure cuts past journeys and portions of exchanges much like an edited film, leaving you time to move through and observe the fragments that remain while using audio around the cuts to signal where your attention should go next.

<span id="before-the-conversation-begins-or-after-it-ends" aria-hidden="true"></span>

## Placing scene boundaries before or after the exchange

When two characters stand face to face for too long without spoken dialogue, the player inevitably stops reading the room and starts waiting for someone to speak. Jonathan Burroughs explains that *Virginia* avoids this trap by placing its scene cuts just before a conversation starts or right after it ends, leaving body language and the musical score to carry the emotional weight of the encounter. [The Director Discusses the Freedom from Dialogue and Its Constraints on the Script](https://www.gamedeveloper.com/design/road-to-the-igf-variable-state-s-i-virginia-i-)

Within those tighter boundaries, a door already swinging shut or a glance that nobody follows can convey what just transpired. While the closing-door imagery serves to illustrate this technique, Burroughs’s core point is about deliberately choosing where a scene begins and ends.

<span id="sounds-can-be-processed-before-the-visuals" aria-hidden="true"></span>

## Letting audio bridges and musical beats lead the cut

Once the scene boundaries are set, offsetting audio from the visual cut shapes how the player anticipates the next beat. Sound from the incoming scene can begin while you are still looking at the current room, just as audio from the outgoing scene can linger briefly after the image has already moved on.

The team could also align cuts directly to a musical beat and adapt the score to match the player’s pace. A cut might even interrupt you mid-inspection while you are looking closely at a written detail; Burroughs notes that the team kept such text in the background so that staging and emotional performance could drive the storytelling. [Sound and Real-time Editing Q&A](https://www.gamedeveloper.com/design/road-to-the-igf-variable-state-s-i-virginia-i-)

<span id="testing-the-timing-of-sound-entry-with-the-same-shot-twice" aria-hidden="true"></span>

## Testing a half-second audio lead on the same cut

To test how an audio bridge affects spatial orientation in an original prototype, build a short sequence that cuts from a corridor into a meeting room. In the first pass, trigger the meeting room’s ambience right on the visual cut; in the second pass, keep the visuals identical but bring the room’s sound in half a second early.

<figure class="archive-figure">
  <img src="../../labs/archive-figures/virginia-sound-bridge-en.webp" width="900" height="570" loading="lazy" decoding="async" alt="Both timelines cut to the meeting room at the same point. Room sound starts half a second earlier on the second timeline.">
  <figcaption>Archive editing comparison. In the second version, the room can be heard for half a second before you see it.</figcaption>
</figure>

Ask playtesters when they felt they had arrived in the new space and what they thought the character was worried about before leaving the corridor. If a tester begins anticipating the next scene while still recognizing where they are, the early audio is successfully guiding their attention; if they mistake the sound for someone already standing in the corridor, shorten the overlap or give the meeting room a more distinct acoustic character.
