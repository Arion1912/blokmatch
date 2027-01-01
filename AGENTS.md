# Instructions for agents

BlokMatch is a web app that helps students find a study partner. It is a school project and a demo: everything runs in the browser.

## Where things are

- `docs/specification.md`: what the app must do. Read the matching section before you change code.
- `docs/decisions/`: why we chose something.
- `README.md`: how to start the project, and the task of each file.

## Working agreements

- HTML, CSS and JavaScript modules, without a framework or a build step.
- Code, comments, documentation and commit messages are in English.
- One task per file. Business logic never touches the page and never reads `localStorage`.
- One work package at a time. Give a plan first, and wait for approval before you write code.
- Expected values in tests come from the specification, not from the code.
- If the specification is unclear or incomplete, ask. Do not make up a rule.
- Update `README.md` when you add, move or remove a file.
- Keep the code simple: the author must be able to explain every file.

## Not allowed

- `innerHTML` for text typed by a user. Use `textContent`.
- API keys, real personal data, or photos of real people.
- A new library without asking first. Its license must be in `README.md`.
- Rewriting the Git history.
- Writing the work log. The author does that.

## Commits

- Use the skill `check-before-commit` (in `.claude/skills/`) before every commit.
- One change per commit. The message says what changed and why.
- Add what the agent did, what was checked, and what was not checked.
