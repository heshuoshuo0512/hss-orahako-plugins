/**
 * Raw Street-Poster Neo-Brutalist stylesheet for `hss.shell.neobrutalism`.
 *
 * Scoped to `html[data-orahako-shell="neobrutalism"]` so switching back to the
 * default shell restores host styles immediately with zero global residue.
 */
import { INK_EDITIONS } from "./store"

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

  const inkSelectors = INK_EDITIONS.map(({ id, ink, onInk }) => `
html[data-orahako-shell="neobrutalism"][data-nb-ink="${id}"] {
  --nb-accent: ${ink};
  --nb-on-accent: ${onInk};
}`).join("\n")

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

  --primary: var(--foreground);
  --primary-foreground: var(--card);
  --secondary: #dfdcd0;
  --secondary-foreground: var(--foreground);
  --muted: #e2dfd3;
  --muted-foreground: #33332e;
  --accent: var(--muted);
  --accent-foreground: var(--foreground);
  --destructive: #a5261e;
  --border: var(--nb-ink);
  --input: var(--nb-ink);
  --ring: var(--nb-ink);
  --radius: 0rem;

  --nb-ink: var(--foreground);
  --nb-paper: var(--background);
  --nb-slab: var(--card);
  --nb-accent: ${INK_EDITIONS[0].ink};
  --nb-on-accent: ${INK_EDITIONS[0].onInk};
  --nb-accent-wash: color-mix(in srgb, var(--nb-accent) 12%, var(--card));
  --nb-alert: #a5261e;
  --nb-on-alert: #ffffff;
  --nb-shadow: var(--nb-ink);
  --nb-rule-soft: color-mix(in srgb, var(--nb-ink) 28%, transparent);

  ${Array.from({ length: 8 }, (_, i) => `--schedule-${i + 1}: var(${i % 2 ? "--secondary" : "--card"});\n  --schedule-ink-${i + 1}: var(--foreground);`).join("\n  ")}

  --chart-1: var(--nb-accent);
  --chart-2: var(--nb-ink);
  --chart-3: color-mix(in srgb, var(--nb-ink) 60%, var(--card));
  --chart-4: color-mix(in srgb, var(--nb-ink) 40%, var(--card));
  --chart-5: color-mix(in srgb, var(--nb-ink) 25%, var(--card));
}

html[data-orahako-shell="neobrutalism"].dark {
  color-scheme: dark;

  --background: #0b0b0a;
  --foreground: #f5f3ea;
  --card: #151513;
  --card-foreground: #f5f3ea;
  --popover: #1a1a17;
  --popover-foreground: #f5f3ea;

  --secondary: #242420;
  --muted: #20201c;
  --muted-foreground: #bcb9ad;
  --destructive: #ff998e;
  --nb-shadow: color-mix(in srgb, var(--nb-ink) 36%, transparent);
}

${inkSelectors}

html[data-orahako-shell="neobrutalism"][data-nb-ink="swiss-vermilion"]:not(.dark) {
  --background: #efebe6;
}

html[data-orahako-shell="neobrutalism"][data-nb-ink="klein-cobalt"]:not(.dark) {
  --background: #eaedf2;
  --muted: #e0e4e9;
  --secondary: #dce1e8;
}

html[data-orahako-shell="neobrutalism"][data-nb-ink="raw-newsprint"] {
  --background: #ededed;
  --secondary: #e1e1e1;
  --muted: #e5e5e5;
  --muted-foreground: #333333;
  --destructive: var(--foreground);
  --nb-alert: var(--foreground);
  --nb-on-alert: var(--card);
}

html[data-orahako-shell="neobrutalism"][data-nb-ink="raw-newsprint"].dark {
  --background: #0b0b0b;
  --foreground: #f4f4f4;
  --card: #151515;
  --card-foreground: var(--foreground);
  --popover: #1a1a1a;
  --popover-foreground: var(--foreground);
  --secondary: #242424;
  --muted: #202020;
  --muted-foreground: #bcbcbc;
  --nb-accent: var(--foreground);
  --nb-on-accent: #0a0a0a;
}

