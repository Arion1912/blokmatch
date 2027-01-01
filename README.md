# BlokMatch

**Try it online:** https://arion1912.github.io/blokmatch/

BlokMatch helps students find a study partner. It is not a dating app: you swipe on study profiles, and the order depends on how well you can study together. It works across schools, based on field of study, courses, study habits, availability and location.

It is for students of 18 or older in Flanders and Brussels. I made it as a portfolio project for the course AI in Programming.

**What makes it stand out:** the matching logic. It finds people who can really study together, in four steps:

1. **Who fits at all?** Two students need a language, a study moment, and a place or app in common. They also need the same field or course, or one of them can help the other. And each must fit who the other wants to study with.
2. **How well?** A score from 0 to 100: subject 40, place or app 20, habits 30 and time 10.
3. **In which order?** The highest score comes first.
4. **Why?** The card shows what you share, which habits clash and how the score is made.

Students type what they know themselves, so a typing mistake such as "Statistcs" must not hide somebody who can help with Statistics. The app compares these titles by their characters in the same order, see [decision 0003](docs/decisions/0003-matching-titles.md). The rules are in `js/logic/`, apart from the page, and each rule has tests.

## What you can do

You can create, edit and delete a profile with an account, your studies, how you like to study and where, or try a demo profile. On Discover you swipe on fictional students, with a score and the reasons why you fit. With a match you can plan, edit and delete study sessions, and send messages in a small chat with simulated replies.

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
| `index.html` | the screens and their sections | the files in `css/`, `js/main.js` |
| `css/base.css` | colours, text and what every screen uses | |
| `css/layout.css` | header, navigation, screens and footer | |
| `css/forms.css` | fields, buttons, sliders and choice cards | |
| `css/languages.css` | the language sliders with the moving face | |
| `css/places.css` | the map and the list of places | |
| `css/pictures.css` | picture frames, the avatar and the crop dialog | |
| `css/student-card.css` | the card of a student | |
| `css/discover.css` | the swipe buttons | |
| `css/matches.css` | the list of matches and the chat | |
| `css/match-notice.css` | the message about a new match | |
| `css/start.css` | the first screen | |
| `assets/demo/` | drawings for the demo profile and the pictures of students | |
| `assets/students/` | drawn portraits of the fictional students | |
| `assets/flags/` | flags for the languages | |
| `lib/leaflet/` | the map library, with its license | |
| `assets/logo/` | the logo, its round part and the icon in the browser tab | |
| `assets/background.svg` | the pattern behind the pages | |
| `assets/icons/` | the icons in one file, with their license | |
| `js/main.js` | starts the app and connects its parts | `js/navigation.js`, `js/start-screen.js`, `js/avatar.js`, the four forms, `js/profile-steps.js`, `js/swipe-page.js`, `js/matches-page.js`, `js/match-notice.js`, `js/sessions-page.js`, `js/demo-profile.js`, `js/students.js`, `js/storage.js`, `js/logic/answers.js`, `js/logic/profile-steps.js` |
| `js/navigation.js` | shows one screen at a time | |
| `js/start-screen.js` | the start screen | `js/students.js` |
| `js/swipe-page.js` | the Discover screen | `js/student-card.js`, `js/card-drag.js`, `js/students.js`, `js/logic/ranking.js` |
| `js/matches-page.js` | the Matches screen | `js/chat.js`, `js/student-card.js`, `js/students.js`, `js/logic/ranking.js` |
| `js/match-notice.js` | the message about a new match, on every page | |
| `js/chat.js` | the chat with one match | `js/form-fields.js`, `js/logic/chat-rules.js` |
| `js/sessions-page.js` | the Sessions screen | `js/session-form.js`, `js/session-list.js`, `js/students.js`, `js/logic/ranking.js`, `js/logic/session-rules.js` |
| `js/session-form.js` | the form to plan or edit a session | `js/form-fields.js`, `js/logic/session-rules.js`, `js/logic/preference-options.js` |
| `js/session-list.js` | shows sessions in a list | `js/icons.js`, `js/logic/session-rules.js` |
| `js/student-card.js` | makes the card of a student | `js/icons.js`, `js/logic/reasons.js`, `js/logic/score.js`, `js/logic/study-options.js` |
| `js/card-drag.js` | drags a card with a finger or a mouse | |
| `js/account-form.js` | the form for the account | `js/age-slider.js`, `js/picture-fields.js`, `js/crop-dialog.js`, `js/form-fields.js`, `js/logic/account-rules.js` |
| `js/picture-fields.js` | adding and removing pictures in the account form | `js/crop-dialog.js`, `js/picture-file.js`, `js/form-fields.js`, `js/logic/account-rules.js`, `js/logic/picture-rules.js` |
| `js/crop-dialog.js` | the window to cut a circle out of a picture | `js/picture-file.js`, `js/logic/crop-rules.js` |
| `js/avatar.js` | the round picture next to "Profile" | |
| `js/age-slider.js` | the slider for the age | `js/logic/account-rules.js` |
| `js/profile-steps.js` | shows the steps of the profile and goes to the next one | `js/logic/profile-steps.js` |
| `js/icons.js` | makes an icon | `assets/icons/` |
| `js/choice-cards.js` | cards with an icon to choose one option | `js/icons.js` |
| `js/study-form.js` | the form for the studies | `js/choice-cards.js`, `js/course-list.js`, `js/knowledge-list.js`, `js/form-fields.js`, `js/logic/study-options.js`, `js/logic/study-rules.js` |
| `js/course-list.js` | the courses in the studies form | `js/row-list.js`, `js/form-fields.js`, `js/logic/study-rules.js` |
| `js/knowledge-list.js` | the knowledge topics in the studies form | `js/row-list.js`, `js/form-fields.js`, `js/logic/study-options.js`, `js/logic/study-rules.js` |
| `js/preference-form.js` | the form for how you study | `js/choice-cards.js`, `js/icons.js`, `js/language-sliders.js`, `js/choice-list.js`, `js/moment-table.js`, `js/form-fields.js`, `js/logic/preference-options.js`, `js/logic/preference-rules.js` |
| `js/language-sliders.js` | the language sliders with a flag and a face | `assets/flags/`, `js/logic/preference-options.js` |
| `js/location-form.js` | the form for where you study | `js/study-map.js`, `js/place-list.js`, `js/choice-cards.js`, `js/choice-list.js`, `js/form-fields.js`, `js/logic/location-rules.js` |
| `js/study-map.js` | draws the map | `lib/leaflet/`, `js/logic/places.js` |
| `js/place-list.js` | the list of places inside the radius | `js/logic/location-rules.js` |
| `js/choice-list.js` | choices with checkboxes, plus typed ones | `js/row-list.js`, `js/form-fields.js`, `js/logic/checks.js` |
| `js/moment-table.js` | the table with study moments | `js/logic/preference-options.js` |
| `js/row-list.js` | a list in a form where rows can be added and removed | |
| `js/form-fields.js` | helpers for fields and their messages | |
| `js/picture-file.js` | turns a picture file into a small JPEG | `js/logic/picture-rules.js` |
| `js/demo-profile.js` | the fictional demo profile | `assets/demo/` |
| `js/students.js` | the 30 fictional students | `assets/students/`, `assets/demo/`, `js/logic/location-rules.js`, `js/logic/preference-options.js` |
| `js/storage.js` | saves and loads the data | `js/logic/older-profile.js`, and the files in `js/logic/` with rules for the saved data |
| `js/logic/checks.js` | small checks that several rule files use | |
| `js/logic/account-rules.js` | checks the account fields | `js/logic/checks.js` |
| `js/logic/study-options.js` | the levels, years, fields and course suggestions | |
| `js/logic/study-rules.js` | checks the studies fields | `js/logic/checks.js`, `js/logic/study-options.js` |
| `js/logic/preference-options.js` | the languages, goals, difficulties, habits and study moments | |
| `js/logic/preference-rules.js` | checks how you study | `js/logic/checks.js`, `js/logic/preference-options.js` |
| `js/logic/places.js` | the study places | |
| `js/logic/distance.js` | calculates distances | |
| `js/logic/location-rules.js` | checks where you study | `js/logic/checks.js`, `js/logic/distance.js`, `js/logic/places.js` |
| `js/logic/title-match.js` | compares two titles, at least 80% the same is a match | |
| `js/logic/shared.js` | finds what two students have in common | `js/logic/title-match.js`, `js/logic/distance.js` and the rules and options above |
| `js/logic/exclusion.js` | decides who cannot study together, and why | |
| `js/logic/score.js` | calculates the score from 0 to 100 | |
| `js/logic/ranking.js` | the order on the swipe page, and what is a match | `js/logic/shared.js`, `js/logic/exclusion.js`, `js/logic/score.js` |
| `js/logic/session-rules.js` | checks a study session | `js/logic/location-rules.js`, `js/logic/preference-options.js`, `js/logic/checks.js` |
| `js/logic/profile-steps.js` | finds the next empty step of the profile | |
| `js/logic/answers.js` | when the other student answers a swipe | |
| `js/logic/chat-rules.js` | checks a message and chooses a reply | |
| `js/logic/reasons.js` | explains what two students have in common | `js/logic/location-rules.js`, `js/logic/preference-options.js` |
| `js/logic/crop-rules.js` | calculates the part that is cut out of a picture | |
| `js/logic/older-profile.js` | makes a profile from an older version fit | |
| `js/logic/picture-rules.js` | checks a picture file, and calculates its new size | |
| `tests/` | tests for `js/logic/`, `js/storage.js`, `js/demo-profile.js`, `js/students.js` and the icons | the files they test |
| `package.json` | the command for the tests | |
| `AGENTS.md` | instructions for coding agents | |
| `CLAUDE.md` | makes Claude Code read `AGENTS.md` | `AGENTS.md` |
| `.claude/skills/check-before-commit/` | my own skill: an agent checks the changes before a commit | `README.md`, `docs/specification.md` |
| `docs/specification.md` | what the app must do | |
| `docs/decisions/` | why we chose something | |

