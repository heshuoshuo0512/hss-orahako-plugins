/**
 * Raw Street-Poster Neo-Brutalist stylesheet for `hss.shell.neobrutalism`.
 *
 * Scoped to `html[data-orahako-shell="neobrutalism"]` so switching back to the
 * default shell restores host styles immediately with zero global residue.
 */
export interface NeobrutalFontUrls {
  readonly archivoUrl?: string
  readonly condensedUrl?: string
}

export function buildNeobrutalistShellCss(fonts: NeobrutalFontUrls = {}): string {
  const fontFaces = [
    fonts.archivoUrl
      ? `@font-face {
  font-family: "NeoBrutal Archivo";
  src: url("${fonts.archivoUrl}") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}`
      : "",
    fonts.condensedUrl
      ? `@font-face {
  font-family: "NeoBrutal Condensed";
  src: url("${fonts.condensedUrl}") format("truetype");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}`
      : "",
  ]
    .filter(Boolean)
    .join("\n")

  return `${fontFaces}

/* ================================================================== *
 * 1. Tokens & High-Saturation Screen-Print Palette
 * ================================================================== */

html[data-orahako-shell="neobrutalism"] {
  color-scheme: light;

  --font-sans: "NeoBrutal Archivo", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
  --font-heading: "NeoBrutal Archivo", "Arial Black", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif;
  --font-condensed: "NeoBrutal Condensed", "NeoBrutal Archivo", "Arial Narrow", "PingFang SC", "Noto Sans SC", sans-serif;
  --font-mono: "JetBrains Mono", "SFMono-Regular", ui-monospace, Menlo, Consolas, monospace;

  /* Raw newsprint stock + 100% printing ink */
  --background: #ece9df;
  --foreground: #0a0a0a;
  --card: #ffffff;
  --card-foreground: #0a0a0a;
  --popover: #ffffff;
  --popover-foreground: #0a0a0a;

  /* Keep --primary dark ink so inline .text-primary links keep 18:1 contrast;
     all primary plates/buttons/active tabs flood with --nb-yellow. */
  --primary: #0a0a0a;
  --primary-foreground: #ffffff;
  --secondary: #dfdcd0;
  --secondary-foreground: #0a0a0a;
  --muted: #e2dfd3;
  --muted-foreground: #33332e;
  --accent: #ffde00;
  --accent-foreground: #0a0a0a;
  --destructive: #ff2a00;
  --border: #0a0a0a;
  --input: #0a0a0a;
  --ring: #0a0a0a;
  --radius: 0rem;

  /* Screen-print high-voltage inks */
  --nb-ink: #0a0a0a;
  --nb-paper: #ece9df;
  --nb-slab: #ffffff;
  --nb-yellow: #ffde00;
  --nb-lime: #b8ff01;
  --nb-cyan: #00e5ff;
  --nb-orange: #ff6b00;
  --nb-red: #ff2a00;
  --nb-cobalt: #1f5eff;
  --nb-pink: #ff4d8d;
  --nb-violet: #b388ff;
  --nb-shadow: #0a0a0a;
  --nb-rule: #0a0a0a;
  --nb-rule-soft: rgba(10, 10, 10, 0.28);

  /* High-saturation poster stickers for timetable (NO pastels) */
  --schedule-1: #ffde00;
  --schedule-2: #b8ff01;
  --schedule-3: #00e5ff;
  --schedule-4: #ff8533;
  --schedule-5: #ff6b9d;
  --schedule-6: #c49bff;
  --schedule-7: #3df2b6;
  --schedule-8: #ffc400;
  --schedule-ink-1: #0a0a0a;
  --schedule-ink-2: #0a0a0a;
  --schedule-ink-3: #0a0a0a;
  --schedule-ink-4: #0a0a0a;
  --schedule-ink-5: #0a0a0a;
  --schedule-ink-6: #0a0a0a;
  --schedule-ink-7: #0a0a0a;
  --schedule-ink-8: #0a0a0a;

  --chart-1: #ffde00;
  --chart-2: #b8ff01;
  --chart-3: #00e5ff;
  --chart-4: #ff6b00;
  --chart-5: #ff2a00;
}

html[data-orahako-shell="neobrutalism"].dark {
  color-scheme: dark;

  --background: #0b0b0a;
  --foreground: #f5f3ea;
  --card: #151513;
  --card-foreground: #f5f3ea;
  --popover: #1a1a17;
  --popover-foreground: #f5f3ea;

  --primary: #ffde00;
  --primary-foreground: #0a0a0a;
  --secondary: #242420;
  --secondary-foreground: #f5f3ea;
  --muted: #20201c;
  --muted-foreground: #bcb9ad;
  --accent: #ffde00;
  --accent-foreground: #0a0a0a;
  --destructive: #ff4733;
  --border: #f0eee4;
  --input: #52514a;
  --ring: #ffde00;
  --radius: 0rem;

  --nb-ink: #f0eee4;
  --nb-paper: #0b0b0a;
  --nb-slab: #151513;
  --nb-yellow: #ffde00;
  --nb-lime: #b8ff01;
  --nb-cyan: #00e5ff;
  --nb-orange: #ff7a1a;
  --nb-red: #ff4733;
  --nb-cobalt: #4d7cff;
  --nb-pink: #ff5c99;
  --nb-violet: #c49bff;
  --nb-shadow: rgba(240, 238, 228, 0.36);
  --nb-rule: #f0eee4;
  --nb-rule-soft: rgba(240, 238, 228, 0.28);

  /* Dark mode vivid screen-print timetable slabs */
  --schedule-1: #3b3300;
  --schedule-2: #223800;
  --schedule-3: #00313d;
  --schedule-4: #3d1c00;
  --schedule-5: #3d1024;
  --schedule-6: #281542;
  --schedule-7: #063827;
  --schedule-8: #3b2800;
  --schedule-ink-1: #ffde00;
  --schedule-ink-2: #b8ff01;
  --schedule-ink-3: #00e5ff;
  --schedule-ink-4: #ff7a1a;
  --schedule-ink-5: #ff5c99;
  --schedule-ink-6: #c49bff;
  --schedule-ink-7: #3df2b6;
  --schedule-ink-8: #ffc400;
}

/* ================================================================== *
 * 2. Strict Brutalist Geometry, Backdrop & Typography
 * ================================================================== */

html[data-orahako-shell="neobrutalism"] *,
html[data-orahako-shell="neobrutalism"] *::before,
html[data-orahako-shell="neobrutalism"] *::after {
  border-radius: 0 !important;
}

html[data-orahako-shell="neobrutalism"] body {
  background-color: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
}

/* Architectural cross-grid + halftone poster paper backdrop */
html[data-orahako-shell="neobrutalism"] body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -20;
  pointer-events: none;
  background-image:
    linear-gradient(to right, var(--nb-ink) 1px, transparent 1px),
    linear-gradient(to bottom, var(--nb-ink) 1px, transparent 1px);
  background-size: 36px 36px;
  opacity: 0.055;
}

html[data-orahako-shell="neobrutalism"].dark body::before {
  opacity: 0.065;
}

html[data-orahako-shell="neobrutalism"] ::selection {
  background-color: var(--nb-yellow);
  color: #0a0a0a;
}

html[data-orahako-shell="neobrutalism"] :is(h1, h2, h3, [data-slot="card-title"], [data-slot="dialog-title"], [data-slot="drawer-title"], [data-slot="sheet-title"]) {
  font-family: var(--font-heading);
  font-weight: 900;
  letter-spacing: -0.03em;
}

/* Turn quiet section labels (SettingsSection / compact SectionCard) into bold newspaper tape headers */
html[data-orahako-shell="neobrutalism"] :is(h2, h3)[class~="uppercase"][class~="text-muted-foreground"] {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  max-width: 100%;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--nb-ink);
  color: var(--nb-yellow);
  padding: 0.2rem 0.55rem;
  font-family: var(--font-condensed);
  font-size: 0.82rem;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  box-shadow: 3px 3px 0 0 var(--nb-yellow);
}

html[data-orahako-shell="neobrutalism"].dark :is(h2, h3)[class~="uppercase"][class~="text-muted-foreground"] {
  border-color: var(--nb-ink);
  background-color: var(--nb-yellow);
  color: #0a0a0a;
  box-shadow: 3px 3px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"]:not(.dark) :is(a, label).text-primary {
  color: #0a0a0a;
  font-weight: 900;
  background-image: linear-gradient(transparent 58%, var(--nb-yellow) 58%);
  text-decoration: none;
  padding: 0 2px;
}

html[data-orahako-shell="neobrutalism"].dark .text-primary {
  color: var(--nb-yellow);
  font-weight: 800;
}

html[data-orahako-shell="neobrutalism"] :where(a, button, [role="button"], [role="tab"], input, select, textarea):focus-visible {
  outline: 3px solid var(--nb-yellow);
  outline-offset: 2px;
}

/* ================================================================== *
 * 3. Bespoke Neo-Brutalist Shell Chrome (Masthead, Keycap Dock, Sidebar, Matrix)
 * ================================================================== */

.nb-shell-root {
  display: flex;
  min-height: 100dvh;
  width: 100%;
  color: var(--foreground);
}

/* ---- Desktop Left Zine Rail ---- */
.nb-sidebar {
  display: none;
}

@media (min-width: 768px) {
  .nb-sidebar {
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
    width: 264px;
    height: 100dvh;
    flex-shrink: 0;
    border-right: 4px solid var(--nb-ink);
    background-color: var(--nb-slab);
    z-index: 30;
  }
}

.nb-brand-block {
  border-bottom: 4px solid var(--nb-ink);
  background-color: var(--nb-yellow);
  color: #0a0a0a;
  padding: 1rem 1.1rem 0.9rem;
}

.nb-brand-kicker {
  display: inline-block;
  border: 2px solid #0a0a0a;
  background-color: #0a0a0a;
  color: var(--nb-yellow);
  padding: 1px 6px;
  font-family: var(--font-condensed);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.nb-brand-title {
  margin-top: 0.35rem;
  font-family: var(--font-heading);
  font-size: 1.65rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.04em;
  color: #0a0a0a;
}

.nb-sidebar-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.nb-nav-group {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.nb-nav-group-header {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-condensed);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted-foreground);
}

.nb-nav-group-code {
  border: 2px solid var(--nb-ink);
  background-color: var(--nb-lime);
  color: #0a0a0a;
  padding: 0 5px;
  font-weight: 900;
}

.nb-nav-list {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.nb-nav-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--nb-paper);
  color: var(--foreground);
  padding: 0.5rem 0.65rem;
  font-weight: 800;
  font-size: 0.9rem;
  text-decoration: none;
  transition: transform 0.08s ease, box-shadow 0.08s ease, background-color 0.08s ease;
}

.nb-nav-item:hover {
  background-color: var(--nb-slab);
  transform: translate(-2px, -2px);
  box-shadow: 4px 4px 0 0 var(--nb-shadow);
}

.nb-nav-item[data-active="true"] {
  background-color: var(--nb-yellow);
  color: #0a0a0a;
  font-weight: 900;
  transform: translate(-2px, -2px);
  box-shadow: 4px 4px 0 0 var(--nb-shadow);
}

.nb-nav-item-code {
  font-family: var(--font-condensed);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  opacity: 0.78;
}

.nb-nav-item[data-active="true"] .nb-nav-item-code {
  opacity: 1;
  border-right: 2px solid #0a0a0a;
  padding-right: 0.4rem;
}

.nb-sidebar-footer {
  border-top: 4px solid var(--nb-ink);
  background-color: var(--nb-paper);
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.nb-sidebar-controls {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.4rem;
}

.nb-ctrl-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  height: 2.25rem;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--nb-slab);
  color: var(--foreground);
  font-family: var(--font-condensed);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  box-shadow: 2px 2px 0 0 var(--nb-shadow);
  cursor: pointer;
}

.nb-ctrl-btn:hover {
  background-color: var(--nb-yellow);
  color: #0a0a0a;
}

.nb-ctrl-btn:active {
  transform: translate(2px, 2px);
  box-shadow: none;
}

/* ---- Main Workspace & Mobile Two-Deck Masthead ---- */
.nb-workspace {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
}

.nb-mobile-header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 35;
  display: flex;
  flex-direction: column;
  background-color: var(--nb-slab);
  border-bottom: 4px solid var(--nb-ink);
  padding-top: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));
}

@media (min-width: 768px) {
  .nb-mobile-header {
    display: none;
  }
}

.nb-ticker {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-height: 28px;
  padding: 0.15rem 0.65rem;
  background-color: #0a0a0a;
  color: var(--nb-yellow);
  border-bottom: 2.5px solid var(--nb-ink);
  font-family: var(--font-condensed);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

html[data-orahako-shell="neobrutalism"].dark .nb-ticker {
  background-color: var(--nb-yellow);
  color: #0a0a0a;
}

.nb-ticker-left {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
}

.nb-ticker-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  background-color: var(--nb-lime);
  border: 1.5px solid currentColor;
  flex-shrink: 0;
}

html[data-orahako-shell="neobrutalism"].dark .nb-ticker-dot {
  background-color: #ff2a00;
}

.nb-ticker-right {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-shrink: 0;
}

.nb-ticker-key {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  height: 20px;
  padding: 0 0.4rem;
  border: 1.5px solid currentColor;
  background: transparent;
  color: inherit;
  font-family: var(--font-condensed);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  cursor: pointer;
}

.nb-ticker-key:active {
  background-color: var(--nb-lime);
  color: #0a0a0a;
}

.nb-title-deck {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.55rem 0.75rem;
  background-color: var(--nb-slab);
}

.nb-mobile-header[data-nb-compact="true"] .nb-title-deck {
  padding: 0.35rem 0.65rem;
}

.nb-title-left {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-width: 0;
  flex: 1;
}

.nb-stamp-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.15rem;
  height: 2.15rem;
  padding: 0 0.35rem;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--nb-yellow);
  color: #0a0a0a;
  font-family: var(--font-condensed);
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1;
  box-shadow: 3px 3px 0 0 var(--nb-shadow);
  flex-shrink: 0;
}

.nb-back-key {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.2rem;
  height: 2.2rem;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--nb-yellow);
  color: #0a0a0a;
  box-shadow: 3px 3px 0 0 var(--nb-shadow);
  flex-shrink: 0;
  cursor: pointer;
}

.nb-back-key:active {
  transform: translate(2px, 2px);
  box-shadow: none;
}

.nb-mobile-title {
  margin: 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--font-heading);
  font-size: 1.7rem;
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: -0.04em;
  color: var(--foreground);
}

.nb-mobile-header[data-nb-compact="true"] .nb-mobile-title {
  font-size: 1.25rem;
}

.nb-header-actions {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-shrink: 0;
}

/* Style any plugin-injected buttons inside headerActionsNode */
.nb-header-actions button {
  border: 2px solid var(--nb-ink) !important;
  background-color: var(--nb-paper) !important;
  color: var(--foreground) !important;
  font-weight: 800 !important;
  box-shadow: 2px 2px 0 0 var(--nb-shadow) !important;
}

.nb-header-actions button:hover,
.nb-header-actions button:active {
  background-color: var(--nb-yellow) !important;
  color: #0a0a0a !important;
}

/* ---- Desktop Workspace Top Masthead ---- */
.nb-desktop-header {
  display: none;
}

@media (min-width: 768px) {
  .nb-desktop-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    border-bottom: 4px solid var(--nb-ink);
    background-color: var(--nb-slab);
    padding: 0.9rem 1.75rem;
  }
}

.nb-desktop-title-group {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  min-width: 0;
}

.nb-desktop-title {
  margin: 0;
  font-family: var(--font-heading);
  font-size: 2rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.04em;
}

.nb-desktop-route-tag {
  border: 2px solid var(--nb-ink);
  background-color: var(--nb-lime);
  color: #0a0a0a;
  padding: 2px 8px;
  font-family: var(--font-condensed);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

/* ---- Main Outlet Spacing ---- */
.nb-main {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  padding-top: var(--nb-mobile-header-height, calc(5.25rem + var(--safe-area-inset-top, env(safe-area-inset-top, 0px))));
  padding-bottom: var(--mobile-bottom-nav-height, calc(4.25rem + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px))));
}

.nb-main[data-nb-hide-chrome="true"] {
  padding-top: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));
  padding-bottom: var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px));
}

.nb-main[data-nb-fullscreen="true"] {
  height: 100dvh;
  min-height: 0;
  overflow: hidden;
  padding-bottom: var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px));
}

@media (min-width: 768px) {
  .nb-main,
  .nb-main[data-nb-fullscreen="true"] {
    height: auto;
    overflow: visible;
    padding-top: 0;
    padding-bottom: 0;
  }
}

.nb-banners {
  margin: 0.75rem 0.85rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.nb-banners:empty {
  display: none;
}

@media (min-width: 768px) {
  .nb-banners {
    margin: 1.25rem 1.75rem 0;
  }
}

.nb-outlet {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 0.85rem 0.85rem 1.25rem;
}

.nb-outlet[data-nb-fullscreen="true"] {
  min-height: 0;
  overflow: hidden;
  padding: 0;
}

@media (min-width: 768px) {
  .nb-outlet {
    padding: 1.5rem 1.75rem 2.25rem;
  }
}

/* ---- Mobile Mechanical Keycap Bottom Dock ---- */
.nb-dock {
  position: fixed;
  inset: auto 0 0 0;
  z-index: 40;
  display: grid;
  border-top: 4px solid var(--nb-ink);
  background-color: var(--nb-slab);
  padding-bottom: var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px));
}

@media (min-width: 768px) {
  .nb-dock {
    display: none;
  }
}

.nb-dock-key {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-height: 58px;
  padding: 0.35rem 0.25rem 0.4rem;
  border-right: 2.5px solid var(--nb-ink);
  background-color: var(--nb-slab);
  color: var(--foreground);
  text-decoration: none;
  transition: transform 0.1s ease, background-color 0.1s ease;
}

.nb-dock-key:last-child {
  border-right: 0;
}

.nb-dock-key-index {
  position: absolute;
  top: 3px;
  left: 5px;
  font-family: var(--font-condensed);
  font-size: 0.65rem;
  font-weight: 700;
  line-height: 1;
  opacity: 0.6;
}

.nb-dock-key-label {
  font-family: var(--font-heading);
  font-size: 0.72rem;
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: 0.02em;
}

.nb-dock-key[aria-current="page"] {
  background-color: var(--nb-yellow);
  color: #0a0a0a;
  transform: translateY(-5px);
  border-top: 3.5px solid var(--nb-ink);
  box-shadow: 0 5px 0 0 var(--nb-ink);
  z-index: 2;
}

.nb-dock-key[aria-current="page"] .nb-dock-key-index {
  opacity: 1;
  background-color: #0a0a0a;
  color: var(--nb-yellow);
  padding: 1px 3px;
}

/* ---- Command Matrix Drawer ---- */
.nb-matrix-body {
  max-height: 82dvh;
  overflow-y: auto;
  padding: 0.85rem 1rem calc(1.25rem + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)));
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.nb-matrix-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.55rem;
}

.nb-matrix-card {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--nb-slab);
  color: var(--foreground);
  padding: 0.65rem 0.7rem;
  font-weight: 900;
  font-size: 0.88rem;
  text-align: left;
  box-shadow: 4px 4px 0 0 var(--nb-shadow);
  cursor: pointer;
}

.nb-matrix-card[data-active="true"] {
  background-color: var(--nb-yellow);
  color: #0a0a0a;
}

.nb-matrix-card:nth-child(4n + 1) .nb-matrix-badge { background-color: var(--nb-yellow); color: #0a0a0a; }
.nb-matrix-card:nth-child(4n + 2) .nb-matrix-badge { background-color: var(--nb-lime); color: #0a0a0a; }
.nb-matrix-card:nth-child(4n + 3) .nb-matrix-badge { background-color: var(--nb-cyan); color: #0a0a0a; }
.nb-matrix-card:nth-child(4n + 4) .nb-matrix-badge { background-color: var(--nb-orange); color: #0a0a0a; }

.nb-matrix-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.85rem;
  height: 1.85rem;
  border: 2px solid var(--nb-ink);
  font-family: var(--font-condensed);
  font-size: 0.82rem;
  font-weight: 700;
  flex-shrink: 0;
}

.nb-polarity-bar {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border: 3px solid var(--nb-ink);
  background-color: var(--nb-slab);
  box-shadow: 4px 4px 0 0 var(--nb-shadow);
}

.nb-polarity-opt {
  height: 2.4rem;
  border: 0;
  border-right: 2.5px solid var(--nb-ink);
  background: transparent;
  color: var(--foreground);
  font-family: var(--font-condensed);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  cursor: pointer;
}

.nb-polarity-opt:last-child {
  border-right: 0;
}

.nb-polarity-opt[data-active="true"] {
  background-color: var(--nb-yellow);
  color: #0a0a0a;
}

/* ================================================================== *
 * 4. Shared UI Primitives (@orahako/ui-primitives) Overhaul
 * ================================================================== */

html[data-orahako-shell="neobrutalism"] [data-slot="card"] {
  position: relative;
  border: 3px solid var(--nb-ink);
  background-color: var(--card);
  color: var(--card-foreground);
  box-shadow: 6px 6px 0 0 var(--nb-shadow);
}

/* Eliminate stacked shadows on nested cards */
html[data-orahako-shell="neobrutalism"] :is([data-slot="card"], [data-slot="dialog-content"], [data-slot="drawer-content"], [data-slot="sheet-content"]) [data-slot="card"] {
  border-width: 2.5px;
  box-shadow: none;
}

/* Full-bleed brutalist ledger dividers — kill the polite iOS indented hairline */
html[data-orahako-shell="neobrutalism"] [data-slot="card-content"] > *:not(:first-child)::before {
  left: 0 !important;
  right: 0 !important;
  height: 2px !important;
  background-color: var(--nb-ink) !important;
}

html[data-orahako-shell="neobrutalism"] [data-slot="card"] div[class*="border-t"][class*="border-border"],
html[data-orahako-shell="neobrutalism"] [data-slot="card"] [class*="divide-y"] > :not(:first-child) {
  border-top-width: 2px !important;
  border-color: var(--nb-ink) !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
}

/* Rotating high-saturation screen-print stamps on GroupedList rows */
html[data-orahako-shell="neobrutalism"] [data-slot="grouped-list-icon"] {
  width: 2rem;
  height: 2rem;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--nb-yellow);
  color: #0a0a0a;
  box-shadow: 2px 2px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-slot="card-content"] > *:nth-child(4n + 2) [data-slot="grouped-list-icon"] {
  background-color: var(--nb-lime);
}

html[data-orahako-shell="neobrutalism"] [data-slot="card-content"] > *:nth-child(4n + 3) [data-slot="grouped-list-icon"] {
  background-color: var(--nb-cyan);
}

html[data-orahako-shell="neobrutalism"] [data-slot="card-content"] > *:nth-child(4n + 4) [data-slot="grouped-list-icon"] {
  background-color: var(--nb-orange);
}

html[data-orahako-shell="neobrutalism"] [data-slot="card-content"] > :is(button, a, div) span[class*="text-[15px]"] {
  font-weight: 800;
  letter-spacing: -0.01em;
}

html[data-orahako-shell="neobrutalism"] [data-slot="card-content"] > :is(button[type="button"], a):hover {
  background-color: var(--nb-yellow);
  color: #0a0a0a;
}

html[data-orahako-shell="neobrutalism"] [data-slot="card-content"] > :is(button[type="button"], a):hover span,
html[data-orahako-shell="neobrutalism"] [data-slot="card-content"] > :is(button[type="button"], a):hover svg {
  color: #0a0a0a !important;
}

/* Buttons */
html[data-orahako-shell="neobrutalism"] [data-slot="button"] {
  border: 2.5px solid var(--nb-ink);
  font-family: var(--font-heading);
  font-weight: 900;
  letter-spacing: 0.02em;
  box-shadow: 4px 4px 0 0 var(--nb-shadow);
  transition: transform 0.08s ease, box-shadow 0.08s ease, background-color 0.08s ease;
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"]:not([data-variant]),
html[data-orahako-shell="neobrutalism"] [data-slot="button"][data-variant="default"] {
  background-color: var(--nb-yellow);
  color: #0a0a0a;
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"][data-variant="outline"] {
  background-color: var(--card);
  color: var(--foreground);
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"][data-variant="secondary"] {
  background-color: var(--secondary);
  color: var(--secondary-foreground);
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"][data-variant="destructive"] {
  background-color: var(--nb-red);
  color: #ffffff;
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"]:is([data-variant="ghost"], [data-variant="link"]) {
  border-color: transparent;
  box-shadow: none;
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"][data-variant="ghost"]:hover {
  border-color: var(--nb-ink);
  background-color: var(--nb-yellow);
  color: #0a0a0a;
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"]:not([data-variant="ghost"]):not([data-variant="link"]):not([aria-haspopup]):active:not(:disabled) {
  transform: translate(3px, 3px);
  box-shadow: 1px 1px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"]:is(:disabled, [data-disabled]) {
  opacity: 1 !important;
  border-color: var(--nb-ink);
  background-color: var(--muted) !important;
  color: var(--muted-foreground) !important;
  box-shadow: none !important;
}

/* Badges */
html[data-orahako-shell="neobrutalism"] [data-slot="badge"] {
  border: 2px solid var(--nb-ink);
  padding-inline: 0.45rem;
  font-family: var(--font-condensed);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

html[data-orahako-shell="neobrutalism"] [data-slot="badge"]:not([data-variant]),
html[data-orahako-shell="neobrutalism"] [data-slot="badge"][data-variant="default"] {
  background-color: var(--nb-yellow);
  color: #0a0a0a;
}

html[data-orahako-shell="neobrutalism"] [data-slot="badge"][data-variant="secondary"] {
  background-color: var(--nb-lime);
  color: #0a0a0a;
}

html[data-orahako-shell="neobrutalism"] [data-slot="badge"][data-variant="outline"] {
  background-color: var(--card);
  color: var(--foreground);
}

html[data-orahako-shell="neobrutalism"] [data-slot="badge"][data-variant="destructive"] {
  background-color: var(--nb-red);
  color: #ffffff;
}

/* Inputs, Selects, Tabs, Switches, ToggleGroups */
html[data-orahako-shell="neobrutalism"] :is([data-slot="input"], [data-slot="textarea"], [data-slot="select-trigger"], [data-slot="input-group"]) {
  border: 2.5px solid var(--nb-ink) !important;
  background-color: var(--card) !important;
  color: var(--foreground) !important;
  font-weight: 700;
  box-shadow: 3px 3px 0 0 var(--nb-shadow) !important;
}

html[data-orahako-shell="neobrutalism"] [data-slot="input-group"] [data-slot="input"] {
  border: 0 !important;
  box-shadow: none !important;
  background-color: transparent !important;
}

html[data-orahako-shell="neobrutalism"] [data-slot="tabs-list"] {
  border: 3px solid var(--nb-ink);
  background-color: var(--card);
  padding: 3px;
  gap: 3px;
  box-shadow: 4px 4px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-slot="tabs-trigger"] {
  border: 2px solid transparent;
  font-family: var(--font-heading);
  font-weight: 900;
  color: var(--muted-foreground);
}

html[data-orahako-shell="neobrutalism"] [data-slot="tabs-trigger"]:is([data-state="active"], [data-active="true"]) {
  border-color: var(--nb-ink);
  background-color: var(--nb-yellow) !important;
  color: #0a0a0a !important;
  box-shadow: none !important;
}

html[data-orahako-shell="neobrutalism"] [data-slot="switch"] {
  box-sizing: border-box;
  padding: 2px;
  border: 2.5px solid var(--nb-ink) !important;
  background-color: var(--secondary) !important;
  box-shadow: 2px 2px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-slot="switch"]:is([data-state="checked"], [data-checked], [aria-checked="true"]) {
  background-color: var(--nb-lime) !important;
}

html[data-orahako-shell="neobrutalism"] [data-slot="switch"] [data-slot="switch-thumb"] {
  box-sizing: border-box;
  width: 15px !important;
  height: 15px !important;
  border: 2px solid #0a0a0a !important;
  background-color: #ffffff !important;
  box-shadow: none !important;
}

html[data-orahako-shell="neobrutalism"] [data-slot="switch"]:is([data-state="checked"], [data-checked], [aria-checked="true"]) [data-slot="switch-thumb"] {
  background-color: #0a0a0a !important;
}

html[data-orahako-shell="neobrutalism"] [data-slot="toggle-group"] {
  border: 2.5px solid var(--nb-ink);
  background-color: var(--card);
  padding: 2px;
  gap: 2px;
  box-shadow: 3px 3px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-slot="toggle-group-item"] {
  border: 2px solid transparent !important;
  font-weight: 800;
  box-shadow: none !important;
}

html[data-orahako-shell="neobrutalism"] [data-slot="toggle-group-item"]:is([data-state="on"], [aria-checked="true"]) {
  border-color: var(--nb-ink) !important;
  background-color: var(--nb-yellow) !important;
  color: #0a0a0a !important;
  font-weight: 900;
}

html[data-orahako-shell="neobrutalism"] [data-slot="avatar"] {
  border: 2.5px solid #0a0a0a;
  background-color: #ffffff;
  --tw-ring-shadow: 0 0 #0000 !important;
}

html[data-orahako-shell="neobrutalism"] [data-slot="avatar-fallback"] {
  background-color: #0a0a0a;
  color: var(--nb-yellow);
  font-family: var(--font-condensed);
  font-weight: 900;
}

html[data-orahako-shell="neobrutalism"] [data-slot="progress"] {
  height: 0.9rem;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--card);
}

html[data-orahako-shell="neobrutalism"] [data-slot="progress-indicator"] {
  background-color: var(--nb-lime);
  background-image: repeating-linear-gradient(
    -45deg,
    var(--nb-lime) 0 8px,
    #9be000 8px 16px
  );
  border-right: 2.5px solid var(--nb-ink);
}

html[data-orahako-shell="neobrutalism"] :is([data-slot="dialog-content"], [data-slot="drawer-content"], [data-slot="sheet-content"], [data-slot="dropdown-menu-content"], [data-slot="select-content"]) {
  border: 3.5px solid var(--nb-ink);
  background-color: var(--popover);
  color: var(--popover-foreground);
  box-shadow: 8px 8px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-sonner-toast] {
  border: 3px solid var(--nb-ink) !important;
  background-color: var(--nb-yellow) !important;
  color: #0a0a0a !important;
  font-weight: 900 !important;
  box-shadow: 5px 5px 0 0 var(--nb-shadow) !important;
}

/* ================================================================== *
 * 5. Bold Per-Page Color-Blocked Brutalist Compositions
 * ================================================================== */

/* ---- 5.1 Overview: Poster Yellow ID Block + Inverted Black Next-Course Slab ---- */
html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-profile-card] {
  border: 3.5px solid var(--nb-ink);
  background-color: var(--nb-yellow) !important;
  color: #0a0a0a !important;
  padding: 0.9rem 1rem;
  box-shadow: 7px 7px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-profile-card] :is(div, span, p, [data-slot="card-title"], [data-slot="card-description"]) {
  color: #0a0a0a !important;
}

html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-profile-card] [data-slot="avatar-fallback"] {
  background-color: #0a0a0a !important;
  color: var(--nb-yellow) !important;
}

html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-profile-card] .font-semibold,
html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-profile-card] [data-slot="card-title"] {
  font-family: var(--font-heading);
  font-size: 1.35rem;
  font-weight: 900;
  letter-spacing: -0.03em;
}

html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-inline="pill"] {
  border: 2.5px solid #0a0a0a;
  background-color: #0a0a0a !important;
  padding: 0.3rem 0.65rem;
  box-shadow: 3px 3px 0 0 #ffffff;
}

html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-profile-card] [data-overview-inline="pill"] :is(div, span, p) {
  color: var(--nb-yellow) !important;
  font-family: var(--font-condensed);
  font-weight: 700 !important;
  letter-spacing: 0.04em;
}

/* Inverted stark black Next-Lesson hero slab with electric yellow shadow */
html[data-orahako-shell="neobrutalism"] [data-overview-course-progress] {
  border: 3.5px solid var(--nb-ink) !important;
  background-color: #0a0a0a !important;
  color: #f6f5ee !important;
  box-shadow: 7px 7px 0 0 var(--nb-yellow) !important;
}

html[data-orahako-shell="neobrutalism"] [data-overview-course-progress] :is(div, span, p, svg) {
  color: #f6f5ee !important;
}

html[data-orahako-shell="neobrutalism"] [data-overview-course-progress] [data-slot="badge"] {
  border-color: #0a0a0a !important;
  background-color: var(--nb-lime) !important;
  color: #0a0a0a !important;
}

/* Evaluation summary banner -> Acid Lime attention block */
html[data-orahako-shell="neobrutalism"] [data-overview-widget*="evaluation"] [data-slot="card"] {
  background-color: var(--nb-lime);
  color: #0a0a0a;
}

html[data-orahako-shell="neobrutalism"] [data-overview-widget*="evaluation"] [data-slot="card"] * {
  color: #0a0a0a !important;
  font-weight: 800;
}

/* ---- 5.2 Timetable: High-Saturation Screen-Print Stickers & Hazard Exam Blocks ---- */
html[data-orahako-shell="neobrutalism"] [data-schedule-grid] {
  border: 3px solid var(--nb-ink);
  background-color: var(--card);
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button:first-child {
  border-right: 2.5px solid var(--nb-ink) !important;
  border-bottom: 2.5px solid var(--nb-ink) !important;
  background-color: #0a0a0a !important;
  color: var(--nb-yellow) !important;
  font-family: var(--font-condensed);
  font-size: 0.95rem;
  font-weight: 700;
}

html[data-orahako-shell="neobrutalism"].dark [data-schedule-grid] > button:first-child {
  background-color: var(--nb-yellow) !important;
  color: #0a0a0a !important;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div[class*="border-b"] {
  border-bottom: 2.5px solid var(--nb-ink) !important;
  border-right: 1.5px solid var(--nb-rule-soft);
  font-family: var(--font-heading);
  font-weight: 900;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div:has(> span.bg-foreground),
html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div[class*="text-primary"] {
  background-color: var(--nb-yellow) !important;
  color: #0a0a0a !important;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div:has(> span.bg-foreground) span.bg-foreground {
  background-color: #0a0a0a !important;
  color: var(--nb-yellow) !important;
  font-family: var(--font-condensed);
  font-weight: 700;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div[style*="grid-column: 1"] {
  border-right: 2.5px solid var(--nb-ink) !important;
  border-bottom: 1.5px solid var(--nb-rule-soft) !important;
  background-color: var(--secondary);
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div[style*="grid-column: 1"] > span:first-child {
  font-family: var(--font-condensed);
  font-size: 0.95rem;
  font-weight: 700;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div[style*="grid-column: 1 / -1"] {
  border-top: 2px solid var(--nb-ink);
  border-bottom: 2px solid var(--nb-ink);
  background-color: #0a0a0a;
  color: var(--nb-yellow);
  font-family: var(--font-condensed);
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] [data-schedule-section] {
  border-bottom: 1px solid var(--nb-rule-soft) !important;
  border-right: 1px solid var(--nb-rule-soft) !important;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] button[class*="bg-schedule-"] {
  border: 2.5px solid var(--nb-ink) !important;
  box-shadow: 2.5px 2.5px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"]:not(.dark) [data-schedule-grid] button[class*="bg-schedule-"] * {
  color: #0a0a0a !important;
}

html[data-orahako-shell="neobrutalism"].dark [data-schedule-grid] button.bg-schedule-1 { border-left: 5px solid var(--schedule-ink-1) !important; }
html[data-orahako-shell="neobrutalism"].dark [data-schedule-grid] button.bg-schedule-2 { border-left: 5px solid var(--schedule-ink-2) !important; }
html[data-orahako-shell="neobrutalism"].dark [data-schedule-grid] button.bg-schedule-3 { border-left: 5px solid var(--schedule-ink-3) !important; }
html[data-orahako-shell="neobrutalism"].dark [data-schedule-grid] button.bg-schedule-4 { border-left: 5px solid var(--schedule-ink-4) !important; }
html[data-orahako-shell="neobrutalism"].dark [data-schedule-grid] button.bg-schedule-5 { border-left: 5px solid var(--schedule-ink-5) !important; }
html[data-orahako-shell="neobrutalism"].dark [data-schedule-grid] button.bg-schedule-6 { border-left: 5px solid var(--schedule-ink-6) !important; }
html[data-orahako-shell="neobrutalism"].dark [data-schedule-grid] button.bg-schedule-7 { border-left: 5px solid var(--schedule-ink-7) !important; }
html[data-orahako-shell="neobrutalism"].dark [data-schedule-grid] button.bg-schedule-8 { border-left: 5px solid var(--schedule-ink-8) !important; }

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] button[class*="bg-schedule-"] > span:first-child {
  font-weight: 900;
}

/* Timetable Exam Block -> Solid Signal Red/Orange Hazard Sticker */
html[data-orahako-shell="neobrutalism"] [data-schedule-grid] button[class*="bg-amber-500"],
html[data-orahako-shell="neobrutalism"] [data-schedule-grid] [data-schedule-entry] {
  border: 2.5px solid var(--nb-ink) !important;
  background-color: var(--nb-red) !important;
  color: #ffffff !important;
  box-shadow: 3px 3px 0 0 var(--nb-shadow) !important;
  --tw-ring-shadow: 0 0 #0000 !important;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] button[class*="bg-amber-500"] * {
  color: #ffffff !important;
  font-weight: 900;
}

/* ---- 5.3 Grades: Solid Poster Yellow Scoreboard + Giant Condensed Numerals ---- */
html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-gpa-summary] {
  border: 4px solid var(--nb-ink);
  background-color: var(--nb-yellow) !important;
  color: #0a0a0a !important;
  box-shadow: 8px 8px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-gpa-summary] :is(button, span, div, svg) {
  color: #0a0a0a;
}

html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-gpa-summary] span[class*="text-4xl"] {
  font-family: var(--font-condensed);
  font-size: 4rem;
  font-weight: 700;
  line-height: 0.92;
  letter-spacing: -0.02em;
  color: #0a0a0a !important;
}

html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-gpa-summary] [data-slot="badge"] {
  border: 2.5px solid #0a0a0a;
  background-color: #0a0a0a !important;
  color: var(--nb-yellow) !important;
  font-size: 1rem;
  padding: 0.25rem 0.65rem;
}

html[data-orahako-shell="neobrutalism"] [data-gpa-band-ruler] > div:first-child > div:first-child {
  height: 0.75rem;
  border: 2.5px solid #0a0a0a;
  background-color: #ffffff;
  gap: 2px;
}

html[data-orahako-shell="neobrutalism"] [data-gpa-band-ruler] > div:first-child > div:last-child {
  width: 0.85rem;
  height: 1.15rem;
  border: 2.5px solid #0a0a0a;
  background-color: var(--nb-red);
}

html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-grade-card] span[class*="text-lg"] {
  font-family: var(--font-condensed);
  font-size: 1.65rem;
  font-weight: 700;
}

html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-grade-card] span.text-destructive {
  color: var(--nb-red) !important;
  text-decoration: underline;
  text-decoration-thickness: 3px;
}

/* ---- 5.4 Profile ("我的"), Exams, Training Plan, Free Rooms ---- */
html[data-orahako-shell="neobrutalism"] :is([data-page="me"] > a:first-child, [data-profile-header="authenticated"], [data-profile-header="guest"]) {
  border: 3.5px solid var(--nb-ink) !important;
  background-color: var(--nb-yellow) !important;
  color: #0a0a0a !important;
  box-shadow: 7px 7px 0 0 var(--nb-shadow) !important;
}

html[data-orahako-shell="neobrutalism"] :is([data-page="me"] > a:first-child, [data-profile-header="authenticated"], [data-profile-header="guest"]) :is(span, div, p, svg) {
  color: #0a0a0a !important;
}

html[data-orahako-shell="neobrutalism"] :is([data-page="me"] > a:first-child, [data-profile-header="authenticated"], [data-profile-header="guest"]) [data-slot="avatar-fallback"] {
  background-color: #0a0a0a !important;
  color: var(--nb-yellow) !important;
}

html[data-orahako-shell="neobrutalism"] :is([data-page="me"] > a:first-child, [data-profile-header="authenticated"]) [data-slot="badge"] {
  background-color: #0a0a0a !important;
  color: var(--nb-yellow) !important;
  border-color: #0a0a0a !important;
}

html[data-orahako-shell="neobrutalism"] [data-page="exams"] [data-exam-card="upcoming"] {
  border-left: 8px solid var(--nb-yellow);
}

html[data-orahako-shell="neobrutalism"] [data-page="exams"] [data-exam-card="upcoming"] [data-exam-countdown] {
  background-color: var(--nb-red) !important;
  color: #ffffff !important;
  border-color: var(--nb-ink) !important;
  box-shadow: 2px 2px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] :is([data-page="free-rooms"], [data-page="school-schedule"]) button[class*="rounded-full"],
html[data-orahako-shell="neobrutalism"] button[class*="rounded-full"][class*="border-border"],
html[data-orahako-shell="neobrutalism"] button[class*="rounded-full"][class*="border-primary"] {
  border: 2.5px solid var(--nb-ink) !important;
  box-shadow: 3px 3px 0 0 var(--nb-shadow) !important;
  font-weight: 900;
}

html[data-orahako-shell="neobrutalism"] button[class*="rounded-full"][class*="border-primary"] {
  background-color: var(--nb-yellow) !important;
  color: #0a0a0a !important;
}

/* Protect fullscreen touch-pan seat maps & Leaflet canvases */
html[data-orahako-shell="neobrutalism"] .leaflet-container,
html[data-orahako-shell="neobrutalism"] .leaflet-container * {
  box-shadow: none;
}

html[data-orahako-shell="neobrutalism"] .fixed.inset-0.touch-none {
  border: 0 !important;
  box-shadow: none !important;
}
`
}