html[data-orahako-shell="neobrutalism"][data-nb-ink="raw-newsprint"] :is(.nb-dock-key[aria-current="page"], .nb-nav-item[data-active="true"]) {
  background-image: repeating-linear-gradient(135deg, transparent 0 5px, color-mix(in srgb, var(--nb-on-accent) 22%, transparent) 5px 7px);
  background-size: 6px 100%;
  background-position: right;
  background-repeat: no-repeat;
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
  background-color: var(--nb-accent);
  color: var(--nb-on-accent);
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
  color: var(--nb-paper);
  padding: 0.2rem 0.55rem;
  font-family: var(--font-condensed);
  font-size: 0.82rem;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  box-shadow: 3px 3px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] :is(a, label).text-primary {
  font-weight: 800;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

html[data-orahako-shell="neobrutalism"] :where(a, button, [role="button"], [role="tab"], input, select, textarea):focus-visible {
  outline: 3px solid var(--nb-ink);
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
  background-color: #0a0a0a;
  color: #fff;
  padding: 1rem 1.1rem 0.9rem;
}

.nb-brand-kicker {
  display: inline-block;
  border: 1px solid currentColor;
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
  background-color: var(--nb-ink);
  color: var(--nb-paper);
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
  background-color: var(--nb-accent);
  color: var(--nb-on-accent);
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
  background-color: var(--nb-accent);
  color: var(--nb-on-accent);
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
  background-color: var(--nb-slab) !important;
  color: var(--foreground) !important;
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
  color: #fff;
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
  width: 8px;
  height: 8px;
  background-color: var(--nb-accent);
  border: 1.5px solid currentColor;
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
  background-color: var(--nb-ink);
  color: var(--nb-paper);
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
  background-color: var(--nb-slab);
  color: var(--foreground);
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
  background-color: var(--nb-accent);
  color: var(--nb-on-accent);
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

.nb-header-actions button[data-demo-indicator] svg {
  color: inherit;
}

.nb-header-actions button:hover,
.nb-header-actions button:active {
  background-color: var(--nb-accent) !important;
  color: var(--nb-on-accent) !important;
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
  background-color: var(--nb-ink);
  color: var(--nb-paper);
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
  background-color: var(--nb-accent);
  color: var(--nb-on-accent);
  transform: translateY(-5px);
  border-top: 3.5px solid var(--nb-ink);
  box-shadow: 0 5px 0 0 var(--nb-ink);
  z-index: 2;
}

.nb-dock-key[aria-current="page"] .nb-dock-key-index {
  opacity: 1;
  border: 1px solid currentColor;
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
  background-color: var(--nb-accent);
  color: var(--nb-on-accent);
}

.nb-matrix-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.85rem;
  height: 1.85rem;
  border: 2px solid currentColor;
  font-family: var(--font-condensed);
  font-size: 0.82rem;
  font-weight: 700;
  flex-shrink: 0;
}

.nb-ink-picker {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.nb-ink-picker legend {
  margin-bottom: 0.35rem;
  font-family: var(--font-condensed);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--muted-foreground);
}

.nb-ink-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.35rem;
}

.nb-ink-key {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0.3rem 0.4rem;
  border: 2px solid var(--nb-ink);
  background: var(--nb-slab);
  color: var(--foreground);
  font-family: var(--font-condensed);
  font-size: 0.82rem;
  font-weight: 700;
  text-align: left;
  line-height: 1.15;
  cursor: pointer;
}

.nb-ink-key[aria-pressed="true"] {
  background: var(--nb-ink);
  color: var(--nb-paper);
  box-shadow: inset 0 -3px 0 var(--nb-accent);
}

.nb-ink-swatch {
  flex: 0 0 0.85rem;
  height: 0.85rem;
  border: 1px solid currentColor;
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
  background-color: var(--nb-accent);
  color: var(--nb-on-accent);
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

/* A repeating ink stamp, not a different ink per row. */
html[data-orahako-shell="neobrutalism"] [data-slot="grouped-list-icon"] {
  width: 2rem;
  height: 2rem;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--nb-slab);
  color: var(--foreground);
  box-shadow: 2px 2px 0 0 var(--nb-shadow);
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
  background-color: var(--nb-accent);
  color: var(--nb-on-accent);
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
  background-color: var(--nb-alert);
  color: var(--nb-on-alert);
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"]:is([data-variant="ghost"], [data-variant="link"]) {
  border-color: transparent;
  box-shadow: none;
}