## Good to know

BlokMatch is a demo that runs completely in the browser. All other students in the app are fictional, and their swipes and messages are simulated. What that means, and what a real app would do on a server, is in [decision 0002](docs/decisions/0002-everything-in-the-browser.md).

Known limits:

- Use the app in one tab. If it is open in two tabs, the last one that saves overwrites the other.
- The map needs an internet connection.
- Abbreviations do not match, and different courses with almost the same name do.

## Sources

- The logo in `assets/logo/` is my own design. I drew it on paper and used Google Gemini to turn a photo of my drawing into a digital picture. Claude only made the background transparent.
- The drawings in `assets/demo/` and `assets/students/`, the flags in `assets/flags/` and the face in `index.html` were made for this project with AI (Claude Opus 5.6). They fall under the license of this project.
- The icons in `assets/icons/` and `assets/background.svg` come from [Lucide](https://lucide.dev) 1.97.0 (ISC License, a part under the MIT License). The full text is in `assets/icons/LICENSE.txt`.
- The map uses [Leaflet](https://leafletjs.com) 1.9.4 (BSD 2-Clause License, see `lib/leaflet/LICENSE`). It is copied into this project, so nothing has to be installed.
- The map pictures, and the names and positions of the libraries in `js/logic/places.js`, come from [OpenStreetMap](https://www.openstreetmap.org/copyright), © OpenStreetMap contributors (Open Database License). Where OpenStreetMap only says "Bibliotheek", the name of the town was added by hand.

## AI use

I built this project with an agent: Claude Code (agent harness) with Claude Opus 5.6 (model). The idea and the decisions are mine. The agent wrote the code, the tests, the drawings and the first draft of the documentation, based on my description. It also reviewed the code, and I decided for each point if it had to change. Each commit says what the agent did, and what was checked or not.

I asked a separate AI chat to explain a part of the code to me. Google Gemini worked out the logo that I drew on paper.

## License

[MIT](LICENSE)
