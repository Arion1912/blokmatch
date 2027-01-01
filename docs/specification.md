# Specification: BlokMatch

Version 0.12, 1 January 2027.

## 1. Goal and users

BlokMatch helps students find a study partner, at any school. It is not a dating app: the matching is about studying. Profiles do show pictures, age and gender, so that users know who they are dealing with.

The user is a student of 18 or older, in secondary, higher or adult education in Flanders or Brussels, who wants to study together, get help with a course, or share knowledge.

**Strong point:** the matching logic in section 4.

## 2. Features

### Must have

1. **Start screen and profile.** Create, view, edit and delete your own study profile, or try the demo profile. See section 3.
2. **Swipe page.** One study profile at a time. Right means interested, left means not interested. Buttons and arrow keys do the same. If a profile has several pictures, you can browse them on the card.
3. **Map.** Choose your home point, your radius and your study places.
4. **Matches.** A list of matches. Each match shows why you fit: shared moments, subjects, places or apps, and the score.
5. **Study sessions.** Add, view, edit and delete a study session with a match.
6. **Small chat.** Short messages with a match.
7. **Saved data.** Everything is still there after a reload.

### Maybe

- Undo the last swipe.
- Filters on the swipe page.

### Not included

- Real accounts, real users, or a server.
- Calls, photos or files in the chat.
- Payments for tutoring.

## 3. Profile

| Field | Input | Rule |
|---|---|---|
| Username | typed | required, 3 to 20 characters: letters, digits, dot, hyphen and underscore |
| Age | slider | whole number from 18 to 99, with buttons for one year more or less |
| I am 18 or older | checkbox | required |
| Gender | choice | required, woman or man |
| I want to study with | choice | everyone, only women, or only men |
| Profile picture | file | optional, separate from the pictures below. The user cuts a circle out of it |
| Pictures | files | required, 4 to 6 |
| Short bio | typed | optional, at most 200 characters |
| School and campus | typed | required, at most 80 characters each |
| Level | choice | required, see "Studies" below |
| Year | choice | required, depends on the level |
| Field of study | choice | required, depends on the level |
| Exact programme | typed | required, at most 80 characters |
| Courses I am studying | suggestion or typed | 1 to 8 courses, names of 2 to 60 characters, no course twice |
| For each course: chapters | typed, from and to | optional, whole numbers from 1 to 50, from ≤ to |
| For each course: I need help | yes or no | |
| Knowledge: title | suggestion or typed | 0 to 8 topics, title of 2 to 60 characters |
| For each topic: description | typed | optional, at most 300 characters |
| For each topic: level | choice | low, medium or high |
| Languages | slider for each language | Dutch, French and English: none, a little, medium, good or fluent. At least one is medium or better |
| Goal | choice | required: share knowledge, study together, or focus on my own work |
| Study difficulties | choice, or typed | 0 to 5, none twice, typed ones of 2 to 60 characters |
| Habits | choice for each habit | "I need this", "this bothers me" or "no preference", which is the default |
| Contact while studying | choice | required: call, text, or only when there is a question |
| Availability | choice | 1 or more study moments |
| Way of studying | choice | online, in person, or both |
| Apps | choice, or "other app" typed | 1 to 5 if online is possible, none twice, typed ones of 2 to 60 characters |
| Home point, radius, places | map | required if in person is possible |

**Choosing or typing:** what the app has to compare is a choice. What only a person reads is typed. The one exception is the title of a knowledge topic, because knowledge is too varied for a fixed list.

**Habits:** music, talking, jokes, background noise, snacks, frequent breaks, studying outdoors, calls. The shortcut "I need silence" marks music, talking and background noise as "this bothers me".

**Difficulties to choose from:** procrastination, concentration, planning, motivation, exam stress, understanding the material, remembering the material. They do not change the score. The card shows the difficulties that both students have.

**Study moments:** each day of the week has a morning (08:00 to 12:00), an afternoon (12:00 to 17:00) and an evening (17:00 to 22:00). That makes 21 moments.

**Shown on the card but not used in the score:** pictures, age, gender, bio, school, campus, level, year, exact programme, difficulties and contact while studying.

### Saved profiles from an older version

- A part that did not exist yet becomes empty (`null`).
- "I am 18 or older" becomes yes, because the old form already refused ages under 18.
- Old language levels change: "low" becomes "a little" and "high" becomes "good". "None" and "medium" stay.

### Start screen and account

- There is no password. Without a server the app cannot keep a password safe. See [decision 0002](decisions/0002-everything-in-the-browser.md).
- On the first visit the user chooses "Create profile" or "Try the demo profile".
- There is one profile per browser. After "Log out" the start screen shows "Continue as" with the username.
- "Delete profile" asks for confirmation and then removes everything.
- The profile has four steps: about you, your studies, how you study, and where you study.
- After saving a step, the page goes to the first step that is still empty.
- When the last empty step is saved, the profile is complete. The app then opens the swipe page and congratulates the user by username.
- After a change in a complete profile, the user stays where they are.

### Age, gender and pictures

