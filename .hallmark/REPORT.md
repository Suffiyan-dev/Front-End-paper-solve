# PaperSolve design upgrade: report

Branch `design/upgrade`. The theme is Night Desk: dark graphite by default, with a light daytime option in Settings.

Screenshots:
- Before: `.hallmark/screens-before/` (desktop and mobile).
- After: `.hallmark/screens-after/final/`, which holds every page and every answer state at 375, 768 and 1440 px, in dark and light (120 images). Files are named `<page or state>-<theme>-<width>.png`.

## Checks

| Check | Result |
|---|---|
| `npm run build` | passes |
| Horizontal scroll, 120 screens | none |
| Console errors or warnings | none |
| WCAG AA text contrast, both themes | every text and background token pair is 4.5:1 or more |
| Field and control borders | 3:1 or more (new `field` token) |
| Keyboard | every visible control on every page is reached by Tab and shows a focus ring (375 and 1440 px) |
| Images | both `<img>` tags have a width and height; the chat photo is lazy-loaded |
| Hallmark sloplint | 0 FAIL in routed code. The 20 FAILs left are all in `App.tsx`/`App.css`, `DesignSystem.tsx` and `VisualIdentity.tsx`, which no route uses (see "Waiting on you") |
| oxlint | warnings only, no errors |

## What changed, page by page

- **Design system:** colour, type, radius and motion tokens live in `src/tokens.css`, wired into Tailwind 4. Components use no hex values and no arbitrary sizes. Amber means the student: your question, your marks, the main button. Cool blue means the mark scheme: ticks, marking points, sources. The font is Host Grotesk, with Atkinson Hyperlegible Mono for marks and units.
- **Home `/` (new):**
  - The hero has the lamp-and-answer-sheet figure. Moving the pointer or a finger moves the lamp, and each answer line it lights earns its mark. The figure stays still under reduced motion.
  - Below the hero:
    - a sample marked answer
    - the subject table, read live from `/subjects`; only Physics 5054 and Maths 4024 are available, and the rest say "Coming soon"
    - a plain note for parents and teachers about what the product is and isn't
- **Subjects without the server:** if `/subjects` doesn't answer, the app uses a built-in list (`src/lib/catalogue.ts`) matching the backend's configs, and says so with a "Check again" link. When the server answers, its list wins and planned boards are added after it.
- **Boards and levels:** the exam board and level steps are always shown. Cambridge is selected. Federal Board (FBISE), Punjab boards (BISE) and Cambridge A Level are listed as "Coming soon" and can't be picked.
- **Marks:** a 1 to 20 slider with − and + for exact steps. A question that ends with its marks, like `[3]`, sets the slider by itself, on the dashboard and in the workspace.
- **Dashboard:** one form with one Solve button:
  1. Pick the subject.
  2. Set the marks.
  3. Paste the question, or use a photo.

  The separate "Ready to Solve" step is gone. Coming-soon subjects are shown but can't be picked.
- **Workspace and answer view:**
  - The answer reads like a marked exam script, in four sections:
    - Exam-ready answer
    - What earns the marks: each point is ticked in a blue margin with its mark
    - Common mistakes, with the source of the advice
    - Diagram to draw, shown only when the question needs one
  - Every `/ask` state has its own card: answered, needs_info (marks or figure), greeting, out_of_scope, unsupported, busy, error and network failure.
  - The loading state shows four steps.
  - The sidebar starts closed on phones.
- **Settings:** the Appearance setting now really switches the theme (dark, light or system). Everything else is kept.
- **Log in, Sign up, Forgot password:**
  - All three share one layout.
  - The invented "thousands of students" line is gone.
  - The Google button says it isn't connected yet.

## Changes to fields, props and routes

The question form keeps its field names, types and state variables. These are the changes:

1. `AnswerCard` takes `response, marks, onCopy, onRegenerate, onUnavailable, showActions`, so it can render the real `/ask` response.
2. `ExamConfigurator` no longer has the "Ready to Solve" button. It calls `onConfigComplete` as soon as the choice is complete and gains `onIncomplete` and `preset`.
3. `ImageUploader` no longer shows the fake processing steps and gains a `disabled` prop. `onSolve` is unchanged.
4. `Composer`'s `onSend(text, image?)` gains an optional image.
5. `Message` gains `imageUrl, request, pending, response, failure`. The old fields are kept.
6. Settings' account fields now start empty instead of showing a made-up name.
7. `/` shows the new homepage. It used to redirect to `/login`.
8. `tailwind.config.js` was deleted, because Tailwind 4 never read it.

## Placeholders to replace

| Where | What |
|---|---|
| Workspace sidebar history | example questions, labelled as examples |
| Dashboard, "Recent questions" and "Continue" | example items, labelled as examples |
| Sidebar and Settings | "Student / Preview, not signed in" until sign-in exists |
| Home footer | contact email placeholder |
| `src/mocks/askResponses.ts` | sources read "MOCK past paper reference" |
| Log in and Sign up | "Continue with Google", with Google's logo, which isn't connected yet |
| `src/lib/catalogue.ts` | the planned boards, levels and subjects (FBISE, Punjab boards, Cambridge A Level): confirm these are the ones you plan |
| Simplify, Explain further, Save, Report a mistake | buttons that show "not available yet" |

## Connecting the real `/ask`

1. Add `VITE_USE_MOCK_ASK=false` to `.env.local`, and set `VITE_API_URL` if the API isn't at `http://localhost:8000`. Restart `npm run dev`. That is the only switch: everything goes through `ask()` in `src/lib/ask.ts`, whose types mirror the FastAPI response.
2. Photos: the backend has no image endpoint, so a photo is currently only shown in the chat. When an endpoint exists, send it from `ask()`; the image is already passed through `onSend`.
3. needs_info: the backend doesn't say which detail is missing, so `missingDetail()` guesses from the message text. Have the backend return a `missing: "marks" | "figure"` field and read that instead.
4. Maths `answer_latex`: it is currently shown as plain text. Lazy-load KaTeX in `AnswerCard` if you want it typeset.
5. The mock answers have a fixed 2 to 4 marking points whatever marks you pick; the real `/ask` writes one per mark.
6. Delete `src/mocks/` once the real API is in use; nothing else imports it.

## Waiting on you

`src/App.tsx`, `src/App.css`, `src/DesignSystem.tsx` and `src/VisualIdentity.tsx` aren't used by any route and hold the old style. I haven't deleted them.
