# Pi-Lens Arena — Design Token Specification

Source of truth: Figma file `Pi-Lens-Arena` (file key `95w3gQMSARqgPhwgawHTw9`), section `63:1204` — reconciled against the **GC PRD: Vibe Coding — Daily Challenges**. PRD-specified hex values take precedence over Figma observation where they differ.

## 1. Color

### 1.1 Surface

| Token | Hex | Use |
|---|---|---|
| `surface/canvas` | `#F3F4F6` | Home background, Review screens |
| `surface/canvas-light` | `#FFFFFF` | Quiz screens background, card surfaces |
| `surface/scrim` | `rgba(17, 24, 39, 0.40)` | Index drawer + modal backdrop |

### 1.2 Difficulty tints — PRD §First Page

| Token | Hex | Use |
|---|---|---|
| `difficulty/easy/bg` | `#D0F0D3` | Easy card surface |
| `difficulty/medium/bg` | `#FDDCAB` | Medium card surface |
| `difficulty/hard/bg` | `#FECDCA` | Hard card surface |
| `difficulty/easy/accent` | `#378567` | Easy difficulty eyebrow |
| `difficulty/medium/accent` | `#B65A1F` | Medium difficulty eyebrow |
| `difficulty/hard/accent` | `#B42318` | Hard difficulty eyebrow |

### 1.3 Feedback (Quiz states) — PRD §Check Actions

| Token | Hex | Use |
|---|---|---|
| `feedback/correct/bg` | `#D0F0D3` | Correct option fill |
| `feedback/correct/outline` | `#378567` | Correct option outline + bottom-sheet accent |
| `feedback/incorrect/bg` | `#FFE6E2` | Incorrect option fill |
| `feedback/incorrect/outline` | `#F16F59` | Incorrect option outline + bottom-sheet accent |
| `feedback/neutral/border` | `#111827` | Selected option outline (per PRD: "black outline + option icon fill") |

### 1.4 Question nav (Index drawer) — PRD §quiz page > top left

| Token | Hex | Use |
|---|---|---|
| `nav/correct` | `#D0F0D3` | Correctly answered question dot |
| `nav/wrong` | `#FDA29B` | Wrongly answered question dot |
| `nav/unattempted` | `#E4E7EA` | Unattempted (or skipped) question dot |

### 1.5 Result indicators — PRD §Result Screen

| Token | Hex | Use |
|---|---|---|
| `result/correct` | `#3CCB7F` | Correct count colour square |
| `result/wrong` | `#F97066` | Wrong count colour square |

### 1.6 Leaderboard — PRD §leaderboard

| Token | Hex | Use |
|---|---|---|
| `leaderboard/user/bg` | `#F3E8FF` | Current user row fill (light purple) |
| `leaderboard/user/outline` | `#7C3AED` | Current user row outline + rank circle (dark purple) |
| `leaderboard/medal/gold` | `#F5B400` | Rank 1 |
| `leaderboard/medal/silver` | `#A4ACBA` | Rank 2 |
| `leaderboard/medal/bronze` | `#CD7F32` | Rank 3 |
| `leaderboard/rank/default` | `#7C3AED` | Rank 4+ generic purple circle |

### 1.7 Text

| Token | Hex | Use |
|---|---|---|
| `text/primary` | `#111827` | Headings, question text (bold) |
| `text/secondary` | `#6B7280` | Stats, captions |
| `text/inverse` | `#FFFFFF` | Text on dark CTA |
| `text/link` | `#374151` | "Skip question" link |

### 1.8 Action

| Token | Hex | Use |
|---|---|---|
| `action/primary/bg` | `#111827` | Primary CTA (Check, Continue, Yes, Submit) |
| `action/primary/fg` | `#FFFFFF` | Primary CTA label |
| `action/correct/bg` | `#378567` | Next/Submit after correct |
| `action/secondary/bg` | `#FFFFFF` | Resume / View / Exit / No |
| `action/secondary/border` | `#111827` | Secondary outline |

## 2. Typography

