---
title: "What does Understand want you to remember: the solution or the moment you spotted the rule?"
subtitle: "During the interview with Artless for Triple Duck, they discussed two experiments to modify the symbols of The Witness, which gradually revealed the objectives of a guessing game."
kind: "开发者访谈"
group: "indienova · 诺娃专栏"
year: "2025"
categories: ["industry", "design"]
sourceAuthors: ["三重鸭"]
interviewees: ["Artless"]
keywords: "Enlightenment, Understand Artless, Triple Duck, Witness, Zendo, Induction, Reasoning, Rule Discovery, Symbolism"
status: "主站用户投稿文字访谈专题研读 · 《顿悟》的中间原型"
sources: [{"label": "Triple Duck Interview with Artless · indienova: Sohu account published a Q&A, indicating it was contributed by the user.", "url": "https://www.sohu.com/a/902607642_485902", "interview": {"format": "interview", "guest": "Artless"}}, {"label": "indienova releases · confirms Novak's column, interview dates, and submission status on the main site", "url": "https://www.sina.cn/news/detail/5178562606268936.html"}]
---

<span id="can-the-original-riddle-still-stand-if-we-change-the-way-symbols-are-pronounced" aria-hidden="true"></span>
## What Stays in Focus After Changing How Symbols Are Read

Picture yourself sketching paths on a blank grid, watching which attempts pass and which ones get rejected. When a route that used to work stops working right after one icon changes, you have a concrete clue to test on the next try. A player first has to form an explanation of what that symbol is doing before there is a puzzle they can meaningfully solve according to their guess. This interview traces how Artless moved from altering familiar rules toward the core experience he wanted to build around.

Looking back on development, Artless recalls an intermediate prototype that borrowed the puzzle format of The Witness. One experiment swapped in a different set of symbols, while another kept the symbols and changed their meaning, such as counting corners instead of sides for a triangle. Tugging at conventions that felt taken for granted helped him see what he wanted more of: the stretch right after a player encounters a new rule and starts trying to explain what they are seeing. [Questions and answers during the interview with Triple Ducks about the origin of "Enlightenment"](https://www.sohu.com/a/902607642_485902)

<span id="admit-one-explanation-and-be-prepared-to-refute-it" aria-hidden="true"></span>
## Testing Theories With Diverging Cases Instead of Logging Failure

Consider a hypothetical paper example where two puzzles both call for a path through a red dot, and both dots happen to sit on corners. A first-time tester could reasonably read the rule as requiring a corner rather than a red dot. On the next puzzle, moving the red dot to the middle of a straight segment makes the two interpretations point to different lines—a paper illustration devised for this archive to show how counterexamples work. Artless also notes that the rules of the tabletop game Zendo inspired him, adding that he had not actually played it himself. [Discussion on guessing rules during the interview](https://www.sohu.com/a/902607642_485902)

## Recording tester's incorrect answers as a hypothesis

When reviewing playtest feedback, rather than merely noting "failure in the third level," it helps to ask testers what they believe counts as success at that moment and then test that assumption against new examples. If two explanations produce the exact same move across every level, adding more puzzles in bulk may still leave the distinction unclear. Slipping in a small diagram that makes the two hypotheses diverge often comes closer to the sense of discovery this kind of puzzle aims for than appending more text rules. The interview took place on April 15, and the piece on indienova's Sohu account was published on June 9, closing with a note that it was a user submission. [Publication Record of Indienova's Column](https://www.sina.cn/news/detail/5178562606268936.html)