html[data-orahako-shell="neobrutalism"] [data-slot="button"][data-variant="ghost"]:hover {
  border-color: var(--nb-ink);
  background-color: var(--nb-accent);
  color: var(--nb-on-accent);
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
  background-color: var(--nb-slab);
  color: var(--foreground);
}

html[data-orahako-shell="neobrutalism"] [data-slot="badge"][data-variant="secondary"] {
  background-color: var(--nb-ink);
  color: var(--nb-paper);
}

html[data-orahako-shell="neobrutalism"] [data-slot="badge"][data-variant="outline"] {
  background-color: var(--card);
  color: var(--foreground);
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
  background-color: var(--nb-accent) !important;
  color: var(--nb-on-accent) !important;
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
  background-color: var(--nb-accent) !important;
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
  border-color: var(--nb-on-accent) !important;
  background-color: var(--nb-on-accent) !important;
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
  background-color: var(--nb-accent) !important;
  color: var(--nb-on-accent) !important;
  font-weight: 900;
}

html[data-orahako-shell="neobrutalism"] [data-slot="avatar"] {
  border: 2.5px solid #0a0a0a;
  background-color: #ffffff;
  --tw-ring-shadow: 0 0 #0000 !important;
}

html[data-orahako-shell="neobrutalism"] [data-slot="avatar-fallback"] {
  background-color: var(--nb-ink);
  color: var(--nb-paper);
  font-family: var(--font-condensed);
  font-weight: 900;
}

html[data-orahako-shell="neobrutalism"] [data-slot="progress"] {
  height: 0.9rem;
  border: 2.5px solid var(--nb-ink);
  background-color: var(--card);
}

html[data-orahako-shell="neobrutalism"] [data-slot="progress-indicator"] {
  background-color: var(--nb-accent);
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
  background-color: var(--popover) !important;
  color: var(--popover-foreground) !important;
  font-weight: 900 !important;
  box-shadow: 5px 5px 0 0 var(--nb-shadow) !important;
}

/* ================================================================== *
 * 5. Bold Per-Page Color-Blocked Brutalist Compositions
 * ================================================================== */

/* ---- 5.1 Overview: paper ID plate + a single inverted course hero ---- */
html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-profile-card] {
  border: 3.5px solid var(--nb-ink);
  border-left: 7px solid var(--nb-accent);
  background-color: var(--card) !important;
  color: var(--card-foreground) !important;
  padding: 0.9rem 1rem;
  box-shadow: 7px 7px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-profile-card] .font-semibold,
html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-profile-card] [data-slot="card-title"] {
  font-family: var(--font-heading);
  font-size: 1.35rem;
  font-weight: 900;
  letter-spacing: -0.03em;
}

html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-inline="pill"] {
  border: 2.5px solid var(--nb-ink);
  background-color: var(--nb-slab) !important;
  padding: 0.3rem 0.65rem;
  box-shadow: 3px 3px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-overview-root] [data-overview-profile-card] [data-overview-inline="pill"] :is(div, span, p) {
  color: var(--foreground) !important;
  font-family: var(--font-condensed);
  font-weight: 700 !important;
  letter-spacing: 0.04em;
}

/* Inverted Next-Lesson hero, with color reserved for the countdown stamp. */
html[data-orahako-shell="neobrutalism"] [data-overview-course-progress] {
  border: 3.5px solid var(--nb-ink) !important;
  background-color: #0a0a0a !important;
  color: #f6f5ee !important;
  box-shadow: 7px 7px 0 0 var(--nb-shadow) !important;
}

html[data-orahako-shell="neobrutalism"] [data-overview-course-progress] :is(div, span, p, svg) {
  color: #f6f5ee !important;
}

html[data-orahako-shell="neobrutalism"] [data-overview-course-progress] [data-slot="badge"] {
  border-color: #f6f5ee !important;
  background-color: var(--nb-accent) !important;
  color: var(--nb-on-accent) !important;
}

