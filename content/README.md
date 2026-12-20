# Writing guide for Lodestar notes

Notes explain the _concept_ so a beginner understands it. They are not a full textbook, and the code is never the point. Keep them short and easy to read.

## Tone

- Write the way you would explain it to a friend: short sentences, simple words, "you".
- Explain one idea at a time. Define a new term the first time you use it, in plain words.
- Say what the idea is, then why it matters, then show it.
- Prefer a real-life comparison (tea, a recipe, a shopping list) before any code.
- No jargon without explaining it. No long paragraphs.

## Examples

- Programming Fundamentals use **C++**. Keep examples small: one idea per example, fully runnable, with short comments.
- Show the output in a comment so the reader can check their understanding.
- Do not teach C++ syntax here. If a line is not about the concept, say "you do not need to understand every line yet".

## Shape of a note

1. A one or two sentence answer to the topic's question.
2. The idea in plain words, with a real-life comparison.
3. A small example.
4. A short list of key points or rules.
5. Common mistakes.
6. A "Check yourself" prompt.

Skip a section when it does not help. Aim for about 300 to 500 words.

## File and front matter

Each note lives at `content/<roadmap>/<group>/<topic>.md`, using the same ids as the data in `src/data`.

```
---
title: What is a programming problem?
reviewed: 2026-12-20
reviewEveryMonths: 12
---
```

- `reviewed` is the date you last checked the note is still correct.
- `reviewEveryMonths` is how often to recheck it. Use 12 for stable topics and 3 to 6 for fast-moving ones.
- Run `npm run content:check` to see which notes are overdue.