- Someone younger than 18 cannot create a profile: 17 is refused, 18 is accepted. The slider starts at 18, so it cannot refuse anyone. That is why the user also confirms being 18 or older. The app cannot check whether this is true.
- Age is only information for the other student. It excludes nobody and does not change the score.
- "I want to study with" is not shown on the card.
- A picture can show anything, it does not have to be a face. It makes a profile more personal, but it does not prove who someone is.
- Pictures are JPEG, PNG or WebP, at most 10 MB each. The app makes them smaller before saving, because `localStorage` has little space. If they still do not fit, the app says so and keeps the old profile.
- Pictures stay in this browser. The fictional students get drawn or AI-made pictures, never photos of real people.

### Cutting out the profile picture

- The user moves a circle over the picture and changes its size. The circle always stays inside the picture.
- The largest circle is as wide as the shortest side of the picture. The smallest is 20% of that side.
- The circle can also be moved with the arrow keys.
- Only the part inside the circle is saved, not the original picture.
- The profile picture is visible next to "Profile" on every page. Without a picture, the first letter of the username is there.

### Studies

| Level | Years | Fields |
|---|---|---|
| Secondary education (SO) | 3rd grade, 7th year | secondary list |
| Associate degree (graduaat) | 1, 2, graduation | general list |
| Professional bachelor (PBA) | 1, 2, 3, graduation | general list |
| Academic bachelor (ABA) | 1, 2, 3, graduation | general list |
| Bridging or preparatory programme | 1, 2 | general list |
| Master (MA) | 1, 2, 3, graduation | general list |
| Advanced programme (banaba, manama, postgraduate) | 1, 2, graduation | general list |
| Adult education (CVO, Syntra) | 1, 2, 3 | general list |

- "Graduation" means the last year, with a thesis or a final project.
- Secondary education only has the 3rd grade and the 7th year, because users are at least 18.
- **Secondary list:** the eight study domains of Flemish secondary education, plus "cross-domain" for programmes that belong to several domains.
- **General list:** 14 groups, made for this app. It is a simplification, not the official list of study fields.
- If the user changes the level, a year or field that no longer fits becomes empty.
- Course suggestions depend on the field. The user can always type another name. The form asks for the full name, because abbreviations do not match.
- Two course names are the same if they are equal without capitals and without spaces at the start and end.
- A profile without studies or without study preferences is valid, but it is not complete.

### Location and privacy

- The map uses Leaflet and OpenStreetMap, see [decision 0001](decisions/0001-map-library.md).
- The study places are public libraries: 6 in Brussels, and 10 in each province of Flanders. Opening hours are not in the app.
- The user picks a point on the map. The app never asks for an address.
- The point stays in the user's own browser.
- The home point is never shown on another profile, and neither is the distance to it.
- The radius is a whole number from 1 to 50 km. A new profile starts at 10 km.
- Distances are in a straight line and rounded to 0.1 km, so the rule always fits the number that the user sees.
- The user picks 1 to 5 study places from a list on the map. A place outside the user's own radius cannot be picked.
- If the user moves the home point or makes the radius smaller, places that are now outside the radius are removed, and the app says which ones. With the slider this happens when the user lets go, not while dragging.
- If there is no place inside the radius, the app names the nearest one and the radius that is needed. If that is more than 50 km, it asks for another point.
- What does not fit the way of studying is not saved: no home point and places for online only, and no apps for in person only.
- If the map does not load, the app says so. The rest of the app keeps working.

## 4. Matching rules

### Rule 1: who is excluded

A student is excluded if at least one of these is true:

- **Language:** there is no language that both know at level medium or better.
- **Time:** there is no shared study moment.
- **Subject:** there is no shared field of study, no shared course, and neither can help the other.
- **Way of studying:** there is no place that both can reach, and no shared online option.
- **Gender preference:** the gender of one student does not fit what the other chose under "I want to study with". This works in both directions.

Definitions:

- **Same course:** the names are equal after removing spaces at the start and end, and ignoring capitals.
- **Can help:** student A can help student B if B needs help with a course that matches a knowledge topic of A at level medium or high, and A's goal is not "focus on my own work".
- **Matching titles:** the app compares the title of A's topic with the name of B's course. It ignores capitals and spaces at the start and end. It counts the largest number of characters, spaces included, that appear in both titles in the same order. That number divided by the length of the longest title is the similarity. At 80% or more, the titles match. The description is only for people to read.
- **Reachable place:** both want to study in person, at least one of them picked the place, and it lies inside both radiuses. A distance exactly equal to the radius counts as inside. Distance is measured in a straight line.
- **Shared online option:** both want to study online and have at least one app in common.
- **Gender preference:** "everyone" fits every gender. "Only women" fits only women, and "only men" fits only men.

| Example | Result |
|---|---|
| Different field, no shared course, but A can help B | not excluded |
| Same field, no shared course | not excluded |
| Same course, but no shared moment | excluded |
| Both know English at level medium | not excluded |
| A knows Dutch fluent and English a little, B knows English fluent | excluded |
| Place at 5.0 km, radiuses 5 km and 10 km | reachable |
| Place at 5.1 km, radiuses 5 km and 10 km | not reachable |
| No reachable place, but both use Discord and want online | not excluded |
| A is a man, and B only wants to study with women | excluded, for both |
| A is a man, and both chose "everyone" | not excluded |
| Ages 18 and 45, everything else fits | not excluded |

