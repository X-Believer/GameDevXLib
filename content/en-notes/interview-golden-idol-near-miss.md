---
title: "Why The Case of the Golden Idol Tells You \"Two or Fewer Wrong\" Instead of Highlighting the Exact Mistake"
subtitle: "Designer Andrejs Klavins wants to provide detectives with a way to express their reasoning results, while avoiding the need for pixel-by-pixel trial and error as the fastest way to complete the task."
kind: "开发者访谈"
group: "Game Developer · 开发者专访"
year: "2022"
categories: ["industry", "design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Andrejs Klavins"]
keywords: "The Case of the Golden Idol is a mystery-solving game with elements of input validation, fill-in-the-blanks, evidence, hints, and puzzle-solving."
status: "Game Developer 独立原创访谈专题研读 · 推理输入和提供反馈"
sources: [{"label": "Andrejs Klavins · Word Slots, Verification Granularity, and Thought Paths", "url": "https://www.gamedeveloper.com/design/case-of-the-golden-idol", "interview": {"format": "Public Interview Text", "guest": "Andrejs Klavins"}}]
---

<span id="people-have-figured-it-out-so-how-does-the-system-know" aria-hidden="true"></span>

## Preserving the Loop Between Evidence and Deduction

*The Case of the Golden Idol* sets a series of eighteenth-century deaths inside scenes you can examine more than once, asking you to inspect people, documents, and objects to collect names or action words before filling out a narrative scroll. Before committing to who did what, you might reopen a letter just to check whether two people belong to the same household, so the validation system has to leave room for that trip back to the evidence.

Designing how a system checks a player's understanding requires avoiding two extremes. Open-ended text input allows players to organize their conclusions independently, yet even if they identify the right murderer, they can still get tripped up by phrasing and grammar. Conversely, listing three complete answers for selection can sometimes reveal key inferences simply through the act of reading the options. Andrejs Klavins explains that *The Case of the Golden Idol* resolves this by providing a grammatical and semantic framework on the scroll and letting players fill in the blanks with words gathered from the scene—allowing them to express their understanding while still requiring them to connect characters, actions, and causes on their own. [Interview to answer the provided questions](https://www.gamedeveloper.com/design/case-of-the-golden-idol)

<span id="over-verification-can-turn-deduction-into-permutations-and-combinations" aria-hidden="true"></span>

## How Granular Feedback Turns Deduction into Brute Force

Once a fill-in-the-blank scroll is in place, the granularity of error feedback dictates how players engage with the mystery. Because players work with a relatively small vocabulary, lighting up a green indicator on every correct slot is easy to exploit: players will simply leave the confirmed green words in place and rotate through the remaining options, reducing careful deduction to mechanical permutations and combinations.

At the same time, giving only a single failure message for the entire scroll offers little encouragement to someone who has almost solved the case. The shipped feedback bridges this gap by indicating a near miss when no more than two slots are wrong, allowing a player to keep their broad explanation intact and return to the scene to investigate the remaining contradiction. [Klavins Explains the Reason for "Two or Fewer"](https://www.gamedeveloper.com/design/case-of-the-golden-idol)

<span id="provide-three-feedbacks-for-a-case-to-observe-whether-players-still-want-to-view-the-scene" aria-hidden="true"></span>

## Testing Feedback Granularity with a Lost-Property Prototype

To evaluate how different validation rules shape player behavior in a detective game, we propose writing a short, original lost-property mystery and building three distinct feedback versions: one that marks individual wrong slots, one that marks the entire answer wrong, and one that reports a near miss.

Rather than measuring which build leads to the fastest completion time, the playtest should focus on how each feedback model alters the investigation process:
* Watch whether players return to examine the evidence before changing a word on the scroll;
* Ask players which specific clue convinced them to change their mind;
* Observe how players behave when the final remaining slot refuses to resolve.
