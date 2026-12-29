# Specification: Blokmatch

Version 0.2, 29 December 2026.

## 1. Goal and users

Blokmatch helps students find a study partner, at any school. It is not a dating app: the matching is about studying. Profiles do show pictures, age and gender, so that users know who they are dealing with.

The user is a student in higher education, 18 or older, who wants to study together, get help with a course, or share knowledge.

**Strong point:** the matching logic in section 4.

## 2. Features

### Must have

1. **Profile.** Create, view and edit your own study profile. Clearing it resets the app to the sample data.
2. **Swipe page.** One study profile at a time. Right means interested, left means not interested. Buttons and arrow keys do the same. If a profile has several pictures, you can browse them on the card.
3. **Map.** Choose your home point, your radius and your study places.
4. **Matches.** A list of matches. Each match shows why you fit: shared moments, subjects, places or apps, and the score.
5. **Study sessions.** Add, view, edit and delete a study session with a match.
6. **Small chat.** Short messages with a match, meant for sharing contact details and moving to another app.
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
| First name | typed | required, 1 to 30 characters |
| Age | typed | required, whole number from 18 to 99 |
| Gender | choice | required, woman or man |
| I want to study with | choice | everyone, only women, or only men |
| Profile picture | file | required |
| Extra pictures | files | optional, at most 3 |
| Short bio | typed | optional, at most 200 characters |
| School and campus | typed | required, at most 80 characters each |
| Level | choice | associate degree, professional bachelor, academic bachelor, master |
| Year | choice | 1 to 5 |
| Field of study | choice | fixed list, for example IT, Health, Business |
| Exact programme | typed | required, at most 80 characters |
| Courses I am studying | choice, or "other course" typed | 1 to 8 courses |
| For each course: chapters | from and to | optional, whole numbers from 1 to 50, from ≤ to |
| For each course: I need help | yes or no | |
| Courses I know | choice, or "other course" typed | 0 to 8, each with level low, medium or high |
| Goal | choice | share knowledge, study together, or focus on my own work |
| Study difficulties | typed | optional, at most 200 characters |
| Habits | choice for each habit | "I need this", "this bothers me" or "no preference" |
| Contact while studying | choice | call, text, or only when there is a question |
| Availability | choice | 1 or more study moments |
| Way of studying | choice | online, in person, or both |
| Apps | choice | at least 1 if online is possible |
| Home point, radius, places | map | required if in person is possible |

**Habits:** music, talking, jokes, background noise, snacks, frequent breaks, studying outdoors, calls. The shortcut "I need silence" marks music, talking and background noise as "this bothers me".

**Study moments:** each day of the week has a morning (08:00 to 12:00), an afternoon (12:00 to 17:00) and an evening (17:00 to 22:00). That makes 21 moments.

**Shown on the card but not used in the score:** pictures, age, gender, bio, school, campus, level, year, exact programme, difficulties and contact while studying.

### Age, gender and pictures

- Someone younger than 18 cannot create a profile: 17 is refused, 18 is accepted. The app cannot check whether the age is true.
- Age is only information for the other student. It excludes nobody and does not change the score.
- "I want to study with" is not shown on the card.
- A picture can show anything, it does not have to be a face. It makes a profile more personal, but it does not prove who someone is.
- Pictures are JPEG, PNG or WebP, at most 10 MB each. The app makes them smaller before saving, because `localStorage` has little space. If they still do not fit, the app says so and keeps the old profile.
- Pictures stay in this browser. The fictional students get drawn or AI-made pictures, never photos of real people.

### Location and privacy

- The user picks a point on the map. The app never asks for an address.
- The home point is never shown on another profile, and neither is the distance to it.
- The radius is a whole number from 1 to 50 km.
- The user picks 1 to 5 study places from a list on the map. A place outside the user's own radius cannot be picked.
- If the user moves the home point or makes the radius smaller, places that are now outside the radius are removed, and the app says so.

## 4. Matching rules

### Rule 1: who is excluded

A student is excluded if at least one of these is true:

- **Time:** there is no shared study moment.
- **Subject:** there is no shared field of study, no shared course, and neither can help the other.
- **Way of studying:** there is no place that both can reach, and no shared online option.
- **Gender preference:** the gender of one student does not fit what the other chose under "I want to study with". This works in both directions.

Definitions:

- **Same course:** the names are equal after removing spaces at the start and end, and ignoring capitals.
- **Can help:** student A can help student B if B needs help with a course that A knows at level medium or high, and A's goal is not "focus on my own work".
- **Reachable place:** both want to study in person, at least one of them picked the place, and it lies inside both radiuses. A distance exactly equal to the radius counts as inside. Distance is measured in a straight line.
- **Shared online option:** both want to study online and have at least one app in common.
- **Gender preference:** "everyone" fits every gender. "Only women" fits only women, and "only men" fits only men.

| Example | Result |
|---|---|
| Different field, no shared course, but A can help B | not excluded |
| Same field, no shared course | not excluded |
| Same course, but no shared moment | excluded |
| Place at 5.0 km, radiuses 5 km and 10 km | reachable |
| Place at 5.1 km, radiuses 5 km and 10 km | not reachable |
| No reachable place, but both use Discord and want online | not excluded |
| A is a man, and B only wants to study with women | excluded, for both |
| A is a man, and both chose "everyone" | not excluded |
| Ages 18 and 45, everything else fits | not excluded |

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
- The highest score comes first. Equal scores are ordered by first name, then by id.
- A student you already swiped does not come back.
- If nobody is left, the page says so and suggests a larger radius or more study moments.

### Rule 4: when it is a match

It is a match if you swipe right and the other student is interested too. The other students are simulated: they are interested if the score is 50 or higher. A score of 49 gives no match, a score of 50 does.

### Rule 5: study sessions

A session has a match, a date, a start and end time, a course, a place or app, and an optional note of at most 200 characters.

- The start may not be in the past, and the end is after the start.
- The start falls inside a shared study moment. The start of a moment is included, the end is not: 12:00 belongs to the afternoon.
- The session ends at 22:00 at the latest.
- The place is reachable for both, or the app is shared.
- Two sessions may not overlap. A session may start at the moment another one ends.

## 5. Chat

- It is only available after a match.
- A message has 1 to 200 characters. A message with only spaces is refused.
- "Share contact" puts an app and a username in the chat.
- Replies are simulated, and the page says so.

## 6. Data

- Everything is stored in `localStorage`, in this browser only.
- On the first visit the app shows a sample profile and fictional students.
- If the stored data is damaged, the app starts again with the sample data and says so.
- The app asks the user not to enter real personal data.
- Text typed by the user is always shown as plain text.
- Study places are fictional or public, never a private business without permission.

## 7. Quality

- Works on a phone from 360 px wide and on a laptop, in Chrome and Firefox.
- Every wrong or empty input gives a clear message next to the field.
- Everything works with the keyboard.
- Animations are short, and are turned off if the user prefers reduced motion.

## 8. Open questions

1. Which map do we use: a library with real map tiles, or our own drawn map?