| Title 1 | Title 2 | Characters in order | Similarity | Match |
|---|---|---|---|---|
| Statistics | statistcs | 9 of 10 | 90% | yes |
| Databases | Database | 8 of 9 | 89% | yes |
| Statistics | Statics | 7 of 10 | 70% | no |
| Java | JavaScript | 4 of 10 | 40% | no |
| Mathematics | Math | 4 of 11 | 36% | no |
| Microeconomics | Macroeconomics | 13 of 14 | 93% | yes |

The last two rows are known limits: abbreviations do not match, and different courses with almost the same name do.

### Rule 2: the score

The score goes from 0 to 100. It is the sum of four parts.

| Part | Points | Maximum |
|---|---|---|
| Subject | same course 20, overlapping chapters in a shared course 5, one can help the other 10, same field of study 5 | 40 |
| Way of studying | only the best option counts: same picked place 20, reachable place 10, shared app 10 | 20 |
| Habits | start at 30, minus 10 for each clash, never below 0 | 30 |
| Time | 2 for each shared moment, at most 10 | 10 |

- **Same picked place:** both picked exactly the same place. This rare case gets a special label: "You picked the same place!"
- **Clash:** one student needs a habit that bothers the other. A habit counts at most once.
- Each line under Subject counts once, even with several shared courses.
- Without chapters, a shared course gives no chapter points. Chapters 1 to 3 and 3 to 5 overlap; chapters 1 to 3 and 4 to 5 do not.

| Example | Subject | Way | Habits | Time | Score |
|---|---|---|---|---|---|
| Same course, chapters and field, one can help; same picked place; 1 clash; 3 moments | 40 | 20 | 20 | 6 | 86 |
| Only one can help; shared app; no clash; 1 moment | 10 | 10 | 30 | 2 | 52 |
| Only same field; shared app; 2 clashes; 1 moment | 5 | 10 | 10 | 2 | 27 |

### Rule 3: the order on the swipe page

- Excluded students are not shown.
- The highest score comes first. Equal scores are ordered by username, then by id.
- A student you already swiped does not come back. A match stays a match, also if you change your profile later.
- If your profile is not complete, the page says which parts are missing.
- The card explains the score: what you share, which habits clash, and the points of each part.
- If nobody is left, the page says so and suggests a larger radius or more study moments.

### Rule 4: when it is a match

It is a match if you swipe right and the other student is interested too. The other students are simulated: they are interested if the score is 50 or higher. A score of 49 gives no match, a score of 50 does.

- The other student answers after a random time of 5 to 20 seconds. The user can continue swiping.
- A match gives a message on every page. If the other student is not interested, the user hears nothing.
- An answer from a student who is not in the app gives no message.
- The score at the moment of the swipe counts.
- If the app is closed or the user is logged out, the answer is there when the user comes back.

### Rule 5: study sessions

A session has a match, a date, a start and end time, a course, a place or app, and an optional note of at most 200 characters.

- The start may not be in the past, and the end is after the start.
- The start falls inside a shared study moment. The start of a moment is included, the end is not: 12:00 belongs to the afternoon.
- The session ends at 22:00 at the latest.
- The place is reachable for both, or the app is shared.
- Two sessions may not overlap. A session may start at the moment another one ends.
- The course is a choice from the courses of both students together.
- A session is past when its end is over. Past sessions stay visible.
- A session can be edited until it starts. After that, the user can only delete it.
- A planned session stays if the user changes the profile, even if it no longer fits. The app only checks it again when the user edits it.

## 5. Chat

- It is only available after a match.
- A message has 1 to 200 characters. A message with only spaces is refused.
- Replies are simulated, and the page says so.

## 6. Data

- There are 30 fictional students, near libraries in Brussels and every province of Flanders. They have drawn portraits.
- The languages of a fictional student fit the place of the school. In Brussels, French is fluent and Dutch is medium or good. In Flanders, Dutch is fluent and French is medium at most. French can be better near Brussels or the language border (Halle, Schepdaal and Kortrijk), or if the student can explain French.
- Everything is stored in `localStorage`, in this browser only.
- On the first visit the start screen shows a few fictional students, and the demo profile is one click away.
- If the stored data is damaged, the app starts again with the sample data and says so. A match, or a swipe that waits for an answer, with an incomplete profile is also damaged data.
- The app asks the user not to enter real personal data.
- Text typed by the user is always shown as plain text.
- Study places are fictional or public, never a private business without permission.

## 7. Quality

- On a wide screen, a student on the swipe page has two frames: the pictures on the left and the text on the right. They move together.
- Works on a phone from 360 px wide and on a laptop, in Chrome and Firefox.
- Every wrong or empty input gives a clear message next to the field.
- Everything works with the keyboard.
- Animations are short, and are turned off if the user prefers reduced motion.
