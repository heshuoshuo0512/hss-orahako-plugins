/**
 * Multi-Color Pop Neo-Brutalist stylesheet for `hss.shell.neobrutalism`.
 *
 * Scoped to `html[data-orahako-shell="neobrutalism"]` so switching back to the
 * default shell restores host styles immediately with zero global residue.
 */
import { INK_EDITIONS } from "./store"

export interface NeobrutalFontUrls {
  readonly archivoUrl?: string
  readonly condensedUrl?: string
}

function buildEditionTokenRule(edition: (typeof INK_EDITIONS)[number]): string {
  const colorVars = edition.colors
    .map((stop, idx) => `  --nb-c${idx + 1}: ${stop.bg};\n  --nb-on-c${idx + 1}: ${stop.fg};`)
    .join("\n")
  const stickerVars = edition.stickers
    .map(
      (stop, idx) =>
        `  --schedule-${idx + 1}: ${stop.bg};\n  --schedule-ink-${idx + 1}: ${stop.fg};`
    )
    .join("\n")

  return `
html[data-orahako-shell="neobrutalism"][data-nb-ink="${edition.id}"] {
  --nb-paper-light: ${edition.paperLight};
  --nb-paper-dark: ${edition.paperDark};
${colorVars}
${stickerVars}
}`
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

  const defaultEdition = INK_EDITIONS[0]
  const defaultColorVars = defaultEdition.colors
    .map((stop, idx) => `  --nb-c${idx + 1}: ${stop.bg};\n  --nb-on-c${idx + 1}: ${stop.fg};`)
    .join("\n")
  const defaultStickerVars = defaultEdition.stickers
    .map(
      (stop, idx) =>
        `  --schedule-${idx + 1}: ${stop.bg};\n  --schedule-ink-${idx + 1}: ${stop.fg};`
    )
    .join("\n")

  const inkSelectors = INK_EDITIONS.map(buildEditionTokenRule).join("\n")

  const scheduleButtonRules = Array.from(
    { length: 8 },
    (_, idx) => `
html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button.bg-schedule-${idx + 1} {
  background-color: var(--schedule-${idx + 1}) !important;
  color: var(--schedule-ink-${idx + 1}) !important;
}`
  ).join("\n")

  return `${fontFaces}

/* ================================================================== *
 * 1. Tokens & Multi-Color High-Saturation Neo-Brutalist Palettes
 * ================================================================== */

html[data-orahako-shell="neobrutalism"] {
  color-scheme: light;

  --font-sans: "NeoBrutal Archivo", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
  --font-heading: "NeoBrutal Archivo", "Arial Black", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif;
  --font-condensed: "NeoBrutal Condensed", "NeoBrutal Archivo", "Arial Narrow", "PingFang SC", "Noto Sans SC", sans-serif;
  --font-mono: "JetBrains Mono", "SFMono-Regular", ui-monospace, Menlo, Consolas, monospace;

  --nb-paper-light: ${defaultEdition.paperLight};
  --nb-paper-dark: ${defaultEdition.paperDark};
${defaultColorVars}
${defaultStickerVars}

  --nb-accent: var(--nb-c1);
  --nb-on-accent: var(--nb-on-c1);
  --nb-accent-wash: color-mix(in srgb, var(--nb-c1) 18%, var(--card));
  --nb-alert: #e01e37;
  --nb-on-alert: #ffffff;

  --background: var(--nb-paper-light);
  --foreground: #0a0a0a;
  --card: #ffffff;
  --card-foreground: #0a0a0a;
  --popover: #ffffff;
  --popover-foreground: #0a0a0a;

  --primary: var(--foreground);
  --primary-foreground: var(--card);
  --secondary: color-mix(in srgb, var(--foreground) 7%, var(--background));
  --secondary-foreground: var(--foreground);
  --muted: color-mix(in srgb, var(--foreground) 6%, var(--background));
  --muted-foreground: #2e2e2a;
  --accent: var(--nb-c1);
  --accent-foreground: var(--nb-on-c1);
  --destructive: #d91e36;
  --border: var(--nb-ink);
  --input: var(--nb-ink);
  --ring: var(--nb-ink);
  --radius: 0rem;

  --nb-ink: var(--foreground);
  --nb-paper: var(--background);
  --nb-slab: var(--card);
  --nb-shadow: #0a0a0a;
  --nb-rule-soft: color-mix(in srgb, var(--nb-ink) 26%, transparent);

  --chart-1: var(--nb-c1);
  --chart-2: var(--nb-c2);
  --chart-3: var(--nb-c3);
  --chart-4: var(--nb-c4);
  --chart-5: var(--nb-c5);
}

${inkSelectors}

html[data-orahako-shell="neobrutalism"].dark {
  color-scheme: dark;

  --background: var(--nb-paper-dark);
  --foreground: #f5f3ea;
  --card: #16161a;
  --card-foreground: #f5f3ea;
  --popover: #1b1b20;
  --popover-foreground: #f5f3ea;

  --secondary: #24242b;
  --muted: #202027;
  --muted-foreground: #c4c1b6;
  --destructive: #ff6b7a;
  --nb-shadow: rgba(245, 243, 234, 0.42);
}

/* ================================================================== *
 * 2. Strict Brutalist Geometry, Backdrop & Typography
 * ================================================================== */

html[data-orahako-shell="neobrutalism"]:not([data-nb-vibe="pop"]) *,
html[data-orahako-shell="neobrutalism"]:not([data-nb-vibe="pop"]) *::before,
html[data-orahako-shell="neobrutalism"]:not([data-nb-vibe="pop"]) *::after {
  border-radius: 0 !important;
}

html[data-orahako-shell="neobrutalism"] body {
  background-color: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  overflow-x: clip;
}

html[data-orahako-shell="neobrutalism"] :where(a, button, [role="button"], [role="tab"], [role="switch"], input, select, textarea, summary) {
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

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
  opacity: 0.06;
}

html[data-orahako-shell="neobrutalism"].dark body::before {
  opacity: 0.075;
}

html[data-orahako-shell="neobrutalism"] ::selection {
  background-color: var(--nb-c1);
  color: var(--nb-on-c1);
}

html[data-orahako-shell="neobrutalism"] :is(h1, h2, h3, [data-slot="card-title"], [data-slot="dialog-title"], [data-slot="drawer-title"], [data-slot="sheet-title"]) {
  font-family: var(--font-heading);
  font-weight: 900;
  letter-spacing: -0.03em;
}

/* Multi-color brutalist tape headers on section titles */
html[data-orahako-shell="neobrutalism"] :is(h2, h3)[class~="uppercase"][class~="text-muted-foreground"] {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  max-width: 100%;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--nb-c2);
  color: var(--nb-on-c2);
  padding: 0.22rem 0.6rem;
  font-family: var(--font-condensed);
  font-size: 0.84rem;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  box-shadow: 3px 3px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] section:nth-of-type(even) > :is(h2, h3)[class~="uppercase"][class~="text-muted-foreground"],
html[data-orahako-shell="neobrutalism"] div:nth-child(even) > :is(h2, h3)[class~="uppercase"][class~="text-muted-foreground"],
html[data-orahako-shell="neobrutalism"] [data-overview-widget]:nth-child(3n + 2) :is(h2, h3)[class~="uppercase"][class~="text-muted-foreground"] {
  background-color: var(--nb-c5);
  color: var(--nb-on-c5);
}

html[data-orahako-shell="neobrutalism"] [data-overview-widget]:nth-child(3n + 3) :is(h2, h3)[class~="uppercase"][class~="text-muted-foreground"] {
  background-color: var(--nb-c4);
  color: var(--nb-on-c4);
}

html[data-orahako-shell="neobrutalism"] :is(a, label).text-primary {
  font-weight: 900;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

html[data-orahako-shell="neobrutalism"] :where(a, button, [role="button"], [role="tab"], input, select, textarea):focus-visible {
  outline: 3px solid var(--nb-c3);
  outline-offset: 2px;
}

/* ================================================================== *
 * 3. Bespoke Neo-Brutalist Shell Chrome (Masthead, Keycap Dock, Sidebar, Matrix)
 * ================================================================== */

.nb-shell-root {
  display: flex;
  min-height: 100dvh;
  width: 100%;
  max-width: 100vw;
  overflow-x: clip;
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
  background-color: var(--nb-c1);
  color: var(--nb-on-c1);
  padding: 1rem 1.1rem 0.9rem;
}

.nb-brand-kicker {
  display: inline-block;
  border: 2px solid #0a0a0a;
  background-color: var(--nb-c3);
  color: var(--nb-on-c3);
  padding: 1px 6px;
  font-family: var(--font-condensed);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  box-shadow: 2px 2px 0 0 #0a0a0a;
}

.nb-brand-title {
  margin-top: 0.4rem;
  font-family: var(--font-heading);
  font-size: 1.7rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.04em;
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
  background-color: var(--nb-c1);
  color: var(--nb-on-c1);
  padding: 0 5px;
  font-weight: 900;
  box-shadow: 2px 2px 0 0 var(--nb-shadow);
}

.nb-nav-group:nth-child(3n + 2) .nb-nav-group-code {
  background-color: var(--nb-c2);
  color: var(--nb-on-c2);
}

.nb-nav-group:nth-child(3n + 3) .nb-nav-group-code {
  background-color: var(--nb-c3);
  color: var(--nb-on-c3);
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
  background-color: var(--nb-c2);
  color: var(--nb-on-c2);
  transform: translate(-2px, -2px);
  box-shadow: 4px 4px 0 0 var(--nb-shadow);
}

.nb-nav-item[data-active="true"] {
  background-color: var(--nb-c1);
  color: var(--nb-on-c1);
  font-weight: 900;
  transform: translate(-2px, -2px);
  box-shadow: 4px 4px 0 0 var(--nb-shadow);
}

.nb-nav-item-code {
  font-family: var(--font-condensed);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  opacity: 0.82;
}

.nb-nav-item[data-active="true"] .nb-nav-item-code {
  opacity: 1;
  border-right: 2px solid currentColor;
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

.nb-studio-launch-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  height: 2.35rem;
  padding: 0 0.65rem;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--nb-c2);
  color: var(--nb-on-c2);
  font-family: var(--font-heading);
  font-size: 0.82rem;
  font-weight: 900;
  box-shadow: 3px 3px 0 0 var(--nb-shadow);
  cursor: pointer;
}

.nb-studio-launch-btn:hover {
  background-color: var(--nb-c1);
  color: var(--nb-on-c1);
}

.nb-studio-launch-btn:active {
  transform: translate(2px, 2px);
  box-shadow: none;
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
  background-color: var(--nb-c2);
  color: var(--nb-on-c2);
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
  overflow-x: clip;
  flex-direction: column;
}

.nb-header-host {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 35;
  display: flex;
  flex-direction: column;
}

.nb-mobile-header {
  display: flex;
  flex-direction: column;
  background-color: var(--nb-slab);
  border-bottom: 4px solid var(--nb-ink);
  padding-top: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));
}

@media (min-width: 768px) {
  .nb-header-host {
    position: relative;
    inset: auto;
    z-index: 25;
  }

  .nb-mobile-header {
    display: none;
  }
}

.nb-header-host [data-network-detailed-bar] > div {
  border-bottom: 2.5px solid var(--nb-ink) !important;
  background-color: var(--nb-c3) !important;
  color: var(--nb-on-c3) !important;
  backdrop-filter: none !important;
}

.nb-header-host [data-network-debug-panel] > div {
  border: 3px solid var(--nb-ink) !important;
  border-radius: 0 !important;
  background-color: var(--nb-slab) !important;
  color: var(--foreground) !important;
  box-shadow: 6px 6px 0 0 var(--nb-shadow) !important;
  backdrop-filter: none !important;
}

.nb-ticker {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-height: 28px;
  padding: 0.15rem 0.65rem;
  background-color: #0a0a0a;
  color: #ffffff;
  border-bottom: 2.5px solid var(--nb-ink);
  font-family: var(--font-condensed);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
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
  width: 9px;
  height: 9px;
  background-color: var(--nb-c1);
  border: 1.5px solid #ffffff;
  flex-shrink: 0;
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
  padding: 0 0.42rem;
  border: 1.5px solid #ffffff;
  background: transparent;
  color: #ffffff;
  font-family: var(--font-condensed);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  cursor: pointer;
}

.nb-ticker-key[data-nb-style-open] {
  background-color: var(--nb-c2);
  color: var(--nb-on-c2);
  border-color: #ffffff;
}

.nb-ticker-key[data-nb-matrix-open] {
  background-color: var(--nb-c3);
  color: var(--nb-on-c3);
  border-color: #ffffff;
}

.nb-ticker-key:active {
  background-color: var(--nb-c1);
  color: var(--nb-on-c1);
}

.nb-title-deck {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem 0.5rem;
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
  min-width: 7.5rem;
  flex: 1 1 auto;
}

.nb-stamp-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.15rem;
  height: 2.15rem;
  padding: 0 0.35rem;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--nb-c2);
  color: var(--nb-on-c2);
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
  background-color: var(--nb-c2);
  color: var(--nb-on-c2);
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
  font-size: clamp(1.3rem, 5.2vw, 1.7rem);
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
  justify-content: flex-end;
  gap: 0.35rem;
  max-width: 100%;
  margin-left: auto;
  flex-shrink: 0;
}

.nb-header-actions button {
  border: 2px solid var(--nb-ink) !important;
  background-color: var(--nb-c5) !important;
  color: var(--nb-on-c5) !important;
  font-weight: 800 !important;
  box-shadow: 2px 2px 0 0 var(--nb-shadow) !important;
}

.nb-header-actions button[data-demo-indicator] svg {
  color: inherit;
}

.nb-header-actions button:hover,
.nb-header-actions button:active {
  background-color: var(--nb-c1) !important;
  color: var(--nb-on-c1) !important;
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
  background-color: var(--nb-c3);
  color: var(--nb-on-c3);
  padding: 2px 8px;
  font-family: var(--font-condensed);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  box-shadow: 2px 2px 0 0 var(--nb-shadow);
}

.nb-ribbon-brand-badge {
  border: 2.5px solid #0a0a0a;
  background-color: var(--nb-c1);
  color: var(--nb-on-c1);
  padding: 0.22rem 0.65rem;
  font-family: var(--font-heading);
  font-size: 1.15rem;
  font-weight: 900;
  letter-spacing: -0.03em;
  box-shadow: 3px 3px 0 0 var(--nb-shadow);
}

.nb-mobile-ribbon {
  display: grid;
  border-top: 2.5px solid var(--nb-ink);
  background-color: var(--nb-paper);
}

@media (min-width: 768px) {
  .nb-mobile-ribbon {
    display: none;
  }
}

.nb-mobile-ribbon-tab {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  min-height: 2.35rem;
  padding: 0.25rem 0.3rem;
  border-right: 2px solid var(--nb-ink);
  color: var(--foreground);
  font-family: var(--font-heading);
  font-size: 0.75rem;
  font-weight: 900;
  text-decoration: none;
}

.nb-mobile-ribbon-tab:last-child {
  border-right: 0;
}

.nb-ribbon-tab-code {
  font-family: var(--font-condensed);
  font-size: 0.66rem;
  font-weight: 700;
  opacity: 0.72;
}

.nb-mobile-ribbon-tab[aria-current="page"] {
  background-color: var(--nb-c1);
  color: var(--nb-on-c1);
}

.nb-mobile-ribbon-tab[aria-current="page"] .nb-ribbon-tab-code {
  opacity: 1;
}

.nb-desktop-ribbon {
  display: none;
}

@media (min-width: 768px) {
  .nb-desktop-ribbon {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.42rem;
    padding: 0.55rem 1.75rem;
    border-bottom: 3.5px solid var(--nb-ink);
    background-color: var(--nb-paper);
  }
}

.nb-desktop-ribbon-item {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  height: 2.15rem;
  padding: 0 0.65rem;
  border: 2px solid var(--nb-ink);
  background-color: var(--nb-slab);
  color: var(--foreground);
  font-family: var(--font-heading);
  font-size: 0.82rem;
  font-weight: 900;
  text-decoration: none;
  box-shadow: 2px 2px 0 0 var(--nb-shadow);
  transition: transform 0.08s ease, background-color 0.08s ease;
}

.nb-desktop-ribbon-item:hover {
  background-color: var(--nb-c2);
  color: var(--nb-on-c2);
  transform: translate(-1px, -1px);
}

.nb-desktop-ribbon-item[data-active="true"] {
  background-color: var(--nb-c1);
  color: var(--nb-on-c1);
  box-shadow: 3px 3px 0 0 var(--nb-shadow);
}

.nb-ribbon-item-code {
  font-family: var(--font-condensed);
  font-size: 0.75rem;
  font-weight: 700;
  opacity: 0.8;
}

/* ---- Main Outlet Spacing ---- */
.nb-main {
  display: flex;
  flex: 1;
  min-width: 0;
  overflow-x: clip;
  flex-direction: column;
  padding-top: var(--nb-mobile-header-height, calc(5.25rem + var(--safe-area-inset-top, env(safe-area-inset-top, 0px))));
  padding-bottom: var(--mobile-bottom-nav-height, calc(4.25rem + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px))));
}

.nb-main[data-nb-dock-hidden="true"] {
  padding-bottom: calc(0.85rem + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)));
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

@media (max-width: 767px) {
  .nb-main:has([data-page="schedule"].min-h-0) {
    height: 100dvh;
    min-height: 0;
    overflow: hidden;
  }
}

@media (min-width: 768px) {
  .nb-main,
  .nb-main[data-nb-fullscreen="true"] {
    height: auto;
    overflow: visible;
    padding-top: calc(var(--safe-area-inset-top, env(safe-area-inset-top, 0px)));
    padding-bottom: calc(var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)));
  }
}

.nb-banners {
  margin: 0.75rem 1rem 0;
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
  min-width: 0;
  flex-direction: column;
  padding: 1rem 1rem 1.25rem;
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
  left: 4px;
  padding: 1px 3px;
  border: 1.5px solid var(--nb-ink);
  background-color: var(--nb-c1);
  color: var(--nb-on-c1);
  font-family: var(--font-condensed);
  font-size: 0.62rem;
  font-weight: 700;
  line-height: 1;
}

.nb-dock-key:nth-child(4n + 2) .nb-dock-key-index {
  background-color: var(--nb-c2);
  color: var(--nb-on-c2);
}

.nb-dock-key:nth-child(4n + 3) .nb-dock-key-index {
  background-color: var(--nb-c3);
  color: var(--nb-on-c3);
}

.nb-dock-key:nth-child(4n + 4) .nb-dock-key-index {
  background-color: var(--nb-c4);
  color: var(--nb-on-c4);
}

.nb-dock-key-label {
  font-family: var(--font-heading);
  font-size: 0.72rem;
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: 0.02em;
}

.nb-dock-key[aria-current="page"] {
  background-color: var(--nb-c1);
  color: var(--nb-on-c1);
  transform: translateY(-5px);
  border-top: 3.5px solid var(--nb-ink);
  box-shadow: 0 5px 0 0 var(--nb-ink);
  z-index: 2;
}

.nb-dock-key[aria-current="page"] .nb-dock-key-index {
  background-color: #0a0a0a;
  color: #ffffff;
  border-color: #0a0a0a;
}

/* ---- Pure Neo-Brutalist Style & Haptics Studio Drawer ---- */
.nb-matrix-drawer {
  max-height: calc(90dvh - var(--safe-area-inset-top, env(safe-area-inset-top, 0px))) !important;
}

.nb-matrix-body {
  flex: 1 1 auto;
  min-height: 0;
  max-height: calc(78dvh - var(--safe-area-inset-top, env(safe-area-inset-top, 0px)));
  overflow-y: auto;
  overscroll-behavior: contain;
  touch-action: pan-y;
  -webkit-overflow-scrolling: touch;
  padding: 0.65rem 1rem calc(1.1rem + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)));
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.nb-matrix-body :where(button, a) {
  touch-action: pan-y manipulation;
}

@media (min-width: 768px) {
  .nb-matrix-drawer {
    max-width: 640px;
    margin-inline: auto;
  }
}

.nb-studio-stack {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.nb-haptic-legend {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.28rem;
}

.nb-haptic-status {
  padding: 1px 6px;
  border: 1.5px solid var(--nb-ink);
  background-color: var(--nb-c5);
  color: var(--nb-on-c5);
  font-family: var(--font-condensed);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.nb-haptic-status[data-status="unsupported"],
.nb-haptic-status[data-status="no-vibrator"] {
  background-color: var(--muted);
  color: var(--muted-foreground);
}

.nb-haptic-test-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem;
  margin-top: 0.35rem;
  padding: 0.32rem 0.45rem;
  border: 2px dashed var(--nb-ink);
  background-color: var(--nb-paper);
}

.nb-haptic-test-label {
  font-family: var(--font-condensed);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--muted-foreground);
  white-space: nowrap;
}

.nb-haptic-test-btns {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.28rem;
  flex: 1;
}

.nb-haptic-test-key {
  height: 1.7rem;
  padding: 0 0.25rem;
  border: 1.5px solid var(--nb-ink);
  background-color: var(--nb-slab);
  color: var(--foreground);
  font-family: var(--font-condensed);
  font-size: 0.72rem;
  font-weight: 700;
  box-shadow: 2px 2px 0 0 var(--nb-shadow);
  cursor: pointer;
}

.nb-haptic-test-key:hover:not(:disabled),
.nb-haptic-test-key:active:not(:disabled) {
  background-color: var(--nb-c3);
  color: var(--nb-on-c3);
}

.nb-haptic-test-key:active:not(:disabled) {
  transform: translate(1.5px, 1.5px);
  box-shadow: none;
}

.nb-haptic-test-key:disabled {
  opacity: 0.45;
  box-shadow: none;
  cursor: not-allowed;
}

.nb-ink-picker {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.nb-ink-picker legend {
  margin-bottom: 0.28rem;
  font-family: var(--font-condensed);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--muted-foreground);
}

.nb-layout-options {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.32rem;
}

.nb-sidebar .nb-layout-options .nb-style-chip {
  justify-content: center;
  padding-inline: 0.2rem;
  font-size: 0.72rem;
}

.nb-sidebar .nb-layout-options .nb-chip-code {
  display: none;
}

.nb-ink-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.32rem;
}

.nb-style-chip {
  display: flex;
  align-items: center;
  gap: 0.28rem;
  min-height: 2.15rem;
  padding: 0.2rem 0.32rem;
  border: 2px solid var(--nb-ink);
  background: var(--nb-slab);
  color: var(--foreground);
  font-family: var(--font-condensed);
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1.1;
  white-space: nowrap;
  box-shadow: 2px 2px 0 0 var(--nb-shadow);
  cursor: pointer;
}

.nb-chip-code {
  padding: 1px 3px;
  border: 1.5px solid #0a0a0a;
  background-color: var(--nb-c3);
  color: var(--nb-on-c3);
  font-size: 0.65rem;
  font-weight: 700;
  line-height: 1;
}

.nb-style-chip[aria-pressed="true"] {
  background-color: var(--nb-c2);
  color: var(--nb-on-c2);
  box-shadow: 3px 3px 0 0 var(--nb-shadow);
}

.nb-style-chip[aria-pressed="true"] .nb-chip-code {
  background-color: #0a0a0a;
  color: #ffffff;
}

.nb-ink-key {
  display: flex;
  align-items: center;
  gap: 0.32rem;
  min-height: 2.55rem;
  padding: 0.28rem 0.34rem;
  border: 2px solid var(--nb-ink);
  background: var(--nb-slab);
  color: var(--foreground);
  font-family: var(--font-condensed);
  font-size: 0.77rem;
  font-weight: 700;
  text-align: left;
  line-height: 1.1;
  white-space: nowrap;
  box-shadow: 2px 2px 0 0 var(--nb-shadow);
  cursor: pointer;
}

.nb-ink-key[aria-pressed="true"] {
  background: var(--nb-c1);
  color: var(--nb-on-c1);
  box-shadow: 3px 3px 0 0 var(--nb-shadow);
}

.nb-ink-swatch-bar {
  display: inline-grid;
  grid-template-columns: repeat(4, 1fr);
  width: 1.36rem;
  height: 0.86rem;
  border: 1.5px solid #0a0a0a;
  flex-shrink: 0;
}

.nb-ink-swatch-bar > span {
  display: block;
  height: 100%;
  border-right: 1px solid #0a0a0a;
}

.nb-ink-swatch-bar > span:last-child {
  border-right: 0;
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
  background-color: var(--nb-c2);
  color: var(--nb-on-c2);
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

html[data-orahako-shell="neobrutalism"] :is([data-slot="card"], [data-slot="dialog-content"], [data-slot="drawer-content"], [data-slot="sheet-content"]) [data-slot="card"] {
  border-width: 2.5px;
  box-shadow: none;
}

/* Full-bleed brutalist ledger dividers */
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

/* 5-Color Silkscreen Pop Stamps on GroupedList Rows */
html[data-orahako-shell="neobrutalism"] [data-slot="grouped-list-icon"] {
  width: 2rem;
  height: 2rem;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--nb-c1);
  color: var(--nb-on-c1);
  box-shadow: 2px 2px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-slot="card-content"] > *:nth-child(5n + 2) [data-slot="grouped-list-icon"] {
  background-color: var(--nb-c2);
  color: var(--nb-on-c2);
}

html[data-orahako-shell="neobrutalism"] [data-slot="card-content"] > *:nth-child(5n + 3) [data-slot="grouped-list-icon"] {
  background-color: var(--nb-c3);
  color: var(--nb-on-c3);
}

html[data-orahako-shell="neobrutalism"] [data-slot="card-content"] > *:nth-child(5n + 4) [data-slot="grouped-list-icon"] {
  background-color: var(--nb-c4);
  color: var(--nb-on-c4);
}

html[data-orahako-shell="neobrutalism"] [data-slot="card-content"] > *:nth-child(5n + 5) [data-slot="grouped-list-icon"] {
  background-color: var(--nb-c5);
  color: var(--nb-on-c5);
}

html[data-orahako-shell="neobrutalism"] [data-slot="grouped-list-icon"] svg {
  color: inherit !important;
}

html[data-orahako-shell="neobrutalism"] [data-slot="card-content"] > :is(button, a, div) span[class*="text-[15px]"] {
  font-weight: 800;
  letter-spacing: -0.01em;
}

html[data-orahako-shell="neobrutalism"] [data-slot="card-content"] > :is(button[type="button"], a):hover {
  background-color: var(--nb-accent-wash);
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
  background-color: var(--nb-c1);
  color: var(--nb-on-c1);
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"][data-variant="outline"] {
  background-color: var(--card);
  color: var(--foreground);
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"][data-variant="secondary"] {
  background-color: var(--nb-c3);
  color: var(--nb-on-c3);
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"][data-variant="destructive"] {
  background-color: var(--nb-alert);
  color: var(--nb-on-alert);
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"]:is([data-variant="ghost"], [data-variant="link"]) {
  border-color: transparent;
  box-shadow: none;
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"][data-variant="ghost"]:hover {
  border-color: var(--nb-ink);
  background-color: var(--nb-c2);
  color: var(--nb-on-c2);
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
  box-shadow: 2px 2px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-slot="badge"]:not([data-variant]),
html[data-orahako-shell="neobrutalism"] [data-slot="badge"][data-variant="default"] {
  background-color: var(--nb-c1);
  color: var(--nb-on-c1);
}

html[data-orahako-shell="neobrutalism"] [data-slot="badge"][data-variant="secondary"] {
  background-color: var(--nb-c3);
  color: var(--nb-on-c3);
}

html[data-orahako-shell="neobrutalism"] [data-slot="badge"][data-variant="outline"] {
  background-color: var(--nb-c5);
  color: var(--nb-on-c5);
}

html[data-orahako-shell="neobrutalism"] [data-slot="badge"][data-variant="destructive"] {
  background-color: var(--nb-alert);
  color: var(--nb-on-alert);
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
  background-color: var(--nb-c1) !important;
  color: var(--nb-on-c1) !important;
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
  background-color: var(--nb-c5) !important;
}

html[data-orahako-shell="neobrutalism"] [data-slot="switch"] [data-slot="switch-thumb"] {
  box-sizing: border-box;
  width: 15px !important;
  height: 15px !important;
  border: 2px solid var(--nb-ink) !important;
  background-color: var(--card) !important;
  box-shadow: none !important;
}

html[data-orahako-shell="neobrutalism"] [data-slot="switch"]:is([data-state="checked"], [data-checked], [aria-checked="true"]) [data-slot="switch-thumb"] {
  border-color: var(--nb-on-c5) !important;
  background-color: var(--nb-on-c5) !important;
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
  background-color: var(--nb-c1) !important;
  color: var(--nb-on-c1) !important;
  font-weight: 900;
}

html[data-orahako-shell="neobrutalism"] [data-slot="avatar"] {
  border: 2.5px solid #0a0a0a;
  background-color: #ffffff;
  --tw-ring-shadow: 0 0 #0000 !important;
}

html[data-orahako-shell="neobrutalism"] [data-slot="avatar-fallback"] {
  background-color: #0a0a0a;
  color: #ffffff;
  font-family: var(--font-condensed);
  font-weight: 900;
}

html[data-orahako-shell="neobrutalism"] [data-slot="progress"] {
  height: 1rem;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--card);
  box-shadow: 2px 2px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-slot="progress-indicator"] {
  background-color: var(--nb-c3);
  border-right: 2.5px solid var(--nb-ink);
}

html[data-orahako-shell="neobrutalism"] thead tr {
  background-color: var(--nb-c2) !important;
  color: var(--nb-on-c2) !important;
  border-bottom: 3px solid var(--nb-ink) !important;
}

html[data-orahako-shell="neobrutalism"] thead th {
  color: inherit !important;
  font-family: var(--font-heading);
  font-weight: 900 !important;
}

html[data-orahako-shell="neobrutalism"] :is([data-slot="dialog-content"], [data-slot="drawer-content"], [data-slot="sheet-content"], [data-slot="dropdown-menu-content"], [data-slot="select-content"]) {
  border: 3.5px solid var(--nb-ink);
  background-color: var(--popover);
  color: var(--popover-foreground);
  box-shadow: 8px 8px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-sonner-toast] {
  border: 3px solid var(--nb-ink) !important;
  background-color: var(--nb-c1) !important;
  color: var(--nb-on-c1) !important;
  font-weight: 900 !important;
  box-shadow: 5px 5px 0 0 var(--nb-shadow) !important;
}

/* ================================================================== *
 * 5. Multi-Color Pop Per-Page Brutalist Compositions
 * ================================================================== */

/* ---- 5.1 Overview: Multi-Color Pop Slabs (c1 Profile + c4 Week + c2 Eval + Black/c3 Hero) ---- */
html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-profile-card] {
  border: 3.5px solid var(--nb-ink);
  background-color: var(--nb-c1) !important;
  color: var(--nb-on-c1) !important;
  padding: 0.9rem 1rem;
  box-shadow: 7px 7px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-profile-card] :is(div, span, p, [data-slot="card-title"], [data-slot="card-description"]) {
  color: var(--nb-on-c1) !important;
}

html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-profile-card] [data-slot="avatar-fallback"] {
  background-color: #0a0a0a !important;
  color: #ffffff !important;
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
  background-color: var(--nb-c3) !important;
  padding: 0.3rem 0.65rem;
  box-shadow: 3px 3px 0 0 #0a0a0a;
}

html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-profile-card] [data-overview-inline="pill"] :is(div, span, p) {
  color: var(--nb-on-c3) !important;
  font-family: var(--font-condensed);
  font-weight: 700 !important;
  letter-spacing: 0.04em;
}

/* Desktop Right-Hand Week Summary -> Solid c4 Pop Slab */
html[data-orahako-shell="neobrutalism"] [data-overview-week-summary="card"] {
  border: 3.5px solid var(--nb-ink) !important;
  background-color: var(--nb-c4) !important;
  color: var(--nb-on-c4) !important;
  box-shadow: 7px 7px 0 0 var(--nb-shadow) !important;
}

html[data-orahako-shell="neobrutalism"] [data-overview-week-summary="card"] :is(div, span, p, svg, [data-slot="card-title"]) {
  color: var(--nb-on-c4) !important;
}

/* Evaluation Summary -> Solid c2 Pop Callout Slab */
html[data-orahako-shell="neobrutalism"] [data-overview-widget*="evaluation"] [data-slot="card"] {
  border: 3.5px solid var(--nb-ink) !important;
  background-color: var(--nb-c2) !important;
  color: var(--nb-on-c2) !important;
  box-shadow: 6px 6px 0 0 var(--nb-shadow) !important;
}

html[data-orahako-shell="neobrutalism"] [data-overview-widget*="evaluation"] [data-slot="card"] :is(div, span, p, svg, [data-slot="card-title"]) {
  color: var(--nb-on-c2) !important;
  font-weight: 800;
}

/* Next-Lesson Hero -> Stark Black Slab + Vivid c3 Offset Shadow & Stamp */
html[data-orahako-shell="neobrutalism"] [data-overview-course-progress] {
  border: 3.5px solid var(--nb-ink) !important;
  background-color: #0a0a0a !important;
  color: #f6f5ee !important;
  box-shadow: 7px 7px 0 0 var(--nb-c3) !important;
}

html[data-orahako-shell="neobrutalism"] [data-overview-course-progress] :is(div, span, p, svg) {
  color: #f6f5ee !important;
}

html[data-orahako-shell="neobrutalism"] [data-overview-course-progress] [data-slot="badge"] {
  border: 2px solid #0a0a0a !important;
  background-color: var(--nb-c3) !important;
  color: var(--nb-on-c3) !important;
  box-shadow: 2px 2px 0 0 #ffffff !important;
}

/* Overview Bottom Data Cards -> Color-Capped Headers & Rotating Pop Badges */
html[data-orahako-shell="neobrutalism"] [data-overview-content] > div:nth-child(1) [data-slot="card"] {
  border-top: 8px solid var(--nb-c5);
}

html[data-orahako-shell="neobrutalism"] [data-overview-content] > div:nth-child(2) [data-slot="card"] {
  border-top: 8px solid var(--nb-c2);
}

html[data-orahako-shell="neobrutalism"] [data-overview-content] :is(button, a, div):nth-child(3n + 1) > [data-slot="badge"],
html[data-orahako-shell="neobrutalism"] [data-overview-content] button:nth-of-type(3n + 1) [data-slot="badge"] {
  background-color: var(--nb-c2) !important;
  color: var(--nb-on-c2) !important;
}

html[data-orahako-shell="neobrutalism"] [data-overview-content] :is(button, a, div):nth-child(3n + 2) > [data-slot="badge"],
html[data-orahako-shell="neobrutalism"] [data-overview-content] button:nth-of-type(3n + 2) [data-slot="badge"] {
  background-color: var(--nb-c3) !important;
  color: var(--nb-on-c3) !important;
}

html[data-orahako-shell="neobrutalism"] [data-overview-content] :is(button, a, div):nth-child(3n + 3) > [data-slot="badge"],
html[data-orahako-shell="neobrutalism"] [data-overview-content] button:nth-of-type(3n + 3) [data-slot="badge"] {
  background-color: var(--nb-c1) !important;
  color: var(--nb-on-c1) !important;
}

/* ---- 5.2 Timetable: 8-Color High-Saturation Vinyl Stickers ---- */
@media (max-width: 767px) {
  html[data-orahako-shell="neobrutalism"] [data-page="schedule"] div[style*="100dvh"] {
    min-height: calc(
      100dvh - var(--nb-mobile-header-height, 4.75rem) - var(--mobile-bottom-nav-height, 4.25rem)
    ) !important;
  }
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] {
  border: 3px solid var(--nb-ink);
  background-color: var(--card);
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button:first-child {
  border-right: 2.5px solid var(--nb-ink) !important;
  border-bottom: 2.5px solid var(--nb-ink) !important;
  background-color: var(--nb-c2) !important;
  color: var(--nb-on-c2) !important;
  font-family: var(--font-condensed);
  font-size: 0.95rem;
  font-weight: 700;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div[class*="border-b"] {
  border-bottom: 2.5px solid var(--nb-ink) !important;
  border-right: 1.5px solid var(--nb-rule-soft);
  font-family: var(--font-heading);
  font-weight: 900;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div:is([class~="bg-foreground/[0.025]"], [class~="bg-primary/5"][class~="text-primary"]):not([data-schedule-section]) {
  background-color: var(--nb-c1) !important;
  color: var(--nb-on-c1) !important;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div:has(> span.bg-foreground) span.bg-foreground {
  background-color: #0a0a0a !important;
  color: #ffffff !important;
  font-family: var(--font-condensed);
  font-weight: 700;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div[style*="grid-column: 1;"] {
  border-right: 2.5px solid var(--nb-ink) !important;
  border-bottom: 1.5px solid var(--nb-rule-soft) !important;
  background-color: var(--secondary);
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div[style*="grid-column: 1;"] > span:first-child {
  font-family: var(--font-condensed);
  font-size: 0.95rem;
  font-weight: 700;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div:is([style*="grid-column: 1 / -1"], [style*="span 8"]) {
  border-top: 2px solid var(--nb-ink);
  border-bottom: 2px solid var(--nb-ink);
  background-color: #0a0a0a;
  color: #ffffff;
  font-family: var(--font-condensed);
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] [data-schedule-section] {
  border-bottom: 1px solid var(--nb-rule-soft) !important;
  border-right: 1px solid var(--nb-rule-soft) !important;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > [data-schedule-section]:is([class~="bg-foreground/[0.025]"], [class~="bg-primary/5"]) {
  background: var(--nb-accent-wash);
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button:is([class*="bg-schedule-"], [class~="bg-accent"], [data-schedule-entry], [class~="bg-amber-500/15"]) {
  border: 2.5px solid #0a0a0a !important;
  background-color: var(--nb-c3);
  color: var(--nb-on-c3);
  box-shadow: 3px 3px 0 0 var(--nb-shadow) !important;
}

html[data-orahako-shell="neobrutalism"].dark [data-schedule-grid] > button:is([class*="bg-schedule-"], [class~="bg-accent"], [data-schedule-entry], [class~="bg-amber-500/15"]) {
  border-color: var(--nb-ink) !important;
}

${scheduleButtonRules}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button:is([class*="bg-schedule-"], [class~="bg-accent"], [data-schedule-entry], [class~="bg-amber-500/15"]) :is(span, svg) {
  color: inherit !important;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button[class*="bg-schedule-"] > span:first-child {
  font-weight: 900;
}

/* Ongoing or Next Class gets heavy ink tape crown + deeper offset shadow */
html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button[data-nb-next-course],
html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button[class*="bg-schedule-"][class~="ring-primary"] {
  border-width: 3px !important;
  box-shadow: inset 0 6px 0 0 #0a0a0a, 5px 5px 0 0 var(--nb-shadow) !important;
  padding-top: 0.45rem !important;
  z-index: 4;
}

/* Exam Hazard Block -> Solid Red with Diagonal Screen-Print Stripes */
html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button[class~="bg-amber-500/15"] {
  background-color: var(--nb-alert) !important;
  color: var(--nb-on-alert) !important;
  background-image: repeating-linear-gradient(135deg, transparent 0 7px, rgba(255, 255, 255, 0.16) 7px 9px) !important;
}

/* ---- 5.3 Grades: Solid c1 Scoreboard + c2 Rank Stamp + Color-Capped Terms ---- */
html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-gpa-summary] {
  border: 4px solid var(--nb-ink);
  background-color: var(--nb-c1) !important;
  color: var(--nb-on-c1) !important;
  box-shadow: 8px 8px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-gpa-summary] :is(button, span, div, svg) {
  color: var(--nb-on-c1) !important;
}

html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-gpa-summary] span[class*="text-4xl"] {
  font-family: var(--font-condensed);
  font-size: 4rem;
  font-weight: 700;
  line-height: 0.92;
  letter-spacing: -0.02em;
}

html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-gpa-summary] [data-slot="badge"] {
  border: 2.5px solid #0a0a0a !important;
  background-color: var(--nb-c2) !important;
  color: var(--nb-on-c2) !important;
  font-size: 1rem;
  padding: 0.25rem 0.65rem;
  box-shadow: 3px 3px 0 0 #0a0a0a !important;
}

html[data-orahako-shell="neobrutalism"] [data-gpa-band-ruler] > div:first-child > div:first-child {
  height: 0.8rem;
  border: 2.5px solid #0a0a0a;
  background-color: #ffffff;
  gap: 2px;
}

html[data-orahako-shell="neobrutalism"] [data-gpa-band-ruler] > div:first-child > div:last-child {
  width: 0.85rem;
  height: 1.2rem;
  border: 2.5px solid #0a0a0a;
  background-color: var(--nb-c2);
}

html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-slot="card"]:not([data-gpa-summary]):nth-of-type(odd) {
  border-top: 7px solid var(--nb-c3);
}

html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-slot="card"]:not([data-gpa-summary]):nth-of-type(even) {
  border-top: 7px solid var(--nb-c4);
}

html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-grade-card] span[class*="text-lg"] {
  font-family: var(--font-condensed);
  font-size: 1.65rem;
  font-weight: 700;
}

html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-grade-card] span.text-destructive {
  color: var(--destructive) !important;
  text-decoration: underline;
  text-decoration-thickness: 3px;
}

/* ---- 5.4 Profile ("我的"), Exams, Training Plan, Free Rooms ---- */
html[data-orahako-shell="neobrutalism"] :is([data-page="me"] > a:first-child, [data-profile-header="authenticated"], [data-profile-header="guest"]) {
  border: 3.5px solid var(--nb-ink) !important;
  background-color: var(--nb-c1) !important;
  color: var(--nb-on-c1) !important;
  box-shadow: 7px 7px 0 0 var(--nb-shadow) !important;
}

html[data-orahako-shell="neobrutalism"] :is([data-page="me"] > a:first-child, [data-profile-header="authenticated"], [data-profile-header="guest"]) :is(span, div, p, svg) {
  color: var(--nb-on-c1) !important;
}

html[data-orahako-shell="neobrutalism"] :is([data-page="me"] > a:first-child, [data-profile-header="authenticated"], [data-profile-header="guest"]) [data-slot="avatar-fallback"] {
  background-color: #0a0a0a !important;
  color: #ffffff !important;
}

html[data-orahako-shell="neobrutalism"] :is([data-page="me"] > a:first-child, [data-profile-header="authenticated"]) [data-slot="badge"] {
  background-color: var(--nb-c3) !important;
  color: var(--nb-on-c3) !important;
  border-color: #0a0a0a !important;
  box-shadow: 2px 2px 0 0 #0a0a0a !important;
}

html[data-orahako-shell="neobrutalism"] [data-page="exams"] [data-exam-card="upcoming"]:nth-child(3n + 1) {
  border-left: 9px solid var(--nb-c2);
}

html[data-orahako-shell="neobrutalism"] [data-page="exams"] [data-exam-card="upcoming"]:nth-child(3n + 2) {
  border-left: 9px solid var(--nb-c3);
}

html[data-orahako-shell="neobrutalism"] [data-page="exams"] [data-exam-card="upcoming"]:nth-child(3n + 3) {
  border-left: 9px solid var(--nb-c4);
}

html[data-orahako-shell="neobrutalism"] [data-page="exams"] [data-exam-card="upcoming"]:nth-child(3n + 1) [data-exam-countdown] {
  background-color: var(--nb-c2) !important;
  color: var(--nb-on-c2) !important;
}

html[data-orahako-shell="neobrutalism"] [data-page="exams"] [data-exam-card="upcoming"]:nth-child(3n + 2) [data-exam-countdown] {
  background-color: var(--nb-c3) !important;
  color: var(--nb-on-c3) !important;
}

html[data-orahako-shell="neobrutalism"] [data-page="exams"] [data-exam-card="upcoming"]:nth-child(3n + 3) [data-exam-countdown] {
  background-color: var(--nb-c4) !important;
  color: var(--nb-on-c4) !important;
}

html[data-orahako-shell="neobrutalism"] :is([data-page="free-rooms"], [data-page="school-schedule"]) button[class*="rounded-full"],
html[data-orahako-shell="neobrutalism"] button[class*="rounded-full"][class*="border-border"],
html[data-orahako-shell="neobrutalism"] button[class*="rounded-full"][class*="border-primary"] {
  border: 2.5px solid var(--nb-ink) !important;
  box-shadow: 3px 3px 0 0 var(--nb-shadow) !important;
  font-weight: 900;
}

html[data-orahako-shell="neobrutalism"] button[class*="rounded-full"][class*="border-primary"] {
  background-color: var(--nb-c1) !important;
  color: var(--nb-on-c1) !important;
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

/* Pull-to-refresh indicator bubble: Neo-Brutalist badge + smooth circular spinner ring */
html[data-orahako-shell="neobrutalism"] [data-ptr-indicator] {
  z-index: 34 !important;
}

html[data-orahako-shell="neobrutalism"] [data-ptr-bubble] {
  border: 2.5px solid var(--nb-ink) !important;
  background-color: var(--nb-c1) !important;
  box-shadow: 4px 4px 0 0 var(--nb-shadow) !important;
}

html[data-orahako-shell="neobrutalism"] [data-ptr-bubble] > span {
  border-radius: 9999px !important;
  border-color: rgba(10, 10, 10, 0.24) !important;
  border-top-color: var(--nb-on-c1) !important;
}

/* Landscape camera-cutout safe-area support on mobile */
@media (max-width: 767px) {
  .nb-mobile-header,
  .nb-dock {
    padding-left: var(--safe-area-inset-left, env(safe-area-inset-left, 0px));
    padding-right: var(--safe-area-inset-right, env(safe-area-inset-right, 0px));
  }
}

/* Respect user reduced-motion accessibility preference */
@media (prefers-reduced-motion: reduce) {
  html[data-orahako-shell="neobrutalism"] *,
  html[data-orahako-shell="neobrutalism"] *::before,
  html[data-orahako-shell="neobrutalism"] *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}

/* ================================================================== *
 * 6. Spatial Shell Layout Modes (ribbon / deck)
 * ================================================================== */

/* L2: Top Editorial Ribbon (full-width workspace on desktop, top tabs on mobile) */
@media (min-width: 768px) {
  html[data-orahako-shell="neobrutalism"][data-nb-layout="ribbon"] .nb-sidebar {
    display: none !important;
  }

  html[data-orahako-shell="neobrutalism"][data-nb-layout="ribbon"] .nb-outlet,
  html[data-orahako-shell="neobrutalism"][data-nb-layout="ribbon"] .nb-banners {
    max-width: 1380px;
    width: 100%;
    margin-inline: auto;
  }
}

/* L3: Floating Arcade Deck (detached floating bars on mobile, right-hand rail on desktop) */
@media (max-width: 767px) {
  html[data-orahako-shell="neobrutalism"][data-nb-layout="deck"] .nb-header-host {
    padding: calc(0.45rem + var(--safe-area-inset-top, env(safe-area-inset-top, 0px))) 0.55rem 0.2rem;
  }

  html[data-orahako-shell="neobrutalism"][data-nb-layout="deck"] .nb-mobile-header {
    padding-top: 0;
    border: 3px solid var(--nb-ink);
    box-shadow: 5px 5px 0 0 var(--nb-shadow);
  }

  html[data-orahako-shell="neobrutalism"][data-nb-layout="deck"] .nb-dock {
    inset: auto 0.6rem calc(0.55rem + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px))) 0.6rem;
    border: 3.5px solid var(--nb-ink);
    padding-bottom: 0;
    box-shadow: 6px 6px 0 0 var(--nb-shadow);
  }

  html[data-orahako-shell="neobrutalism"][data-nb-layout="deck"] .nb-main:not([data-nb-dock-hidden="true"]) {
    padding-bottom: calc(var(--mobile-bottom-nav-height, 5rem) + 0.5rem);
  }
}

@media (min-width: 768px) {
  html[data-orahako-shell="neobrutalism"][data-nb-layout="deck"] .nb-shell-root {
    flex-direction: row-reverse;
  }

  html[data-orahako-shell="neobrutalism"][data-nb-layout="deck"] .nb-sidebar {
    border-right: 0;
    border-left: 4px solid var(--nb-ink);
  }

  html[data-orahako-shell="neobrutalism"][data-nb-layout="deck"] .nb-desktop-header {
    margin: 0.85rem 1.5rem 0;
    border: 3.5px solid var(--nb-ink);
    box-shadow: 6px 6px 0 0 var(--nb-shadow);
  }
}

/* ================================================================== *
 * 7. Brutalist Aesthetic Vibe Grammars (zine / pop / ledger)
 * ================================================================== */

/* V2: Street Zine Cutout — Halftone dot screen, tilted tape stamps, dashed ticket cuts */
html[data-orahako-shell="neobrutalism"][data-nb-vibe="zine"] body::before {
  background-image: radial-gradient(var(--nb-ink) 1.35px, transparent 1.35px);
  background-size: 16px 16px;
  opacity: 0.13;
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="zine"] [data-slot="card"] {
  border-width: 3.5px;
  box-shadow: 8px 8px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="zine"] :is(h2, h3)[class~="uppercase"][class~="text-muted-foreground"] {
  transform: rotate(-1.6deg);
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="zine"] section:nth-of-type(even) > :is(h2, h3)[class~="uppercase"][class~="text-muted-foreground"],
html[data-orahako-shell="neobrutalism"][data-nb-vibe="zine"] [data-overview-widget]:nth-child(even) :is(h2, h3)[class~="uppercase"][class~="text-muted-foreground"] {
  transform: rotate(1.5deg);
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="zine"] :is(.nb-stamp-box, .nb-desktop-route-tag) {
  transform: rotate(-2deg);
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="zine"] :is([data-gpa-summary] [data-slot="badge"], [data-exam-countdown], [data-overview-course-progress] [data-slot="badge"]) {
  transform: rotate(1.8deg);
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="zine"] [data-slot="card-content"] > *:not(:first-child)::before {
  background: repeating-linear-gradient(to right, var(--nb-ink) 0 7px, transparent 7px 12px) !important;
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="zine"] [data-slot="card"] div[class*="border-t"][class*="border-border"],
html[data-orahako-shell="neobrutalism"][data-nb-vibe="zine"] [data-slot="card"] [class*="divide-y"] > :not(:first-child) {
  border-top-style: dashed !important;
}

/* V3: Gumroad / Figma Neo-Pop — Rounded geometry, clean dotless stock, snappy 4px shadows */
html[data-orahako-shell="neobrutalism"][data-nb-vibe="pop"] {
  --radius: 0.85rem;
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="pop"] body::before {
  opacity: 0;
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="pop"] :is(
  [data-slot="card"],
  [data-overview-profile-card],
  [data-overview-course-progress],
  [data-gpa-summary],
  [data-profile-header="authenticated"],
  [data-profile-header="guest"],
  [data-page="me"] > a:first-child,
  [data-slot="dialog-content"],
  [data-slot="sheet-content"]
) {
  border-radius: 14px !important;
  border-width: 2.5px !important;
  box-shadow: 4px 4px 0 0 var(--nb-shadow) !important;
  overflow: hidden;
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="pop"][data-nb-layout="deck"] :is(.nb-mobile-header, .nb-desktop-header, .nb-dock) {
  border-radius: 14px !important;
  overflow: hidden;
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="pop"] [data-slot="drawer-content"] {
  border-radius: 18px 18px 0 0 !important;
  overflow: hidden;
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="pop"] :is(
  [data-slot="button"],
  .nb-nav-item,
  .nb-desktop-ribbon-item,
  .nb-ink-key,
  .nb-style-chip,
  .nb-studio-launch-btn,
  .nb-haptic-test-key,
  .nb-haptic-test-row,
  .nb-ctrl-btn,
  .nb-back-key,
  [data-slot="input"],
  [data-slot="textarea"],
  [data-slot="select-trigger"],
  [data-slot="input-group"],
  [data-slot="tabs-list"],
  [data-slot="toggle-group"],
  .nb-polarity-bar,
  [data-schedule-grid],
  [data-schedule-grid] > button
) {
  border-radius: 9px !important;
  overflow: hidden;
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="pop"] :is(
  [data-slot="badge"],
  :is(h2, h3)[class~="uppercase"][class~="text-muted-foreground"],
  .nb-stamp-box,
  .nb-desktop-route-tag,
  .nb-ribbon-brand-badge,
  .nb-nav-group-code,
  .nb-haptic-status,
  .nb-dock-key-index,
  .nb-chip-code,
  .nb-ink-swatch-bar,
  [data-slot="grouped-list-icon"],
  [data-overview-inline="pill"],
  [data-slot="avatar"],
  [data-slot="avatar-fallback"],
  [data-slot="tabs-trigger"],
  [data-slot="toggle-group-item"],
  [data-slot="switch"],
  [data-slot="switch-thumb"],
  [data-slot="progress"]
) {
  border-radius: 6px !important;
}

/* V4: Compact Architectural Ledger — Fine 20px blueprint grid, zero offset shadows, dense spacing */
html[data-orahako-shell="neobrutalism"][data-nb-vibe="ledger"] body::before {
  background-size: 20px 20px;
  opacity: 0.05;
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="ledger"] :is(
  [data-slot="card"],
  [data-slot="button"],
  [data-slot="badge"],
  [data-slot="input"],
  [data-slot="textarea"],
  [data-slot="select-trigger"],
  [data-slot="input-group"],
  [data-slot="tabs-list"],
  [data-slot="toggle-group"],
  [data-slot="switch"],
  [data-slot="progress"],
  :is(h2, h3)[class~="uppercase"][class~="text-muted-foreground"],
  .nb-nav-item,
  .nb-nav-group-code,
  .nb-desktop-ribbon-item,
  .nb-ink-key,
  .nb-style-chip,
  .nb-studio-launch-btn,
  .nb-haptic-test-key,
  .nb-haptic-test-row,
  .nb-ctrl-btn,
  .nb-stamp-box,
  .nb-back-key,
  .nb-desktop-route-tag,
  .nb-ribbon-brand-badge,
  .nb-polarity-bar,
  [data-slot="grouped-list-icon"],
  [data-overview-profile-card],
  [data-overview-inline="pill"],
  [data-overview-week-summary="card"],
  [data-overview-widget*="evaluation"] [data-slot="card"],
  [data-overview-course-progress],
  [data-gpa-summary],
  [data-page="me"] > a:first-child,
  [data-profile-header="authenticated"],
  [data-profile-header="guest"],
  [data-schedule-grid] > button:not([data-nb-next-course]):not([class~="ring-primary"])
) {
  box-shadow: none !important;
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="ledger"] :is(
  [data-overview-profile-card],
  [data-gpa-summary],
  [data-page="me"] > a:first-child,
  [data-profile-header="authenticated"]
) {
  outline: 2px solid #0a0a0a;
  outline-offset: -6px;
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="ledger"] .nb-outlet:not(:has([data-page="schedule"])) {
  padding: 0.65rem 0.75rem 1rem;
}

@media (min-width: 768px) {
  html[data-orahako-shell="neobrutalism"][data-nb-vibe="ledger"] .nb-outlet {
    padding: 1rem 1.25rem 1.5rem;
  }
}

html[data-orahako-shell="neobrutalism"][data-nb-vibe="ledger"] :is([data-overview-root], [data-page]) {
  gap: 0.65rem !important;
}
`
}
