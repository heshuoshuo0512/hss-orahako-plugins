/**
 * Global Neo-Brutalist canvas, sharp zero-radius geometry, halftone print grid,
 * editorial grotesque typography, and utility overrides.
 */
export const baseCss = `
/* Strict 90-degree architectural geometry across all elements and pseudo-elements. */
*,
*::before,
*::after {
  border-radius: 0 !important;
}

html {
  color-scheme: light;
}

html.dark,
.dark {
  color-scheme: dark;
}

body {
  background-color: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

/* Poster headline weight & tight editorial tracking. */
h1,
h2,
h3,
[data-slot="card-title"],
[data-slot="dialog-title"],
[data-slot="drawer-title"],
[data-slot="sheet-title"] {
  font-family: var(--font-heading);
  font-weight: 900;
  letter-spacing: -0.025em;
}

/* Section index headers (SettingsSection, compact SectionCard):
   bold black stamp bar with an electric yellow leading block instead of faint muted text. */
h2[class~="uppercase"][class~="text-muted-foreground"],
h3[class~="uppercase"][class~="text-muted-foreground"] {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  border-left: 6px solid var(--brand);
  padding-left: 0.5rem;
  font-family: var(--font-heading);
  font-size: 0.78rem;
  font-weight: 900;
  line-height: 1.2;
  letter-spacing: 0.08em;
  color: var(--foreground);
}

code,
kbd,
pre,
samp {
  font-family: var(--font-mono);
}

.tabular-nums {
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}

::selection {
  background-color: var(--brand);
  color: var(--brand-foreground);
}

:where(a, button, [role="button"], [role="tab"], [role="menuitem"], input, select, textarea, summary):focus-visible {
  outline: 3px solid var(--brand);
  outline-offset: 2px;
}

/* Raw zine halftone dot-matrix backdrop behind application content (hidden over custom wallpapers). */
html:not(:has([data-shell-background])) body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -20;
  pointer-events: none;
  background-image: radial-gradient(var(--edge) 1.15px, transparent 1.15px);
  background-size: 20px 20px;
  opacity: 0.075;
}

html.dark:not(:has([data-shell-background])) body::before {
  opacity: 0.065;
}

/* Re-point compiled Tailwind shadow slots to zero-blur brutalist offset blocks. */
.shadow-2xs,
.shadow-xs {
  --tw-shadow: 2px 2px 0 0 var(--shadow-color) !important;
}

.shadow-sm {
  --tw-shadow: 3px 3px 0 0 var(--shadow-color) !important;
}

.shadow-md {
  --tw-shadow: 4px 4px 0 0 var(--shadow-color) !important;
}

.shadow-lg {
  --tw-shadow: 6px 6px 0 0 var(--shadow-color) !important;
}

.shadow-xl {
  --tw-shadow: 8px 8px 0 0 var(--shadow-color) !important;
}

.shadow-2xl {
  --tw-shadow: 10px 10px 0 0 var(--shadow-color) !important;
}

/* Inline text-primary links & accents:
   - Light mode: bold black ink with a thick poster-yellow highlighter bar underneath.
   - Dark mode: electric poster yellow text. */
html:not(.dark) a.text-primary,
html:not(.dark) label.text-primary {
  color: var(--foreground);
  font-weight: 800;
  text-decoration: underline;
  text-decoration-color: var(--brand);
  text-decoration-thickness: 3px;
  text-underline-offset: 3px;
}

html.dark .text-primary {
  color: var(--brand);
}

/* Accent fills & subtle primary washes shift to poster yellow. */
span.bg-primary,
div.bg-primary,
i.bg-primary {
  background-color: var(--brand);
  color: var(--brand-foreground);
}

[class~="bg-primary/5"] {
  background-color: color-mix(in oklab, var(--brand) 16%, transparent);
}

[class~="bg-primary/10"] {
  background-color: color-mix(in oklab, var(--brand) 24%, transparent);
}

.border-primary,
.ring-primary {
  border-color: var(--edge);
  --tw-ring-color: var(--brand);
}

/* Saturated side rails for course blocks. */
.border-l-schedule-ink-1 { border-left-color: var(--schedule-ink-1); }
.border-l-schedule-ink-2 { border-left-color: var(--schedule-ink-2); }
.border-l-schedule-ink-3 { border-left-color: var(--schedule-ink-3); }
.border-l-schedule-ink-4 { border-left-color: var(--schedule-ink-4); }
.border-l-schedule-ink-5 { border-left-color: var(--schedule-ink-5); }
.border-l-schedule-ink-6 { border-left-color: var(--schedule-ink-6); }
.border-l-schedule-ink-7 { border-left-color: var(--schedule-ink-7); }
.border-l-schedule-ink-8 { border-left-color: var(--schedule-ink-8); }

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
`
