# 0003: Match titles by characters in the same order

Date: 30 December 2026. Status: accepted.

## Context

Students type their knowledge and their courses themselves. "Can help you with" only works if the app sees that "Statistics" and "Statistcs" are the same course. We need a way to compare two titles, and a limit for when they count as the same.

## Options

1. **Exactly the same**, ignoring capitals and spaces at the start and end.
2. **Characters in the same order:** the number of characters that both titles have in the same order, divided by the length of the longest title.
3. **Number of typing mistakes** (Levenshtein distance): how many characters you must add, remove or replace, compared with the length of the longest title.

| Title 1 | Title 2 | Should match | 1 | 2 | 3 |
|---|---|---|---|---|---|
| Statistics | Statistcs | yes | no | 90% | 90% |
| Databases | Databsaes (two letters switched) | yes | no | 89% | 78% |
| Databases | Database | yes | no | 89% | 89% |
| Statistics | Statics | no | no | 70% | 70% |
| Mathematics | Math | yes | no | 36% | 36% |
| Microeconomics | Macroeconomics | no | no | 93% | 93% |

| Criterion | 1. Exactly the same | 2. Same order | 3. Typing mistakes |
|---|---|---|---|
| Small typing mistakes still match | no | yes | yes, but not two switched letters at a limit of 80% |
| Different courses never match | yes | no, almost the same names do | no, almost the same names do |
| Easy to explain | very easy | easy: "count the letters in the same order" | harder: three kinds of changes |
| Code | one line | about 15 lines | about 15 lines |

## Decision

My reason, in my own words (translated from Dutch): "I chose counting letters in the same order because, in my head, it was the most logical way to compare abstract words and names of courses. There are too many courses to make a list to choose from."

We use option 2, with a limit of 80%. A typing mistake must not hide a student who can help. The app compared all 88 courses that it suggests with each other: the closest pair, Photography and Typography, is 73%. So no two suggestions match by mistake.

## Consequences

- Abbreviations do not match. The form asks for the full name and suggests courses.
- Different courses with almost the same name do match, such as Microeconomics and Macroeconomics. This gives at most 10 points too many, or shows a student who does not really fit. The card names the course, so the user can see it.
- Shared courses still need exactly the same name, because they give more points.