Font stack: `Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.

| Token | Size / Line / Weight | Use |
|---|---|---|
| `display/lg` | 28 / 34 / 700 | "Daily Challenge" page title |
| `display/md` | 22 / 28 / 700 | Score "7/10", Result topic title |
| `heading/md` | 18 / 24 / 600 | Card topic; quiz chapter name in header |
| `heading/sm` | 16 / 22 / 600 | Question text (bold) |
| `label/lg` | 14 / 20 / 600 | Button labels, leaderboard names |
| `label/md` | 13 / 18 / 600 | "Question 2 of 10", "00:53" |
| `label/sm` | 11 / 14 / 700 / uppercase / 0.04em | "EASY · 10 QUESTIONS" eyebrow |
| `body/md` | 14 / 20 / 400 | Option text, feedback strings |
| `caption` | 12 / 16 / 500 | Stats |

## 3. Spacing — strict 8 / 4 grid

| Token | px |
|---|---|
| `space/0.5` | 2 |
| `space/1` | 4 |
| `space/2` | 8 |
| `space/3` | 12 |
| `space/4` | 16 |
| `space/5` | 20 |
| `space/6` | 24 |
| `space/8` | 32 |

## 4. Radius

| Token | px | Use |
|---|---|---|
| `radius/sm` | 8 | Pills, status dots |
| `radius/md` | 12 | Buttons, option buttons |
| `radius/lg` | 16 | Cards |
| `radius/full` | 9999 | Letter circle, leaderboard rank circle |

## 5. Shadow / Elevation

| Token | Value | Use |
|---|---|---|
| `shadow/0` | `none` | Flat (default) |
| `shadow/1` | `0 1px 2px rgba(17, 24, 39, 0.04)` | Cards at rest |
| `shadow/sheet` | `0 -8px 24px rgba(17, 24, 39, 0.08)` | Bottom-docked feedback sheet |
| `shadow/drawer` | `0 8px 24px rgba(17, 24, 39, 0.12)` | Index drawer right edge |

## 6. Motion

| Token | Value | Use |
|---|---|---|
| `motion/duration/fast` | 150 ms | Hover, micro feedback |
| `motion/duration/base` | 240 ms | Option state transitions |
| `motion/duration/slow` | 360 ms | Screen + drawer + sheet |
| `motion/easing/standard` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Default |
| `motion/easing/emphasized` | `cubic-bezier(0.2, 0.0, 0, 1)` | Drawer + sheet entry |

## 7. Atomic component inventory

### Button — PRD §Check Actions, §popups
- `primary` — black fill, white text. Used for Check, Continue (in exit dialog), Yes (submit dialog).
- `correct` — `#378567` fill, white text. Used for Next/Submit after a correct answer.
- `secondary` — white fill, black border. Used for Resume / View / Exit / No.
- Sizes: `md` (48 h, full width by default in sheet), `sm` (40 h, used in headers).

### OptionBubble — PRD §options
- States: `default` · `selected` (black outline + filled letter) · `correct` (`#D0F0D3` fill + `#378567` outline + check icon) · `incorrect` (`#FFE6E2` fill + `#F16F59` outline + X icon) · `revealed-correct` (when wrong, the correct option also gets a green outline cue).
- Letter circle has a parallel state set: neutral grey · solid black · solid green w/ check · solid red w/ X · solid green w/ check.

### QuestionIndicator (Index dot) — PRD §quiz page > top left
- 64 × 64 circle, number centered.
- States: `unattempted` (`#E4E7EA`) · `correct` (`#D0F0D3`) · `wrong` (`#FDA29B`) · `current` (ring).

### DifficultyCard — PRD §First Page
- Variants: `easy` / `medium` / `hard` (palette per §1.2).
- CTA states: `Start` (primary) when never attempted · `Resume` (secondary) when partially attempted · `View` (secondary) when fully attempted.
- Footer row: attempt-count icon + count, avg-score icon + score.

### Modal/ConfirmDialog — PRD §Top bar
- Centered card over scrim.
- Variants: **exit** (Continue / Exit), **submit** (Yes / No). Copy is admin-configurable.

### LeaderRow — PRD §leaderboard
- Variants: `user` (purple fill + outline, pinned to top) · `medal` (rank 1/2/3 with gold/silver/bronze) · `default` (rank 4+ generic purple circle).
- Multiple users can share the same rank (rendered as `1/2/3` in the medal slot).

### BottomSheet — PRD §answer state bottom sheet
- Anchored absolute to the bottom of the phone frame (does not push the option list).
- Body content has bottom padding equal to sheet height to prevent occlusion.
- Variants: `correct` (green strip + Next/Submit) · `wrong` (pink strip + Next/Submit) · `review` (response + correct + rationale + Previous/Next).

## 8. Screen-by-screen redline summary

| # | Screen | Frame ID | Notes |
|---|---|---|---|
| 1 | Home (ARENA) | `45:992` | Back ← + ARENA + Bell. 3 cards (Start/Resume/View). |
| 2 | Quiz default | `49:1350` | Chapter name centered, Submit on right, "Skip question" bottom-docked. |
| 3 | Quiz selected | `49:1504` | Black outline on selected option, "Check" CTA in bottom sheet. |
| 4 | Quiz correct | `49:1601` | Green sheet ("Correct answer, great job!" — admin random) + green Next. |
| 5 | Quiz incorrect | `67:1825` | Pink sheet ("Sorry, A is correct" — admin random) + Next. Correct option also reveals green outline. |
| 6 | Result + Leaderboard | `53:1665` | Score card · color squares · purple user row pinned · medals 1/2/3. |
| 7 | Review correct | `67:1625` | Bottom-docked feedback sheet with Previous/Next. |
| 8 | Review incorrect | `67:1287` | Same sheet, "Your response: B" red. |
| 9 | Review skipped | `67:1751` | Same sheet, "You skipped" red. |
| 10 | Index drawer | `67:1466` | 4-col grid, PRD palette (correct `#D0F0D3` / wrong `#FDA29B` / unattempted `#E4E7EA`). |
| 11 | Exit confirm | (new) | "Do you want to exit the quiz now? You can resume later." Continue / Exit. |
| 12 | Submit confirm | (new) | "Are you sure you want to submit now?" Yes / No. |
