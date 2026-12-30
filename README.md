# Blokmatch

**Try it online:** https://arion1912.github.io/blokmatch/

Blokmatch helps students find a study partner. It is not a dating app: you swipe on study profiles, and the order depends on how well you can study together. It works across schools, based on field of study, courses, study habits, availability and location.

I am building it as a portfolio project for the course AI in Programming.

**What should make it stand out:** the matching logic. It finds people who can really study together: at the same time, on a shared subject, and in a place that both can reach.

## Status

You can create, edit and delete the account part of a profile, or try a demo profile. The other screens are still empty.

What the app must do is in the [specification](docs/specification.md).

## Start the project

You need a browser and a local web server. The app uses JavaScript modules, and those do not work if you open `index.html` directly from a folder.

1. Clone the repository: `git clone https://github.com/Arion1912/blokmatch.git`
2. Open the folder in Visual Studio Code.
3. Install the extension Live Server, right-click `index.html` and choose "Open with Live Server".

## Run the tests

You need Node.js. There is nothing to install.

```
npm test
```

This runs all files in `tests/` with `node:test`, the test tool that is part of Node.js.

## Project map

| File | Task | Uses |
|---|---|---|
| `index.html` | the screens and their sections | `css/style.css`, `js/main.js` |
| `css/style.css` | the layout | |
| `assets/demo/` | drawings for the demo profile | |
| `js/main.js` | starts the app and connects its parts | all files below, except `picture-file.js` and `logic/` |
| `js/navigation.js` | shows one screen at a time | |
| `js/start-screen.js` | the buttons on the start screen | |
| `js/account-form.js` | the form for the account and the pictures | `js/picture-file.js`, `js/logic/account-rules.js`, `js/logic/picture-rules.js` |
| `js/picture-file.js` | turns a picture file into a small JPEG | `js/logic/picture-rules.js` |
| `js/demo-profile.js` | the fictional demo profile | `assets/demo/` |
| `js/storage.js` | saves and loads the data | `js/logic/account-rules.js` |
| `js/logic/account-rules.js` | checks the account fields | |
| `js/logic/picture-rules.js` | checks a picture file, and calculates its new size | |
| `tests/` | tests for `js/logic/` and `js/storage.js` | the files they test |
| `package.json` | the command for the tests | |
| `AGENTS.md` | instructions for coding agents | |
| `CLAUDE.md` | makes Claude Code read `AGENTS.md` | `AGENTS.md` |
| `docs/specification.md` | what the app must do | |
| `docs/decisions/` | why we chose something | |

## Good to know

Blokmatch is a demo that runs completely in the browser. All other students in the app are fictional, and their swipes and messages are simulated.

## Sources

- The drawings in `assets/demo/` were made for this project with AI (Claude Opus 5.6). They fall under the license of this project.

No libraries are used yet.

## AI use

I build this project with an agent: Claude Code (agent harness) with Claude Opus 5.6 (model). The idea and the decisions are mine. The agent wrote the first draft of the documentation, based on my description, the code, the tests and the drawings.

## License

[MIT](LICENSE)
