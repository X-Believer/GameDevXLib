---
title: "Deconstructing Time Flies: How Tiny Perspectives Reshape Everyday Interactions"
subtitle: "Michael Frei reviewed the origins of flies, countdown, and will lists. Each of them posed a different question to the players."
kind: "开发者访谈"
group: "indienova · 开发者访谈"
year: "2026"
categories: ["industry", "design"]
sourceAuthors: ["彼方"]
interviewees: ["Michael Frei"]
keywords: "Time Flies, Playables, bucket list, prototype, interaction, animation, indienova"
status: "原始访谈专题研读"
sources: [{"label": "indienova · Interviews with Michael Frei: Focus on Prototypes and Checklist Design", "url": "https://www.sohu.com/a/1040243860_485902", "interview": {"format": "Public Interview Text", "guest": "Michael Frei"}}]
---

<span id="who-the-player-controls-determines-how-much-fun-that-same-sentence-can-be" aria-hidden="true"></span>

## Start with the Player’s Role

In game design, shifting the protagonist's identity often injects fresh tension into familiar spaces. In the indie game Time Flies, players do not control a conventional human character, but a housefly with an exceedingly brief lifespan. Constrained by mere seconds of life, this fly must navigate an ordinary domestic environment and find ways to cross items off its bucket list.

Looking back at the creative process shared by developer Michael Frei in his indienova interview (conducted by Bifang), this absurdly poetic core framework took shape remarkably early. When Frei and collaborator Raphaël Munoz spent just a single week brainstorming a small web project, they had already assembled the three foundational pillars: the fly, the timer, and the bucket list. These three elements interlock tightly: the timer creates immediate survival pressure; the bucket list gives those fleeting seconds clear purpose; and the fly's minuscule scale completely rewrites the interactive possibilities of everyday household objects. [Questions from Bi Fang about the prototype process](https://www.sohu.com/a/1040243860_485902)

<span id="lists-and-scenes-can-be-created-from-both-ends" aria-hidden="true"></span>

## Scale Shifts and the Two-Way Design of Bucket List Items

When the design perspective shrinks from a human to a fly, a familiar room transforms into an unfamiliar puzzle box. Take a common wish like "go for a drive" as an analytical example. For a human protagonist, the design logic is straightforward—find the keys, open the door, and hit the road. For a fly, however, simply operating standard vehicle controls is impossible, turning the act of "how to drive a massive machine" into an environmental puzzle requiring observation and experimentation.

To craft items that balance humor with playability, Frei outlined two complementary creative approaches. One starts with the space and its props: imagining how a fly might physically interact with an object in the room, and then naming that action after a grand life milestone. The other works in reverse: conceiving an ambitious or absurd wish first, and then hunting for tiny mechanisms in the environment capable of supporting it. During production, the team would sketch scenes and build animated models to test visual timing before handing them off to programming to implement the logic, iterating together through playtesting. In the interview, Frei specifically highlighted his fondness for the idea of steering a wheelchair using its joystick—a tiny body straining against a control stick to set a heavy chair in motion creates striking expressive contrast. [List items and Q&A with animation sketches](https://www.sohu.com/a/1040243860_485902)

## Separating Physical Verbs from Narrative Meaning

For game designers analyzing this type of mechanic, it is essential to separate "underlying physical causality" from "surface narrative framing." Looking at interactions similar to operating a joystick, the underlying mechanic consists of only two pure physical cause-and-effect stages: first, the fly "pushes or pulls the lever," and second, "the mechanism moves." When the bucket list labels this sequence as "going for a drive," it is applying a layer of narrative meaning. While this framing enriches the player's emotional experience, it should never be counted as a third physical action.

Recognizing this distinction is critical for clear player feedback. If pushing a lever fails to produce unmistakable visual, audio, or spatial feedback—leaving the player unaware that a mechanism is even responding to their input—no amount of clever wording on the bucket list can compensate for that lack of clarity. Narrative framing can elevate a mechanic, but it can never replace intuitive physical feedback.

<span id="how-to-discover-a-wish-that-can-only-be-read-not-played" aria-hidden="true"></span>

## Design Exercise: Prototyping Without the List

Following this principle of separating physical causality from narrative framing, we can outline a small prototype test to evaluate interaction clarity. Imagine a single room containing a tiny character, a microphone, and a speaker with a volume knob, where interactions are strictly limited to pushing or stepping on objects. The overarching bucket list goal designed for this space is to "throw a concert for the whole house."

In the first phase of testing, we strip away the bucket list and all text prompts about a "concert," letting playtesters explore the room cold. This step observes whether players can discover the amplification mechanic purely through object feedback—such as the knob turning, speaker vibrations, or rising volume—and clearly articulate why the sound got louder, rather than triggering the outcome accidentally by bumping into things at random. In the second phase, we restore the "throw a concert for the whole house" prompt to the UI, testing whether this exaggerated goal successfully infuses the exact same mundane actions—pushing a knob and stepping on a mic—with fresh comedic tension and narrative weight. By isolating and recombining these layers, designers can accurately measure both the readability of their core mechanics and the emotional resonance of their framing.
