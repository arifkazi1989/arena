# Pi-Lens Arena — Project Context

This file captures everything a new collaborator (or a future session) needs to pick up the Daily Challenge project without re-deriving prior decisions. Last updated: 2026-05-09.

## What this is

Pi-Lens Arena is the **Daily Challenge** feature for the Pi Lens learning app. Each day, three IIT JEE / NEET topics are surfaced as Easy / Medium / Hard quizzes (10 questions each, scoring +1 / 0 / 0 for correct / wrong / skipped). Users land on a home screen with three difficulty cards, attempt a quiz, see results, and review their answers against a leaderboard.

Owner: Design UX team (`design.ux@pw.live`). The PRD lives at `/Users/arifkazi/Library/Application Support/Claude/local-agent-mode-sessions/.../uploads/GC-Vibe Coding- Daily Challenges-060526-090346.pdf` (uploaded May 2026).

## Source-of-truth artifacts

**Figma file** — `Pi-Lens-Arena`, file key `95w3gQMSARqgPhwgawHTw9`. Two relevant areas:
- Section `63:1204` ("Section 1") — the original 10 hand-designed mobile frames (360×800). This was the visual reference for the prototype.
- Page `Prototype paste` (id `238:438`) — 12 native Figma frames pasted programmatically via the Figma MCP, mirroring the prototype output. Layout: 3 rows. Row 1: Home / Quiz default / Quiz selected / Quiz correct / Quiz incorrect / Index drawer. Row 2: Review correct / Review incorrect / Review skipped / Exit confirm / Submit confirm. Row 3: Result + Leaderboard (1100 px tall).

**PRD highlights** (driving palette + flow):
- Difficulty colors: Easy `#D0F0D3`, Medium `#FDDCAB`, Hard `#FECDCA`.
- Option states: correct fill `#D0F0D3` outline `#378567`, wrong fill `#FFE6E2` outline `#F16F59`.
- Index drawer: correct `#D0F0D3`, wrong `#FDA29B`, unattempted `#E4E7EA`.
- Result indicators: correct `#3CCB7F`, wrong `#F97066`.
- Leaderboard: user row light purple `#F3E8FF` fill + `#7C3AED` outline; ranks 1-3 = gold/silver/bronze; rank 4+ = purple circle. Multiple users may share a rank (ties allowed).
- 3 CTA states on home cards: Start / Resume / View. Quiz header has chapter name centered, X (with exit confirm) on left, Submit text button (with submit confirm) on right. Per-question timer starts at 0, accumulates per question. Feedback messages are admin-configurable (random pick from a list).
- Bottom-docked feedback sheet (Quiz + Review) is absolutely pinned to the bottom of the phone frame; option list scrolls under it.

## Files in this folder

