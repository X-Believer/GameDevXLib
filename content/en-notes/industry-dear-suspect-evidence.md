---
title: "Why Players Have Fun Chatting in \"Dear Suspect\" Yet Fail to Solve the Case"
subtitle: "From a family friend test, three different types of feedback in reasoning games can be observed: the other person replies, I get a clue, and my explanation holds up."
kind: "行业报道"
group: "indienova · 开发日志"
year: "2026"
categories: ["industry", "design"]
sourceAuthors: ["Coda", "ELEGISTS STUDIO"]
keywords: "Dear Suspect indienova Development Log Reasoning Notebook Dialogue Case Verification Playtest"
status: "据开发者原型测试日志研读"
sources: [{"label": "indienova release number · Development log for Coda, section five: review of internal testing", "url": "https://www.sohu.com/a/1039392534_485902"}]
---

<span id="first-look-at-the-notebook-then-at-the-chat-records" aria-hidden="true"></span>

## High Message Volume with an Almost Empty Notebook

In dialogue-driven detective games, seeing players repeatedly write to characters and receive replies can easily look like healthy investigation progress. Yet during early prototype testing for "Dear Suspect," the team invited 50 relatives and friends to play, and only 1 person managed to complete the game. As Coda recalled in the development logs, some testers were quite happy to keep sending letters back and forth, but after a long time, they still had not recorded a single valid clue in their notebooks, leaving the case-solving process completely stalled. [Preliminary test records of the team log](https://www.sohu.com/a/1039392534_485902)

Counting raw message volume in a situation like this risks misidentifying stuck, struggling players as the most engaged ones. The dialogue system kept responding smoothly without turning those exchanges into actionable deductions, which is why looking at the notebook before the chat logs gives a much clearer picture of real progress. At the same time, it helps to keep this metric in perspective: because the sample came from the team's own tests with relatives and friends, it works well for spotting design bottlenecks, though it cannot by itself predict the completion rate of the official release.

<span id="give-direction-and-also-provide-the-basis-for-judgment" aria-hidden="true"></span>

## Narrowing the Questioning Path and Separating Evidence from Grading

To keep open-ended conversations anchored to deduction, the team reshaped the letter-writing flow in the redesigned interface: players first select a recipient, and the game then offers several concrete questioning directions based on already known clues. This removes aimless guesswork while still letting players choose which suspicion they want to test next.

Another clear friction point sat in the final report: when players phrased the exact same judgment in slightly different ways, the prototype would sometimes return different results. To address this, the team proposed two adjustments in their logs—switching the final report to grouped verification options, and auditing each key fact one by one to see how many independent pieces of evidence back it up. [Analysis of Guidance and Evidence by Developers](https://www.sohu.com/a/1039392534_485902)

These two checks target separate layers of the design and need to be verified independently. Grouped options resolve wording ambiguity so players know for sure which specific judgment they are submitting, whereas auditing independent evidence verifies whether the level itself actually supplies enough information to support that conclusion.

<span id="conduct-a-paper-test-with-only-three-letters" aria-hidden="true"></span>

## Isolating the Bottleneck with a Three-Letter Paper Test

Before building new UI or logic in code, you can run a desktop exercise designed by this archive to tell whether a level lacks sufficient information or whether players simply cannot see how existing clues connect. Suppose the goal is to determine when a clock shop closes for the night, and you prepare three written replies:

- The first letter states that the shop owner has already left;
- The second letter indicates that someone was still inside the shop later on;
- The third letter mentions that the shop has a separate side entrance that people can use on its own.

Have a tester read the letters one by one, writing down their current conclusion after each reply along with the exact sentence supporting it. Watching how they react reveals where the design breaks down: if the tester comes up with a reasonable second explanation that the report rejects because it only accepts the first, prioritize revising the evidence or the grading logic; if the tester never compares the two letters against each other at all, try grouping records tied to the same location together in the notebook so the link between clues becomes easier to spot.
