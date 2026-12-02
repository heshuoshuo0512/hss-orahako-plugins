/**
 * Global Shell and @orahako/ui-primitives Neo-Brutalist component overrides.
 * Targets semantic data-slot and shell attributes only; never mutates host DOM structure.
 */
export const componentsCss = `
/* ------------------------------------------------------------------ *
 * Shell: Header, Mobile Bottom Nav, Desktop Sidebar, Banners
 * ------------------------------------------------------------------ */

header[data-shell-header] {
  border-bottom: 3px solid var(--edge);
}

/* Replace soft iOS progressive blur scrims with solid architectural bars
   whenever no custom wallpaper image is active. */
html:not(:has([data-shell-background])) header[data-shell-header] {
  background-color: var(--background);
}

@media (min-width: 768px) {
  html:not(:has([data-shell-background])) header[data-shell-header] {
    background-color: var(--card);
  }
}

html:not(:has([data-shell-background])) [data-shell-header-scrim],
html:not(:has([data-shell-background])) [data-shell-bottom-scrim] {
  opacity: 0 !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}

header[data-shell-header] h1 {
  font-family: var(--font-heading);
  font-weight: 900;
  letter-spacing: -0.03em;
}

header[data-shell-header] button[data-shell-back] {
  border: 2px solid var(--edge);
  background-color: var(--card);
  color: var(--foreground);
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

header[data-shell-header] button[data-shell-back]:active {
  background-color: var(--brand);
  color: var(--brand-foreground);
}

header[data-shell-header] [data-slot="button"][data-variant="ghost"] {
  border: 2px solid transparent;
  font-weight: 800;
}

header[data-shell-header] [data-slot="button"][data-variant="ghost"]:hover,
header[data-shell-header] [data-slot="button"][data-variant="ghost"]:active,
header[data-shell-header] [data-slot="button"][data-variant="ghost"][aria-expanded="true"] {
  border-color: var(--edge);
  background-color: var(--brand);
  color: var(--brand-foreground);
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

/* Header status pills (such as DemoModeBanner) that do not use data-slot="button". */
header[data-shell-header] button:not([data-slot="button"]):not([data-shell-back]) {
  border: 2px solid var(--edge) !important;
  background-color: var(--brand-soft) !important;
  color: var(--foreground) !important;
  font-weight: 800;
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

nav[data-shell-bottom-nav] {
  border-top: 3px solid var(--edge);
}

html:not(:has([data-shell-background])) nav[data-shell-bottom-nav] {
  background-color: var(--card);
}

nav[data-shell-bottom-nav] a {
  font-family: var(--font-sans);
  font-size: 0.6875rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  color: var(--muted-foreground);
}

nav[data-shell-bottom-nav] a > span:first-child {
  border: 2px solid transparent;
  transition:
    transform 0.12s ease,
    background-color 0.12s ease,
    box-shadow 0.12s ease;
}

nav[data-shell-bottom-nav] a[aria-current="page"] {
  color: var(--foreground);
  font-weight: 900;
}

nav[data-shell-bottom-nav] a[aria-current="page"] > span:first-child {
  border-color: var(--edge);
  background-color: var(--brand) !important;
  color: var(--brand-foreground) !important;
  box-shadow: 2px 2px 0 0 var(--shadow-color);
  transform: translate(-1px, -1px);
}

[data-shell-banners] > * {
  border: 2.5px solid var(--edge);
  box-shadow: 3px 3px 0 0 var(--shadow-color);
}

/* Desktop Sidebar */
[data-slot="sidebar-container"][data-side="left"] {
  border-right: 3px solid var(--edge);
}

[data-slot="sidebar-container"][data-side="right"] {
  border-left: 3px solid var(--edge);
}

[data-slot="sidebar-inner"] {
  background-color: var(--sidebar);
}

[data-slot="sidebar-header"] {
  border-bottom: 2.5px solid var(--edge);
}

[data-slot="sidebar-group-label"] {
  border-left: 5px solid var(--brand);
  padding-left: 0.45rem;
  font-family: var(--font-heading);
  font-size: 0.6875rem;
  font-weight: 900;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--foreground);
}

[data-slot="sidebar-menu-button"] {
  border: 2px solid transparent;
  font-weight: 700;
}

[data-slot="sidebar-menu-button"]:hover {
  border-color: var(--edge);
  background-color: var(--card);
}

[data-slot="sidebar-menu-button"][data-active="true"] {
  border-color: var(--edge);
  background-color: var(--brand);
  color: var(--brand-foreground);
  font-weight: 900;
  box-shadow: 3px 3px 0 0 var(--shadow-color);
}

[data-slot="sidebar-menu-button"][data-active="true"] svg {
  color: var(--brand-foreground);
  stroke-width: 2.4;
}

[data-slot="sidebar-separator"] {
  height: 2px;
  background-color: var(--edge);
}

/* ------------------------------------------------------------------ *
 * Cards, GroupedList, SectionCard
 * ------------------------------------------------------------------ */

[data-slot="card"] {
  position: relative;
  border: 2.5px solid var(--edge);
  background-color: var(--card);
  color: var(--card-foreground);
  box-shadow: 4px 4px 0 0 var(--shadow-color);
}

/* Respect UI_GUIDELINES §1: eliminate heavy stacked shadows on nested cards. */
[data-slot="card"] [data-slot="card"],
[data-slot="dialog-content"] [data-slot="card"],
[data-slot="drawer-content"] [data-slot="card"],
[data-slot="sheet-content"] [data-slot="card"] {
  border-width: 2px;
  box-shadow: none;
}

[data-slot="card-header"][class~="border-b"] {
  border-bottom: 2px solid var(--edge);
}

[data-slot="card-title"] {
  font-weight: 900;
  letter-spacing: -0.02em;
}

[data-slot="card-description"] {
  font-weight: 600;
  color: var(--muted-foreground);
}

[data-slot="card-footer"] {
  border-top: 2px solid var(--edge);
  background-color: var(--muted);
}

/* GroupedList dividers & icon stamps */
[data-slot="card-content"] > *:not(:first-child)::before {
  height: 1.5px !important;
  background-color: var(--rule) !important;
}

[data-slot="grouped-list-icon"] {
  border: 2px solid var(--edge);
  background-color: var(--brand);
  color: var(--brand-foreground);
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

[data-slot="grouped-list-icon"] svg {
  stroke-width: 2.25;
}

/* Interactive list rows get a crisp yellow flash on press/hover. */
[data-slot="card-content"] > button[type="button"]:hover,
[data-slot="card-content"] > a:hover {
  background-color: color-mix(in oklab, var(--brand) 18%, var(--card));
}

[data-slot="card-content"] > button[type="button"]:active,
[data-slot="card-content"] > a:active {
  background-color: var(--brand);
  color: var(--brand-foreground);
}

/* ------------------------------------------------------------------ *
 * Buttons & Filter Chips
 * ------------------------------------------------------------------ */

[data-slot="button"] {
  border-width: 2px;
  border-style: solid;
  border-color: var(--edge);
  font-weight: 800;
  letter-spacing: 0.01em;
  box-shadow: 3px 3px 0 0 var(--shadow-color);
  transition:
    transform 0.1s ease,
    box-shadow 0.1s ease,
    background-color 0.1s ease,
    color 0.1s ease;
}

[data-slot="button"]:not([data-variant]),
[data-slot="button"][data-variant="default"] {
  border-width: 2.5px;
  background-color: var(--brand);
  color: var(--brand-foreground);
}

[data-slot="button"]:not([data-variant]):hover,
[data-slot="button"][data-variant="default"]:hover {
  background-color: color-mix(in oklab, var(--brand) 88%, #ffffff);
  box-shadow: 4px 4px 0 0 var(--shadow-color);
}

[data-slot="button"][data-variant="outline"] {
  background-color: var(--card);
  color: var(--foreground);
}

[data-slot="button"][data-variant="outline"]:hover {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

[data-slot="button"][data-variant="secondary"] {
  background-color: var(--secondary);
  color: var(--secondary-foreground);
}

[data-slot="button"][data-variant="secondary"]:hover {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

[data-slot="button"][data-variant="destructive"] {
  border-width: 2.5px;
  background-color: var(--destructive);
  color: #ffffff;
}

[data-slot="button"][data-variant="ghost"],
[data-slot="button"][data-variant="link"] {
  border-color: transparent;
  box-shadow: none;
}

[data-slot="button"][data-variant="ghost"]:hover {
  border-color: var(--edge);
  background-color: var(--accent);
  color: var(--accent-foreground);
}

[data-slot="button"][data-variant="link"] {
  color: var(--foreground);
  text-decoration: underline;
  text-decoration-color: var(--brand);
  text-decoration-thickness: 3px;
  text-underline-offset: 4px;
}

html.dark [data-slot="button"][data-variant="link"] {
  color: var(--brand);
}

[data-slot="button"]:disabled,
[data-slot="button"][data-disabled] {
  opacity: 1 !important;
  border-color: var(--edge);
  background-color: var(--muted) !important;
  color: var(--muted-foreground) !important;
  box-shadow: none !important;
}

[data-slot="button"]:not([data-variant="ghost"]):not([data-variant="link"]):not([aria-haspopup]):active:not(:disabled) {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 0 var(--shadow-color);
}

/* FilterChips (batch selectors, category pills) */
button[class*="rounded-full"][class*="border-primary"] {
  border: 2px solid var(--edge) !important;
  background-color: var(--brand) !important;
  color: var(--brand-foreground) !important;
  font-weight: 800;
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

button[class*="rounded-full"][class*="border-border"] {
  border: 2px solid var(--edge) !important;
  background-color: var(--card) !important;
  color: var(--foreground) !important;
  font-weight: 700;
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

/* FilterOptionList inside mobile FilterDrawer */
[data-slot="drawer-content"] div[class*="divide-y"][class*="max-h-[50vh]"] {
  border: 2.5px solid var(--edge);
  box-shadow: 3px 3px 0 0 var(--shadow-color);
}

[data-slot="drawer-content"] div[class*="divide-y"][class*="max-h-[50vh]"] > button[class*="font-semibold"] {
  border-left: 6px solid var(--brand);
  background-color: color-mix(in oklab, var(--brand) 22%, var(--card));
  font-weight: 900;
}

/* ------------------------------------------------------------------ *
 * Inputs, Selects, Fields
 * ------------------------------------------------------------------ */

[data-slot="input"],
[data-slot="textarea"],
[data-slot="select-trigger"] {
  border: 2px solid var(--edge);
  background-color: var(--card);
  color: var(--foreground);
  font-weight: 600;
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

[data-slot="input-group"] {
  border: 2px solid var(--edge);
  background-color: var(--card);
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

/* Prevent double border when Input sits inside InputGroup. */
[data-slot="input-group"] [data-slot="input"] {
  border: 0 !important;
  box-shadow: none !important;
  background-color: transparent;
}

[data-slot="input"]:focus-visible,
[data-slot="textarea"]:focus-visible,
[data-slot="select-trigger"]:focus-visible,
[data-slot="input-group"]:focus-within {
  border-color: var(--edge);
  box-shadow: 3px 3px 0 0 var(--brand);
  outline: 2px solid var(--edge);
  outline-offset: 0;
}

[data-slot="input"]::placeholder,
[data-slot="textarea"]::placeholder {
  color: var(--muted-foreground);
  font-weight: 500;
}

[data-slot="input"][aria-invalid="true"],
[data-slot="textarea"][aria-invalid="true"],
[data-slot="select-trigger"][aria-invalid="true"],
[data-slot="input-group"]:has([aria-invalid="true"]) {
  border-color: var(--destructive);
  box-shadow: 3px 3px 0 0 var(--destructive);
}

[data-slot="field-legend"] {
  font-family: var(--font-heading);
  font-size: 0.75rem;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* ------------------------------------------------------------------ *
 * Dialogs, Drawers (Mobile Bottom Sheets), Menus, Popovers
 * ------------------------------------------------------------------ */

[data-slot="dialog-overlay"],
[data-slot="drawer-overlay"],
[data-slot="sheet-overlay"] {
  background-color: rgba(10, 10, 10, 0.62);
  backdrop-filter: none;
}

[data-slot="dialog-content"],
[data-slot="dropdown-menu-content"],
[data-slot="dropdown-menu-sub-content"],
[data-slot="select-content"],
[data-slot="popover-content"] {
  border: 3px solid var(--edge);
  background-color: var(--popover);
  color: var(--popover-foreground);
  box-shadow: 6px 6px 0 0 var(--shadow-color);
}

[data-slot="drawer-content"],
[data-slot="sheet-content"] {
  border: 3px solid var(--edge);
  background-color: var(--popover);
  color: var(--popover-foreground);
  box-shadow: 0 -4px 0 0 var(--edge);
}

/* Grabber bar at the top of Vaul mobile drawers */
[data-slot="drawer-content"] > div[class~="mx-auto"] {
  height: 5px;
  width: 3rem;
  background-color: var(--edge);
}

[data-slot="dialog-footer"],
[data-slot="drawer-footer"] {
  border-top: 2px solid var(--edge);
  background-color: var(--muted);
}

[data-slot="dropdown-menu-item"],
[data-slot="select-item"] {
  font-weight: 700;
}

[data-slot="dropdown-menu-item"]:focus,
[data-slot="select-item"]:focus,
[data-slot="select-item"][data-state="checked"] {
  background-color: var(--brand);
  color: var(--brand-foreground);
}

[data-slot="dropdown-menu-separator"],
[data-slot="select-separator"] {
  height: 2px;
  background-color: var(--edge);
}

[data-slot="tooltip-content"] {
  border: 2px solid var(--edge);
  background-color: var(--brand);
  color: var(--brand-foreground);
  font-weight: 800;
  box-shadow: 3px 3px 0 0 var(--shadow-color);
}

/* ------------------------------------------------------------------ *
 * Badges, Avatars, Alerts, Empty States, Skeletons, Tables
 * ------------------------------------------------------------------ */

[data-slot="badge"] {
  border: 2px solid var(--edge);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 800;
  letter-spacing: 0.03em;
}

[data-slot="badge"]:not([data-variant]),
[data-slot="badge"][data-variant="default"] {
  background-color: var(--brand);
  color: var(--brand-foreground);
}

[data-slot="badge"][data-variant="secondary"] {
  background-color: var(--secondary);
  color: var(--secondary-foreground);
}

[data-slot="badge"][data-variant="outline"] {
  background-color: var(--card);
  color: var(--foreground);
}

[data-slot="badge"][data-variant="destructive"] {
  border-color: var(--edge);
  background-color: var(--destructive);
  color: #ffffff;
}

[data-slot="badge"][data-variant="ghost"],
[data-slot="badge"][data-variant="link"] {
  border-color: transparent;
}

[data-slot="avatar"] {
  border: 2.5px solid var(--edge);
  background-color: var(--brand);
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

[data-slot="avatar"]::after {
  border: 0;
}

[data-slot="avatar-fallback"] {
  background-color: var(--brand);
  color: var(--brand-foreground);
  font-family: var(--font-heading);
  font-weight: 900;
}

[data-slot="alert"] {
  border: 2.5px solid var(--edge) !important;
  background-color: var(--card);
  box-shadow: 3px 3px 0 0 var(--shadow-color);
}

[data-slot="alert"][class*="text-destructive"],
[data-slot="alert"][data-variant="destructive"] {
  border-color: var(--edge) !important;
  border-left: 8px solid var(--destructive) !important;
  background-color: color-mix(in oklab, var(--destructive) 12%, var(--card));
}

[data-slot="empty"] {
  border: 2.5px dashed var(--edge);
  background-color: var(--card);
  box-shadow: 4px 4px 0 0 var(--shadow-color);
}

[data-slot="empty-title"] {
  font-weight: 900;
}

[data-slot="empty-icon"],
[data-slot="empty-media"][data-variant="icon"] {
  border: 2px solid var(--edge);
  background-color: var(--brand);
  color: var(--brand-foreground);
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

[data-slot="skeleton"] {
  border: 2px solid var(--edge);
  background-color: var(--muted);
  background-image: repeating-linear-gradient(
    -45deg,
    transparent 0 8px,
    color-mix(in oklab, var(--edge) 10%, transparent) 8px 16px
  );
}

[data-slot="separator"] {
  height: 2px;
  background-color: var(--edge);
}

/* Tables */
[data-slot="table-container"] {
  border: 2.5px solid var(--edge);
  background-color: var(--card);
  box-shadow: 3px 3px 0 0 var(--shadow-color);
}

[data-slot="table-header"] {
  border-bottom: 2.5px solid var(--edge);
  background-color: var(--brand);
}

[data-slot="table-head"] {
  font-family: var(--font-heading);
  font-size: 0.72rem;
  font-weight: 900;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--brand-foreground);
}

[data-slot="table-cell"] {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}

[data-slot="table-row"] {
  border-bottom: 1.5px solid var(--rule);
}

[data-slot="table-row"]:hover {
  background-color: color-mix(in oklab, var(--brand) 18%, var(--card));
}

/* ------------------------------------------------------------------ *
 * Tabs & Segmented Controls
 * ------------------------------------------------------------------ */

[data-slot="tabs-list"] {
  border: 2.5px solid var(--edge);
  background-color: var(--card);
  padding: 3px;
  gap: 3px;
  box-shadow: 3px 3px 0 0 var(--shadow-color);
}

[data-slot="tabs-list"][data-variant="line"] {
  border: 0;
  border-bottom: 3px solid var(--edge);
  background-color: transparent;
  padding: 0;
  box-shadow: none;
}

[data-slot="tabs-trigger"] {
  border: 2px solid transparent;
  font-family: var(--font-heading);
  font-size: 0.78rem;
  font-weight: 900;
  letter-spacing: 0.03em;
  color: var(--muted-foreground);
}

[data-slot="tabs-trigger"][data-state="active"],
[data-slot="tabs-trigger"][data-active="true"] {
  border-color: var(--edge);
  background-color: var(--brand) !important;
  color: var(--brand-foreground) !important;
  box-shadow: none !important;
}

[data-slot="tabs-list"][data-variant="line"] [data-slot="tabs-trigger"][data-state="active"],
[data-slot="tabs-list"][data-variant="line"] [data-slot="tabs-trigger"][data-active="true"] {
  border-width: 2px 2px 0 2px;
  background-color: var(--brand) !important;
  color: var(--brand-foreground) !important;
}

/* ------------------------------------------------------------------ *
 * Switches, Checkboxes, Radios, Toggles, Progress, Sliders
 * ------------------------------------------------------------------ */

[data-slot="switch"] {
  box-sizing: border-box;
  padding: 2px;
  border: 2px solid var(--edge) !important;
  background-color: var(--secondary) !important;
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

[data-slot="switch"]:is([data-state="checked"], [data-checked], [aria-checked="true"]) {
  background-color: var(--brand) !important;
}

[data-slot="switch"]:is(:disabled, [data-disabled]) {
  opacity: 0.65 !important;
  box-shadow: none !important;
}

[data-slot="switch"] [data-slot="switch-thumb"] {
  box-sizing: border-box;
  width: 16px !important;
  height: 16px !important;
  border: 2px solid var(--edge) !important;
  background-color: var(--card) !important;
  box-shadow: none !important;
}

[data-slot="switch"][data-size="sm"] [data-slot="switch-thumb"] {
  width: 12px !important;
  height: 12px !important;
}

[data-slot="switch"]:is([data-state="checked"], [data-checked], [aria-checked="true"]) [data-slot="switch-thumb"] {
  border-color: #0a0a0a !important;
  background-color: #0a0a0a !important;
}

[data-slot="checkbox"],
[data-slot="radio-group-item"] {
  border: 2px solid var(--edge);
  background-color: var(--card);
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

[data-slot="checkbox"][data-state="checked"],
[data-slot="radio-group-item"][data-state="checked"] {
  border-color: var(--edge);
  background-color: var(--brand);
  color: var(--brand-foreground);
}

[data-slot="toggle-group"] {
  border: 2px solid var(--edge);
  background-color: var(--card);
  padding: 2px;
  gap: 2px;
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

[data-slot="toggle"],
[data-slot="toggle-group-item"] {
  border: 2px solid transparent !important;
  background-color: transparent;
  font-weight: 800;
  box-shadow: none !important;
}

[data-slot="toggle"][data-state="on"],
[data-slot="toggle"][aria-pressed="true"],
[data-slot="toggle-group-item"][data-state="on"],
[data-slot="toggle-group-item"][aria-checked="true"] {
  border-color: var(--edge) !important;
  background-color: var(--brand) !important;
  color: var(--brand-foreground) !important;
  font-weight: 900;
}

[data-slot="progress"] {
  height: 0.625rem;
  border: 2px solid var(--edge);
  background-color: var(--card);
}

[data-slot="progress-indicator"] {
  background-color: var(--brand);
  border-right: 2px solid var(--edge);
}

[data-slot="slider-track"] {
  height: 0.5rem;
  border: 2px solid var(--edge);
  background-color: var(--card);
}

[data-slot="slider-range"] {
  background-color: var(--brand);
}

[data-slot="slider-thumb"] {
  border: 2.5px solid var(--edge);
  background-color: var(--brand);
  box-shadow: 2px 2px 0 0 var(--shadow-color);
}

/* ------------------------------------------------------------------ *
 * Sonner Toasts
 * ------------------------------------------------------------------ */

[data-sonner-toaster] {
  --border-radius: 0px !important;
  --normal-border: var(--edge) !important;
}

[data-sonner-toast] {
  border: 2.5px solid var(--edge) !important;
  border-radius: 0 !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  background-color: var(--popover) !important;
  color: var(--popover-foreground) !important;
  box-shadow: 4px 4px 0 0 var(--shadow-color) !important;
  font-weight: 800;
}

[data-sonner-toaster] [data-icon] {
  color: var(--foreground);
}

[data-sonner-toaster] [data-type="error"] {
  border-left: 8px solid var(--destructive) !important;
}

[data-sonner-toaster] [data-type="success"] {
  border-left: 8px solid var(--brand) !important;
}

/* ------------------------------------------------------------------ *
 * Theme Picker srcDoc Preview (ui-shell ThemePreview iframe)
 * ------------------------------------------------------------------ */

.preview-app {
  background-color: var(--background) !important;
  color: var(--foreground) !important;
  font-family: var(--font-sans) !important;
}

.preview-header strong,
.preview-card strong {
  font-family: var(--font-heading) !important;
  font-weight: 900 !important;
}
`
