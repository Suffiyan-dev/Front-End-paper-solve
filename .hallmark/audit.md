# PaperSolve front end: design audit (before)

Hallmark `audit` (sloplint, genre editorial, 6 routes) + Unslop signs audit, merged and ranked.
Machine output: `.hallmark/before.txt` (73 FAIL, 4 REFLEX, 22 WARN). Screenshots: `.hallmark/screens-before/` (1440 and 375).

## Read
- For: a student pastes an exam question and its marks and gets a full-marks answer. One action: solve a question.
- Works and stays: the progressive board > level > subject > marks picker driven by GET /subjects; honest "Coming soon" / "Beta" states; the marks slider idea; the workspace shell (sidebar + context bar + composer).
- Reads as generated: stock Tailwind indigo, tracked-caps labels everywhere, transition-all, blurred orbs, rainbow subject chips, a generic chat answer card.
- Broken: mobile workspace opens with the drawer covering the page; login headline is navy on indigo; no animation class works; button nested in button.

## Ranked problems

### 1. Trust and honesty (product-breaking)
1. Copy claims subjects that don't exist: "Photosynthesis Process / Biology" in Recent Activity (`src/components/dashboard/RecentActivity.tsx:15`), the photosynthesis example in the question box (`src/pages/Dashboard.tsx:104`). Biology is not offered.
2. "Sign in with Google" button for a feature that doesn't exist (`src/pages/Login.tsx`, `src/pages/Signup.tsx`).
3. "AI-powered calibration" badge, "examiner-calibrated response", "professionally structured answer": hype instead of what it does (`Dashboard.tsx:68,58`, `EmptyState.tsx:31`).
4. The answer view is not the product: it shows Formula / Substitution / Calculation boxes, none of the four real sections (exam-ready answer, what earns the marks, common mistakes, diagram) (`src/components/chat/AnswerCard.tsx`). Mark allocation is placeholder text "Point 1 requirement" (`MarkCalibration.tsx:9`). Marks say 5 while the question says [2].

### 2. Broken layout and rendering
5. Mobile workspace: the sidebar starts open and covers the whole screen (`src/hooks/useWorkspace.ts:4`, `isSidebarOpen = true`).
6. Login and signup hero headline is navy on indigo, unreadable: the global `h1..h6 { color }` overrides `text-white` (`src/index.css:60`). The left logo is a white blob (`brightness-0 invert`, `Login.tsx:39`). The whole brand panel is hidden on phones, the main audience.
7. No animation works: `animate-in`, `fade-in`, `slide-in-from-*` used ~15 times, plugin not installed. Section reveals snap.
8. `font-Montserrat` is not a class (6 places): headings that should be display fall back to Inter.
9. Button nested inside a button in the sidebar history (console error) (`src/components/workspace/Sidebar.tsx:84-104`).
10. Empty-state logo squashed into a 96px box (`EmptyState.tsx:24`); context bar shows stray "• •" when board/level are empty (`ContextBar.tsx`).

### 3. Colour system (Hallmark 7a, 48, 74; Unslop colour)
11. Stock Tailwind indigo `#4F46E5` as the brand: a framework default, not a choice (`src/index.css:32`).
12. Two colour systems: `tailwind.config.js` (blue #2563EB) is ignored by Tailwind 4; `index.css` (indigo) wins. Logo checkmark hard-coded `#2563EB` (`Logo.tsx:29`).
13. Default palette classes instead of tokens in 8 files: gray-50..400, blue-50, indigo-50, emerald, rose, red-500, green-500 (`Sidebar.tsx`, `QuickStart.tsx`, `ImageUploader.tsx`, `AnswerCard.tsx`...). Hex and `#fff` literals inline (`Login.tsx:31`, `Signup.tsx:29`), pure white selection (`index.css:85`).
14. Rainbow Quick Start chips: each subject gets a random blue/indigo/emerald/rose (`QuickStart.tsx:11`). Colour means nothing.

### 4. Type and labels (Hallmark 54, 67; Unslop type)
15. Tracked uppercase labels in 32 places: "SELECT EXAMINATION BOARD", "RECENT", "TODAY", "MARK ALLOCATION", "QUICK START", "5 MARKS", "FORMULA", "OR CONTINUE WITH", Settings field labels.
16. Inter (unchosen default) + Montserrat 700/800 heads; weight carries hierarchy instead of size.
17. 10px meta text (`text-[10px]`, 12 places): unreadable on a phone at night. Arbitrary sizes (`text-[10px]`, `min-w-[300px]`, `z-[100]`).

### 5. Motion (Hallmark 10a; Unslop motion)
18. `transition-all` in 29 places (Button, Card, Input, Select, every selector, Sidebar, layout `<main>`).
19. `hover:scale-105` on CTA and chips, `group-hover:scale-110` on icons, `animate-pulse` on the processing line, a spinner inside a spinner (`ImageUploader.tsx:146-150`).

### 6. Surfaces and decoration (Hallmark 29; Unslop surfaces)
20. Blurred orbs: behind the dashboard card (`Dashboard.tsx:62`) and the empty-state logo (`EmptyState.tsx:23`). Glass `backdrop-blur` on the overlay and image remove button.
21. Card in card in card on the dashboard: Card p-8 > marks box p-6 > slider; mobile loses ~25% width to nested padding.
22. Every control is a pill or a 2xl round; radii don't nest.

### 7. Composition (Hallmark 6/8/32, Unslop layout)
23. Dashboard is the template: centred greeting head, a big boxed "New Solution" card with a badge, then two equal activity columns, then chips.
24. Two primary actions for one job: "Ready to Solve" (does nothing) and "Solve Question" (`ExamConfigurator.tsx:113`, `Dashboard.tsx:122`).
25. Two different logos: the paper-and-tick `Logo` and a "P" tile in the sidebar (`Sidebar.tsx:61`).
26. There is no public landing page: `/` redirects to `/login`. The only "hero" is the login brand panel, which phones never see.

### 8. Copy details (Hallmark 19, F1, F2; Unslop copy)
27. Em dash in example prompts, prompts wrapped in literal quotes (`EmptyState.tsx:42`); straight quotes; "..." instead of "…"; "Search history..." placeholder; "Create one for free"; greeting heads ("Welcome back", "Ready for the next question?").

### 9. Accessibility
28. SVGs without `aria-hidden` (Logo, Button spinner, Select chevron). Focus style is `focus:` ring with offset, not `:focus-visible`, on several controls. Mobile menu trigger is a text box floating over content.

### 10. Housekeeping (ask before deleting)
29. Unused: `src/App.tsx`, `src/App.css` (Vite template CSS, off-grid spacing), `src/DesignSystem.tsx`, `src/VisualIdentity.tsx` (buzzwords, eyebrows), `src/constants/exam.ts` (marks list duplicated in `MarksSelector`). Tab title `papersolve-front-end`.
30. Hard-coded person and history ("Zaid Ahmed", sidebar history, Recent Activity): to become clearly marked placeholders.
