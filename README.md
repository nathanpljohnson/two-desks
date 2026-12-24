# Two Desks

A hardcoded game about working on AI in the U.S. Senate. You pick a job: *Not Yet* (advisor to a senator) or *The Quiet Score* (committee policy director). Each has two chapters. No AI runs inside it.

- Play: `npm run dev`. The built version (`npm run build`) works offline once it's been opened, and can be added to a phone's home screen.
- Check the story: `npm test`
- Each story's words live in its own folder, `src/notyet/` and `src/quiet/`: `story.ts`, `docs.ts`, `notebook.ts`, `debrief.ts`. Chapter 2 is in the `two*.ts` files there, and `index.ts` lists the chapters. `who.ts` holds the name cards, and `guide.ts` and `two-guide.ts` hold the "Where things stand" lines, the lessons and which decisions the debrief opens with. The rules that run them are in `src/engine.ts`.
- Saves stay in the browser under `not-yet.v1` and `quiet-score.v1`.

Pictures are drawn in `src/art.ts`. `src/cast.ts` says who's in each scene, and `src/beats.ts` cuts the text into short lines.

The people, companies and bills are invented. The procedure is researched, but no Senate staffer has reviewed it, so don't rely on it as advice.
