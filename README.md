# Security+ online class

**Open the class: https://gumbobb.github.io/security-plus-course/**

A self-paced class for the CompTIA Security+ SY0-801 exam. It covers all 27 exam objectives in five domains. Every objective has a reading, diagrams, YouTube videos, a hands-on activity, and a mini-quiz. The class also has flashcards, domain checkpoints, a timed practice exam, a searchable reference, and progress tracking.

It is plain HTML, CSS, and JavaScript. There is nothing to install and nothing to build.

## How it is published

GitHub Pages serves this repository at the address above. Each change to the `main` branch updates the site in a minute or two.

To publish your own copy, put these files in a public repository. Go to **Settings > Pages**, set Source to **Deploy from a branch**, Branch to **main**, and folder to **/ (root)**, then save.

The videos need a real web address. If you open `index.html` straight from a folder, everything works except the video player, and each video becomes a link to YouTube instead.

## Change things later

Edit a file on GitHub (pencil icon) and commit.

| To change | Edit |
|---|---|
| A reading, activity, quiz question, or key term | That objective's file in `lessons/`, for example `lessons/1-3.js` for objective 1.3 |
| Which videos a lesson shows | The `videos` list in that lesson file |
| A video's title, length, or exam version | The `VIDEOS` list in `assets/course.js` |
| The passing score, or the length of the exam | The top of `assets/course.js` and `EXAMS` in `assets/quiz.js` |
| Colors and layout | `assets/style.css` |

To add a video: copy the ID from its YouTube address (the part after `watch?v=`), add a line for it to `VIDEOS`, then add the ID to the lesson's `videos` list.

In quiz questions, the right answer always comes first in the file. The page mixes the order when it shows the question.

## What is in each folder

- `index.html` loads everything
- `.nojekyll` is an empty file that tells GitHub to serve the files exactly as they are
- `lessons/` has one file for each objective, `1-1.js` to `5-6.js`
- `assets/course.js` has the course settings, the five domains, and the video list
- `assets/app.js` has the pages: map, lessons, checkpoints, flashcards, and progress
- `assets/activities.js`, `assets/quiz.js`, and `assets/shell.js` run the activities, the quizzes and practice exam, and the practice command line
- `assets/reference.js` has the acronyms, ports, frameworks, and lists
- `assets/fonts/` has the fonts (Atkinson Hyperlegible, SIL Open Font License), so nothing loads from a font service

## Progress and privacy

Progress is saved only in the browser that a student uses. Nothing is sent anywhere, and there are no accounts. On the Progress page, a student can copy a report to turn in, or copy a code to move to another device. YouTube has its own privacy policy for the videos. To use its privacy mode, change `videoHost` at the top of `assets/course.js` to `https://www.youtube-nocookie.com`.

## Accessibility

The class works with a keyboard and with screen readers. It has a skip link, visible focus, labeled diagrams, light and dark colors, and layouts for phones. Color is never the only way that something is shown. Captions come from YouTube.

## Notes

Not affiliated with or endorsed by CompTIA. Security+ is a trademark of CompTIA, Inc. The questions are original practice questions, not real exam questions. Videos belong to their creators.
