/**
 * Per-feature page Neo-Brutalist polish across Orahako's academic, profile,
 * settings, marketplace, auth, and campus tool surfaces.
 *
 * Every selector targets verified host DOM attributes (`data-page`, `data-overview-*`,
 * `data-schedule-*`, `data-gpa-*`, `data-grade-*`, `data-exam-*`, `data-theme-*`, etc.)
 * while preserving safe-area variables, scroll containers, and map/canvas gestures.
 */
export const pagesCss = `
/* ================================================================== *
 * 1. Overview Dashboard ([data-overview-root])
 * ================================================================== */

/* Mobile profile banner: transform bare row into a bold poster ID card
   with an unbroken 4-sided ink frame and inner yellow bar (no miter seam). */
[data-overview-root] [data-overview-profile-card] {
  border: 2.5px solid var(--edge);
  background-color: var(--card);
  padding: 0.75rem 0.875rem 0.75rem 1.15rem;
  box-shadow:
    inset 7px 0 0 0 var(--brand),
    4px 4px 0 0 var(--shadow-color);
}

[data-overview-root] [data-overview-profile-card] [data-slot="avatar"] {
  --tw-ring-shadow: 0 0 #0000 !important;
}

[data-overview-root] [data-overview-profile-card] .font-semibold {
  font-family: var(--font-heading);
  font-size: 1.05rem;
  font-weight: 900;
  letter-spacing: -0.02em;
}

/* Inline metric pill inside mobile profile card (e.g. GPA or week summary). */
[data-overview-root] [data-overview-inline="pill"] {
  border: 2px solid var(--edge);
  background-color: var(--brand);
  color: var(--brand-foreground);
  padding: 0.25rem 0.6rem;
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

[data-overview-root] [data-overview-inline="pill"] * {
  color: var(--brand-foreground) !important;
  font-weight: 900;
}

/* Multi-column inline summary strip when multiple summary widgets are active. */
[data-overview-root] [data-overview-inline=""] {
  border: 2.5px solid var(--edge);
  background-color: var(--card);
  padding: 0.625rem 0.75rem;
  box-shadow: 3px 3px 0 0 var(--shadow-color);
}

[data-overview-root] [data-overview-inline=""] > [data-overview-widget] {
  border-color: var(--edge);
}

/* Desktop & card summary widgets (GPA, evaluation, week summary). */
[data-overview-gpa-summary="card"],
[data-overview-evaluation-summary="card"] {
  padding-top: 1.15rem;
  box-shadow:
    inset 0 6px 0 0 var(--brand),
    4px 4px 0 0 var(--shadow-color);
}

[data-overview-summary-label] {
  font-family: var(--font-mono);
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

/* Overview today-courses & course-progress cards (target inner card on SectionCard). */
[data-overview-course-progress],
[data-overview-today-courses] [data-slot="card"] {
  box-shadow:
    inset 0 4px 0 0 var(--brand),
    4px 4px 0 0 var(--shadow-color);
}

/* ================================================================== *
 * 2. Timetable & School Timetable ([data-page="schedule"], [data-page="school-schedule"])
 * ================================================================== */

[data-schedule-grid] {
  border-top: 2.5px solid var(--edge);
  border-left: 2.5px solid var(--edge);
  background-color: var(--card);
}

/* Top-left week picker corner button -> electric yellow stamp. */
[data-schedule-grid] > button:first-child {
  border-right: 2px solid var(--edge) !important;
  border-bottom: 2px solid var(--edge) !important;
  background-color: var(--brand);
  color: var(--brand-foreground);
  font-family: var(--font-heading);
  font-weight: 900;
}

/* Weekday column headers */
[data-schedule-grid] > div[class*="border-b"] {
  border-bottom: 2px solid var(--edge) !important;
  border-right: 1.5px solid var(--rule);
  font-weight: 800;
}

/* Today's weekday column header: unmistakable poster-yellow highlight. */
[data-schedule-grid] > div:has(> span.bg-foreground),
[data-schedule-grid] > div[class*="text-primary"] {
  background-color: var(--brand) !important;
  color: var(--brand-foreground) !important;
  font-weight: 900;
}

[data-schedule-grid] > div:has(> span.bg-foreground) span.bg-foreground {
  border: 1.5px solid #0a0a0a;
  background-color: #0a0a0a !important;
  color: #ffde00 !important;
  font-weight: 900;
}

/* Left period index rail */
[data-schedule-grid] > div[style*="grid-column: 1"] {
  border-right: 2px solid var(--edge) !important;
  border-bottom: 1.5px solid var(--rule) !important;
  background-color: var(--muted);
}

[data-schedule-grid] > div[style*="grid-column: 1"] > span:first-child {
  font-family: var(--font-mono);
  font-weight: 900;
}

/* Lunch & dinner break banners */
[data-schedule-grid] > div[style*="grid-column: 1 / -1"] {
  border-bottom: 2px solid var(--edge);
  background-color: var(--secondary);
  font-family: var(--font-mono);
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--foreground);
}

/* Empty timetable cells */
[data-schedule-grid] [data-schedule-section] {
  border-bottom: 1px solid var(--rule) !important;
  border-right: 1px solid var(--rule) !important;
}

[data-schedule-grid] [data-schedule-section]:active {
  background-color: color-mix(in oklab, var(--brand) 32%, transparent) !important;
}

/* Course sticker blocks: crisp ink frame + saturated side rail + compact hard shadow. */
[data-schedule-grid] button[class*="bg-schedule-"] {
  border: 2px solid var(--edge);
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

button.bg-schedule-1 { border-left: 5px solid var(--schedule-ink-1) !important; }
button.bg-schedule-2 { border-left: 5px solid var(--schedule-ink-2) !important; }
button.bg-schedule-3 { border-left: 5px solid var(--schedule-ink-3) !important; }
button.bg-schedule-4 { border-left: 5px solid var(--schedule-ink-4) !important; }
button.bg-schedule-5 { border-left: 5px solid var(--schedule-ink-5) !important; }
button.bg-schedule-6 { border-left: 5px solid var(--schedule-ink-6) !important; }
button.bg-schedule-7 { border-left: 5px solid var(--schedule-ink-7) !important; }
button.bg-schedule-8 { border-left: 5px solid var(--schedule-ink-8) !important; }

[data-schedule-grid] button[class*="bg-schedule-"] > span:first-child {
  font-weight: 800;
}

/* Currently ongoing lesson highlight */
[data-schedule-grid] button[class*="ring-primary"] {
  outline: 2.5px solid var(--brand);
  outline-offset: -1px;
}

/* Exam & custom overlay blocks on timetable: opaque fill so grid lines never bleed through text. */
[data-schedule-grid] button[class*="bg-amber-500"],
[data-schedule-grid] [data-schedule-entry] {
  border: 2px solid var(--edge) !important;
  border-left: 5px solid var(--hazard) !important;
  background-color: #fff0d6 !important;
  box-shadow: 2px 2px 0 0 var(--shadow-color) !important;
  --tw-ring-shadow: 0 0 #0000 !important;
}

html.dark [data-schedule-grid] button[class*="bg-amber-500"],
html.dark [data-schedule-grid] [data-schedule-entry] {
  background-color: #36200b !important;
}

[data-schedule-grid] button[class*="bg-amber-500"] > span:first-child {
  font-weight: 900;
  color: var(--hazard) !important;
}

/* School schedule favorite class/room quick-jump pills */
[data-page="school-schedule"] button[class*="rounded-full"] {
  border: 2px solid var(--edge) !important;
  box-shadow: 2px 2px 0 0 var(--shadow-color) !important;
  font-weight: 800;
}

/* ================================================================== *
 * 3. Grades & Transcript ([data-page="grades"])
 * ================================================================== */

/* Hero GPA scoreboard card */
[data-page="grades"] [data-gpa-summary] {
  border-width: 3px;
  padding-top: 0.35rem;
  box-shadow:
    inset 0 7px 0 0 var(--brand),
    5px 5px 0 0 var(--shadow-color);
}

[data-page="grades"] [data-gpa-summary] span[class*="text-4xl"] {
  font-family: var(--font-heading);
  font-weight: 900;
  letter-spacing: -0.04em;
}

/* GPA band ruler: crisp segmented brutalist bar + square ink marker */
[data-gpa-band-ruler] > div:first-child > div:first-child {
  height: 0.625rem;
  border: 2px solid var(--edge);
  background-color: var(--muted);
  gap: 2px;
}

[data-gpa-band-ruler] > div:first-child > div:last-child {
  width: 0.75rem;
  height: 0.95rem;
  border: 2px solid var(--edge);
  background-color: var(--brand);
}

/* Individual course grade rows */
[data-page="grades"] [data-grade-card] {
  transition: background-color 0.1s ease;
}

[data-page="grades"] [data-grade-card]:hover,
[data-page="grades"] [data-grade-card]:active {
  background-color: color-mix(in oklab, var(--brand) 20%, var(--card));
}

[data-page="grades"] [data-grade-card] span[class*="text-lg"] {
  font-family: var(--font-mono);
  font-size: 1.2rem;
  font-weight: 900;
}

/* Keep failing grades unmistakably crimson */
[data-page="grades"] [data-grade-card] span.text-destructive {
  color: var(--destructive) !important;
  text-decoration: underline;
  text-decoration-thickness: 2.5px;
}

/* Grade detail modal score stamp */
[data-grade-detail-score] {
  font-family: var(--font-mono);
  font-weight: 900;
}

/* ================================================================== *
 * 4. Exams & Makeup Exams ([data-page="exams"], [data-page="makeup-exams"])
 * ================================================================== */

[data-page="exams"] [data-exam-card="upcoming"] {
  border-left: 6px solid var(--brand);
}

[data-page="exams"] [data-exam-card="upcoming"] [data-exam-countdown] {
  font-family: var(--font-mono);
  font-weight: 900;
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

[data-page="exams"] [data-exam-card="completed"] {
  border-left: 6px solid var(--rule);
  opacity: 0.7;
}

[data-page="makeup-exams"] [data-makeup-course] {
  border-left: 5px solid var(--brand);
}

/* ================================================================== *
 * 5. Free Rooms ([data-page="free-rooms"])
 * ================================================================== */

[data-page="free-rooms"] button[class*="rounded-full"] {
  border: 2px solid var(--edge) !important;
  box-shadow: 2px 2px 0 0 var(--shadow-color) !important;
  font-weight: 800;
}

/* ================================================================== *
 * 6. Training Plan, Evaluation, Labor, Credits, Comprehensive
 * ================================================================== */

/* Training Plan mobile filter bar strips borders inline; restore crisp brutalist frames. */
div:has(> [data-slot="input-group"] input#tp-search) [data-slot="input-group"],
div:has(> [data-slot="input-group"] input#tp-search) [data-slot="select-trigger"] {
  border: 2px solid var(--edge) !important;
  background-color: var(--card) !important;
  box-shadow: 2px 2px 0 0 var(--shadow-color) !important;
}

/* Labor hours/credits summary scoreboard */
[data-labor-page] > [data-slot="card"]:first-child {
  padding-top: 0.25rem;
  box-shadow:
    inset 0 6px 0 0 var(--brand),
    4px 4px 0 0 var(--shadow-color);
}

[data-labor-page] span[class*="text-2xl"] {
  font-family: var(--font-heading);
  font-weight: 900;
}

/* Evaluation task rows */
[data-evaluation-task] {
  border-left: 5px solid transparent;
}

[data-evaluation-task]:not(.opacity-60) {
  border-left-color: var(--brand);
}

/* ================================================================== *
 * 7. Profile ("我的"), Avatar, About, Debug, Auth & Onboarding
 * ================================================================== */

/* Profile hero card (both authenticated/guest slots and default fallback anchor). */
[data-page="me"] > a:first-child,
[data-profile-header="authenticated"],
[data-profile-header="guest"] {
  border: 3px solid var(--edge) !important;
  background-color: var(--card) !important;
  padding-left: 1.25rem !important;
  box-shadow:
    inset 8px 0 0 0 var(--brand),
    4px 4px 0 0 var(--shadow-color) !important;
}

[data-session-expired-banner] {
  border: 2.5px solid var(--edge) !important;
  border-left: 8px solid var(--hazard) !important;
  box-shadow: 3px 3px 0 0 var(--shadow-color);
}

[data-page="about"] [data-slot="card"],
[data-page="avatar"] [data-slot="card"],
[data-page="debug"] [data-slot="card"] {
  border-width: 2.5px;
}

/* Login & Onboarding frames: bold brutalist poster borders without breaking SVG draw animations. */
[data-login-frame] [data-slot="card"],
[data-onboarding-main] [data-slot="card"] {
  border-width: 3px;
  box-shadow: 6px 6px 0 0 var(--shadow-color);
}

/* ================================================================== *
 * 8. Settings, Theme Picker, Background, Pull-Refresh & Plugin Market
 * ================================================================== */

[data-page="theme"] [data-theme-option] {
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}

/* Highlight currently active theme card with a bold poster-yellow double frame. */
[data-page="theme"] [data-theme-option][class*="ring-primary"] {
  border-width: 3px;
  border-color: var(--edge);
  box-shadow: 6px 6px 0 0 var(--brand), 8px 8px 0 0 var(--edge);
}

[data-page="theme"] iframe[data-theme-preview] {
  border: 2px solid var(--edge);
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

[data-page="background"] [data-slot="card"],
[data-page="pull-refresh"] [data-slot="card"],
[data-page="settings"] [data-slot="card"],
[data-page="settings-category"] [data-slot="card"] {
  border-width: 2.5px;
}

/* ================================================================== *
 * 9. Campus Tools & Fullscreen Map / Canvas Safety Guards
 * ================================================================== */

/* Protect Leaflet tiles and fullscreen touch-pan seat maps (UI_GUIDELINES §2 & §5). */
.leaflet-container,
.leaflet-container * {
  box-shadow: none;
}

.fixed.inset-0.touch-none {
  border: 0 !important;
  box-shadow: none !important;
}
`
