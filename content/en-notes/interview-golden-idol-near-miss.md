---
title: "Why does The Case of the Golden Idol tell you that at most two answers are wrong without saying which ones?"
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

## People have figured it out, so how does the system know?

The game leaves a series of eighteenth-century deaths in scenes you can examine more than once. You inspect people, documents and objects, collect names or action words, and fill out a scroll explaining what happened. Before committing to who did what, you might reopen a letter to check whether two people belong to the same household. Validation has to leave space for that trip back to the evidence.

Open-ended text input allows players to organize their conclusions on their own, but even if they guess the correct murderer, they may still struggle with phrasing and grammar. On the other hand, listing three complete answers for selection can sometimes make it easy for players to reveal key inferences by simply reading the options. Andrejs Klavins explains that *The Case of the Golden Idol* provides a grammatical and semantic framework on the scroll, allowing players to fill in the blanks with words obtained from the scene. Players can express their understanding, but they still need to connect characters, actions, and causes themselves. [Interview to answer the provided questions](https://www.gamedeveloper.com/design/case-of-the-golden-idol)

## Over-verification can turn deduction into permutations and combinations.

With limited vocabulary, a green light is given for each correct guess, encouraging players to retain the correct answers and rotate through other words. However, if only incorrect answers are indicated, it can make players who are already close to the correct answer feel stagnant. The team only gives hints that are close to the correct answer when the number of errors does not exceed two. This threshold helps players understand the general direction of the question while leaving room for final discrepancies that need explanation. [Klavins Explains the Reason for "Two or Fewer"](https://www.gamedeveloper.com/design/case-of-the-golden-idol)

## Provide three feedbacks for a case, to observe whether players still want to view the scene.

Create an original lost-and-found puzzle, and generate errors for each grid, as well as errors for entire sentences. Provide hints that are close to the correct answer. Record whether the player checks the evidence before changing their answer, whether they can identify a clue that led them to change their decision, and what they would do if they encounter a problem in the last grid. This allows us to determine which behavior has changed as a result of the feedback, rather than just which version of the puzzle made it easier to complete.