| File | Purpose |
|---|---|
| `ArenaQuiz.jsx` | Single-file React component, drop-in for Vite/CRA. Imports framer-motion, lucide-react, katex, and `./topic-svgs`. Implements the full state machine + all 12 screens. |
| `ArenaQuiz.html` | Standalone preview that runs over `file://` (no build step). Uses React + ReactDOM UMD + Babel Standalone + Tailwind Play CDN + KaTeX. Mirrors the JSX logic and inlines all 104 topic SVGs (no module imports work via file://). |
| `topic-svgs.jsx` | The 104-topic SVG library. Exports `TOPIC_SVGS` (slug → component map), `TOPIC_META` (slug → name + subject), `TOPIC_IDS` array. 33 Physics + 33 Chemistry + 38 Biology. All use `currentColor`. |
| `library-preview.html` | Standalone reviewer for the 104 SVGs — grouped by subject with search + filter. Open via file://. |
| `design-tokens.md` | Human-readable token spec keyed to PRD hex values + screen-by-screen redlines. |
| `design-tokens.json` | W3C-style tokens JSON — importable into Figma via the Tokens Studio plugin. |
| `pi-lens-arena-svgs.zip` | 104 standalone `.svg` files (rendered via react-dom/server) + a README. Each SVG has `xmlns`, `viewBox="0 0 120 120"`, `stroke="currentColor"`. |
| `CONTEXT.md` | This file. |

## Decisions made (with rationale)

These were chosen via explicit user questions during the build — re-derive only if context has changed.

- **Quiz content**: placeholder physics questions (Newton's Laws themed) baked into the prototype. Real content will come from Supabase later.
- **Visual reference source**: Figma file (not the original PDF screenshots). Frame metadata at node 63-1204 was the primary spec.
- **React shape**: single-file `.jsx` for the prototype. Migration to Next.js is the planned path for the production deploy on Vercel (see "Deferred work" below).
- **104 SVGs — visual style**: minimal monochrome line-art (~10-15 paths each), `stroke="currentColor"` so artwork inherits color from the parent CSS color. Approved after the 12-sample preview round.
- **Library packaging**: single `topic-svgs.jsx` file exporting all 104 + maps. Preferred over a folder of separate `.svg` files because `currentColor` inheritance is cleaner via React component than via `<img>` masking.
- **Figma push fidelity**: native Figma frames (auto-layout-free, absolute positioning) — high effort but editable. Done across 6 `use_figma` MCP calls.
- **LaTeX support**: KaTeX via CDN. Question schema has optional `latex` and `image` fields. Q3 demos `F = m·a`, Q5 demos an inline SVG diagram, Q10 demos `W = m·g`.
- **Bottom-docked sheet behavior**: sheet is `position: absolute bottom-0`; option list scrolls behind it with reserved bottom padding so nothing is hidden permanently.

## Conventions

- **Topic slugs**: kebab-case (`laws-of-motion`, `electromagnetic-induction`). Two pairs of duplicates exist intentionally per the PRD: `the-p-block-elements` vs `p-block-elements-xii`, and `food-production-strategies` vs `food-production-zoology`.
- **Color binding**: SVGs use `currentColor`; the parent applies a Tailwind text-color utility (e.g. `text-[#378567]` for Easy, `text-[#B65A1F]` for Medium, `text-[#B42318]` for Hard).
- **Phone frame size**: 360×800 (mobile reference). Result is the only exception at 360×1100.
- **State machine**: `home → quiz → result → review`, with `quiz ↔ index-drawer` orthogonal. Per-difficulty progress kept in `attempts: { [diffId]: { status, currentQ, answers, qTimers, score, totalTime } }`.

## Build status — done

- Phase 0–4 (initial prototype): complete.
- PRD-aligned refinements (palette, 3 CTA states, chapter header, bottom-docked sheets, KaTeX, per-question timer, admin-configurable feedback, leaderboard medals + purple user row): complete.
- Quiz card image slot fixed at 120×120 px pinned top-right with `overflow-hidden`.
- "Avg Score" spelled out with trophy icon to the left of the value, matching the Figma.
- 104-topic SVG library built (33 Physics / 33 Chem / 38 Bio) and wired into the prototype.
- Library preview button removed from the home screen per user request; standalone `library-preview.html` provides the review surface instead.
- 104 standalone `.svg` files rendered + zipped.
- All 12 prototype screens pasted into Figma as native frames on a new "Prototype paste" page.

## Known issues / quirks

- **Home → Medium card**: "Thermodynamics" wraps to two lines because the topic title is constrained to 170 px (to leave room for the 120 px image slot). Easy fix when needed.
- **Several SVGs share visual motifs** because the underlying topics overlap — `motion-in-a-plane` / `motion-in-straight-line` both use vector arrows; `atoms` / `structure-of-atom` both use orbital diagrams; periodic-table topics (`s-block`, `p-block`, `p-block-xii`, `d-f-block`, `classification-periodicity`) share the table grid with different highlights. Distinguishable side-by-side; can be redrawn for stronger differentiation if any pair is flagged.
- **A handful of SVGs use small text labels** (`F`, `g`, `N/S`, `OH`, `Cl`, `H`, `+/−`) where the diagram needs them for scientific clarity. These are not internationalizable. Can be replaced with geometric encodings if i18n becomes a requirement.
- **Rendered .svg files keep `class="w-full h-full"`** Tailwind utility from the React component. Harmless when used as `<img>` or background; can be stripped if strictly framework-agnostic SVG is needed.
- **Figma MCP rate limit**: hit at the start of the project (Starter plan / View seat tier appeared lower than `whoami` reported). Recovered by next session. Each `use_figma` call counts — batch aggressively.
- **Prototype-only seed**: `attempts.medium.status = "completed"` (so the View CTA is visible), `attempts.easy.status = "in-progress"` (Resume), `attempts.hard.status = "not-started"` (Start). These are demo seeds — replace with real per-user attempt records once Supabase is wired.

## Deferred work

The user wants the production version on Vercel with Supabase as the data layer. Architectural questions were drafted but **not yet answered** — this is the next planning conversation.

**Open forks:**
1. App framework — Next.js App Router (recommended) vs Vite SPA vs static HTML + Supabase JS.
2. Backend scope — reads only first cut, full read/write loop, or reads + write-stub with mock user.
3. Auth — mock user (recommended for prototype) vs Pi Lens token validator (needs spec from Pi Lens team) vs Supabase Auth.
4. Daily refresh — server cron picks 3 random topics per day vs client-side date-keyed selection.

**Schema sketch** (from earlier analysis, not yet built):
```
subjects (Physics, Chemistry, Biology)
chapters (belong to subject)
topics (104 rows; svg_id matches a key in TOPIC_SVGS)
questions (10 per topic; option_a..d, correct_index, rationale, optional latex, optional image_url)
daily_challenges (date, easy_topic_id, medium_topic_id, hard_topic_id)
attempts (user_id, daily_challenge_id, topic_id, answers JSON, score, total_time)
attempt_stats (topic_id, total_attempts, avg_score) — denormalized cache for the home cards
```

**Pi Lens authentication**: PRD says "login synced with existing Pi Lens token-based auth." No spec received yet. Code should be structured so swapping in a real validator is a single-file change (likely Next.js middleware).

## How to run / preview

- **HTML preview** (no build): open `ArenaQuiz.html` directly via `file://`, or serve with `python3 -m http.server` for cleaner module behavior.
- **Library preview**: open `library-preview.html` directly. Filter by subject, search by topic name.
- **JSX in a real project**: copy `ArenaQuiz.jsx` and `topic-svgs.jsx` into a Vite/CRA React project. Install `framer-motion`, `lucide-react`, `katex`. Add `import "katex/dist/katex.min.css"` at the app entry. Default-export from `ArenaQuiz.jsx` is a self-contained `<ArenaQuiz />`.
- **Figma**: open the file at `https://www.figma.com/design/95w3gQMSARqgPhwgawHTw9/Pi-Lens-Arena?node-id=238-438` to land on the Prototype paste page.

## How to add a new topic SVG

1. Pick a slug (kebab-case, no spaces).
2. Add a React component to `topic-svgs.jsx` following the existing pattern (120×120 viewBox, `currentColor`, ~10-15 paths).
3. Register it in three places: the `TOPIC_SVGS` map, the `TOPIC_META` entry (with `name` + `subject`), and indirectly via `TOPIC_IDS` (auto-derived).
4. Mirror the same SVG into `ArenaQuiz.html` inside the `TopicSVG` inline map (no module imports work via file://).
5. Re-run the rendering script in `/tmp/svgrender` to regenerate the standalone `.svg` file and re-zip.
