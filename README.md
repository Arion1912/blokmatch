# Blokmatch

**Try it online:** https://arion1912.github.io/blokmatch/

Blokmatch helps students find a study partner. It is not a dating app: you swipe on study profiles, and the order depends on how well you can study together. It works across schools, based on field of study, courses, study habits, availability and location.

I am building it as a portfolio project for the course AI in Programming.

**What should make it stand out:** the matching logic. It finds people who can really study together: at the same time, on a shared subject, and in a place that both can reach.

## Status

The screens and the navigation are there, but they are still empty.

What the app must do is in the [specification](docs/specification.md).

## Start the project

You need a browser and a local web server. The app uses JavaScript modules, and those do not work if you open `index.html` directly from a folder.

1. Clone the repository: `git clone https://github.com/Arion1912/blokmatch.git`
2. Open the folder in Visual Studio Code.
3. Install the extension Live Server, right-click `index.html` and choose "Open with Live Server".

## Project map

| File | Task | Uses |
|---|---|---|
| `index.html` | the screens and their sections | `css/style.css`, `js/main.js` |
| `css/style.css` | the layout | |
| `js/main.js` | starts the app | `js/navigation.js` |
| `js/navigation.js` | shows one screen at a time | |
| `AGENTS.md` | instructions for coding agents | |
| `CLAUDE.md` | makes Claude Code read `AGENTS.md` | `AGENTS.md` |
| `docs/specification.md` | what the app must do | |
| `docs/decisions/` | why we chose something | |

## Good to know

Blokmatch is a demo that runs completely in the browser. All other students in the app are fictional, and their swipes and messages are simulated.

## Sources

No libraries or assets are used yet.

## AI use

I build this project with an agent: Claude Code (agent harness) with Claude Opus 5.6 (model). The idea and the decisions are mine. The agent wrote the first draft of the documentation, based on my description, and the code for the screens and the navigation.

## License

[MIT](LICENSE)
