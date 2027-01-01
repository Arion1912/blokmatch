---
name: check-before-commit
description: Checks the changes that are not committed yet and proposes a commit message. Use it before every commit in this project, or when the author asks if the changes are ready to commit.
---

# Check before a commit

Check the changes and report what you find. Do not change files, do not commit and do not push: the author decides.

## Steps

1. **See what changed.** Run `git status --short`, `git diff HEAD` and read new files that are not in Git yet. If nothing changed, say so and stop.
2. **Run the tests** with `npm test`. Report how many pass and fail. If a test fails, show its name and its message.
3. **Read the whole diff** and check each point:
   - It is one change. If not, say how to split it.
   - There are no secrets, API keys or real personal data.
   - Text typed by a user is shown with `textContent`, never with `innerHTML`.
   - Files in `js/logic/` do not use the page or `localStorage`.
   - There is no code that nothing uses, and no comment that is no longer true.
4. **Compare with the documentation:**
   - A changed rule is also in `docs/specification.md`, and has a test for both sides of each limit.
   - A new, moved or removed file, or a changed import, is also in the project map in `README.md`.
   - A new library or asset is in the sources in `README.md`, with its license.
5. **Propose a commit message** in the form below.

## Report

Start with one line: "Ready to commit" or "Not ready". Then list the problems, each with the file, the line and what is wrong. Name what you could not check. Do not say that something works if you did not see it work.

## Commit message

```
What changed, in at most 72 characters

Why it changed, in one to three sentences.

AI: what the agent did (agent harness and model), and what the author
decided.
Checked: only what was really checked, and by whom.
Not checked: what is still open, such as Firefox or a real phone.
```

Ask the author what they checked themselves. Do not fill that in for them.