/* ---- 5.2 Timetable: neutral course stock, current-day ink, labeled hazards ---- */
html[data-orahako-shell="neobrutalism"] [data-schedule-grid] {
  border: 3px solid var(--nb-ink);
  background-color: var(--card);
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button:first-child {
  border-right: 2.5px solid var(--nb-ink) !important;
  border-bottom: 2.5px solid var(--nb-ink) !important;
  background-color: var(--nb-ink) !important;
  color: var(--nb-paper) !important;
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
  background-color: var(--nb-accent) !important;
  color: var(--nb-on-accent) !important;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div:has(> span.bg-foreground) span.bg-foreground {
  background-color: transparent !important;
  border: 1px solid currentColor;
  color: inherit !important;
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

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > div[style*="grid-column: 1 / -1"] {
  border-top: 2px solid var(--nb-ink);
  border-bottom: 2px solid var(--nb-ink);
  background-color: var(--nb-ink);
  color: var(--nb-paper);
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
  --tile-bg: var(--card);
  --tile-fg: var(--card-foreground);
  --tile-edge: var(--nb-rule-soft);
  border: 2px solid var(--nb-ink);
  border-inline-start: 3px solid var(--tile-edge);
  background: var(--tile-bg);
  color: var(--tile-fg);
  box-shadow: 2px 2px 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button:is(.bg-schedule-2, .bg-schedule-4, .bg-schedule-6, .bg-schedule-8, [class~="bg-accent"], [data-schedule-entry]) {
  --tile-bg: var(--secondary);
  --tile-edge: var(--nb-ink);
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button:is([class*="bg-schedule-"], [class~="bg-accent"], [data-schedule-entry], [class~="bg-amber-500/15"]) :is(span, svg) {
  color: inherit;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button[class*="bg-schedule-"] > span:first-child {
  font-weight: 900;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button[data-nb-next-course],
html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button[class*="bg-schedule-"][class~="ring-primary"] {
  --tile-bg: var(--nb-accent);
  --tile-fg: var(--nb-on-accent);
  --tile-edge: var(--tile-fg);
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid]:has(> button[class*="bg-schedule-"][class~="ring-primary"]) > button[data-nb-next-course] {
  --tile-bg: var(--nb-accent-wash);
  --tile-fg: var(--foreground);
  --tile-edge: var(--nb-accent);
  border-inline-start-style: double;
  border-inline-start-width: 5px;
}

html[data-orahako-shell="neobrutalism"] [data-schedule-grid] > button[class~="bg-amber-500/15"] {
  --tile-bg: var(--nb-alert);
  --tile-fg: var(--nb-on-alert);
  --tile-edge: var(--nb-on-alert);
  background-image: repeating-linear-gradient(135deg, transparent 0 7px, color-mix(in srgb, var(--tile-fg) 12%, transparent) 7px 9px);
}

/* ---- 5.3 Grades: paper scoreboard with giant ink numerals ---- */
html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-gpa-summary] {
  border: 4px solid var(--nb-ink);
  border-top: 7px solid var(--nb-accent);
  background-color: var(--card) !important;
  color: var(--card-foreground) !important;
  box-shadow: 8px 8px 0 0 var(--nb-shadow);
}

html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-gpa-summary] span[class*="text-4xl"] {
  font-family: var(--font-condensed);
  font-size: 4rem;
  font-weight: 700;
  line-height: 0.92;
  letter-spacing: -0.02em;
  color: var(--foreground) !important;
}

html[data-orahako-shell="neobrutalism"] [data-page="grades"] [data-gpa-summary] [data-slot="badge"] {
  border: 2.5px solid var(--nb-ink);
  background-color: var(--nb-accent) !important;
  color: var(--nb-on-accent) !important;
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
  background-color: var(--nb-ink);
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
  border-left-width: 7px !important;
  border-left-color: var(--nb-accent) !important;
  background-color: var(--card) !important;
  color: var(--card-foreground) !important;
  box-shadow: 7px 7px 0 0 var(--nb-shadow) !important;
}

html[data-orahako-shell="neobrutalism"] [data-page="exams"] [data-exam-card="upcoming"] {
  border-left: 8px solid var(--nb-accent);
}

html[data-orahako-shell="neobrutalism"] [data-page="exams"] [data-exam-card="upcoming"] [data-exam-countdown] {
  background-color: var(--nb-alert) !important;
  color: var(--nb-on-alert) !important;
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
  background-color: var(--nb-accent) !important;
  color: var(--nb-on-accent) !important;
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
