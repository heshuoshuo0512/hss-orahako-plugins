/**
 * Bold Neo-Brutalist (豪放粗犷新粗野主义) design tokens for Orahako.
 *
 * Palette direction:
 * - Light: Warm uncoated poster stock (#F3F2EC) + pure white slabs (#FFFFFF) +
 *   100% printing-ink black (#0A0A0A) + electric street-poster yellow (#FFDE00).
 * - Dark: Asphalt obsidian (#0C0C0C) + heavy charcoal slabs (#161616) +
 *   solid chalk-white ink borders (#ECECE4) + electric poster yellow (#FFDE00).
 *
 * Every token stays plain CSS custom properties so the host swaps themes cleanly
 * by mounting or unmounting a single <style data-plugin-theme="..."> element.
 */
export const tokensCss = `
:root {
  color-scheme: light;

  /* Typography stacks: heavy grotesque headings + crisp tabular mono numerals. */
  --font-sans: "Inter", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, -apple-system, sans-serif;
  --font-heading: "Arial Black", "Inter", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace;

  /* Uncoated poster stock & printing ink. */
  --background: #f3f2ec;
  --foreground: #0a0a0a;
  --card: #ffffff;
  --card-foreground: #0a0a0a;
  --popover: #ffffff;
  --popover-foreground: #0a0a0a;

  /* Keep --primary dark ink in light mode so .text-primary links stay 19:1 legible
     on white/paper surfaces, while primary CTA plates explicitly use --brand. */
  --primary: #0a0a0a;
  --primary-foreground: #ffffff;
  --secondary: #e7e5db;
  --secondary-foreground: #0a0a0a;
  --muted: #eae8df;
  --muted-foreground: #3f3f3a;
  --accent: #fff380;
  --accent-foreground: #0a0a0a;
  --destructive: #d91e18;
  --border: #0a0a0a;
  --input: #0a0a0a;
  --ring: #0a0a0a;

  /* Electric street-poster yellow accent (WCAG AAA >15:1 with #0a0a0a ink). */
  --brand: #ffde00;
  --brand-foreground: #0a0a0a;
  --brand-soft: #fff6a8;
  --hazard: #ff5500;

  /* Structural ink & hard zero-blur block shadows. */
  --edge: #0a0a0a;
  --rule: rgba(10, 10, 10, 0.22);
  --shadow-color: #0a0a0a;
  --shadow-accent: #ffde00;
  --stroke-sm: 2px;
  --stroke-md: 2.5px;
  --stroke-lg: 3px;

  /* Charts: stark ink + poster yellow + signal accents. */
  --chart-1: #ffde00;
  --chart-2: #0a0a0a;
  --chart-3: #12b886;
  --chart-4: #ff5500;
  --chart-5: #d91e18;

  /* Zero border-radius across all radius tokens. */
  --radius: 0rem;

  /* Desktop sidebar surfaces. */
  --sidebar: #ebe9df;
  --sidebar-foreground: #0a0a0a;
  --sidebar-primary: #ffde00;
  --sidebar-primary-foreground: #0a0a0a;
  --sidebar-accent: #fff380;
  --sidebar-accent-foreground: #0a0a0a;
  --sidebar-border: #0a0a0a;
  --sidebar-ring: #0a0a0a;

  /* Timetable sticker palette: crisp high-contrast paper tints + bold ink rails. */
  --schedule-1: #dff9e8;
  --schedule-2: #dff2ff;
  --schedule-3: #fff7bf;
  --schedule-4: #ffe8cc;
  --schedule-5: #ffe0e3;
  --schedule-6: #f5e2ff;
  --schedule-7: #e5e7ff;
  --schedule-8: #d9f7f4;
  --schedule-ink-1: #099268;
  --schedule-ink-2: #1864ab;
  --schedule-ink-3: #d99b00;
  --schedule-ink-4: #d9480f;
  --schedule-ink-5: #c92a2a;
  --schedule-ink-6: #862e9c;
  --schedule-ink-7: #364fc7;
  --schedule-ink-8: #0b7285;

  /* Hard zero-blur offset shadow ramp. */
  --shadow-2xs: 2px 2px 0 0 var(--shadow-color);
  --shadow-xs: 2px 2px 0 0 var(--shadow-color);
  --shadow-sm: 3px 3px 0 0 var(--shadow-color);
  --shadow-md: 4px 4px 0 0 var(--shadow-color);
  --shadow-lg: 6px 6px 0 0 var(--shadow-color);
  --shadow-xl: 8px 8px 0 0 var(--shadow-color);
  --shadow-2xl: 10px 10px 0 0 var(--shadow-color);
}

:root.dark,
.dark {
  color-scheme: dark;

  /* Obsidian asphalt canvas + charcoal slabs + crisp chalk ink. */
  --background: #0c0c0c;
  --foreground: #f6f6f0;
  --card: #161616;
  --card-foreground: #f6f6f0;
  --popover: #1c1c1c;
  --popover-foreground: #f6f6f0;

  /* On dark surfaces #ffde00 has 14.8:1 contrast, so primary & brand unify cleanly. */
  --primary: #ffde00;
  --primary-foreground: #0a0a0a;
  --secondary: #252522;
  --secondary-foreground: #f6f6f0;
  --muted: #21211e;
  --muted-foreground: #b8b8ae;
  --accent: #332d05;
  --accent-foreground: #ffde00;
  --destructive: #ff4d45;
  --border: #ecece4;
  --input: #4d4d47;
  --ring: #ffde00;

  --brand: #ffde00;
  --brand-foreground: #0a0a0a;
  --brand-soft: #383100;
  --hazard: #ff7a1a;

  /* Solid chalk borders + visible chalk block shadow so brutalist depth survives dark OLED. */
  --edge: #ecece4;
  --rule: rgba(236, 236, 228, 0.24);
  --shadow-color: rgba(236, 236, 228, 0.32);
  --shadow-accent: #ffde00;

  --chart-1: #ffde00;
  --chart-2: #f6f6f0;
  --chart-3: #20c997;
  --chart-4: #ff7a1a;
  --chart-5: #ff4d45;

  --radius: 0rem;

  --sidebar: #121212;
  --sidebar-foreground: #f6f6f0;
  --sidebar-primary: #ffde00;
  --sidebar-primary-foreground: #0a0a0a;
  --sidebar-accent: #2d2806;
  --sidebar-accent-foreground: #ffde00;
  --sidebar-border: #ecece4;
  --sidebar-ring: #ffde00;

  --schedule-1: #122d24;
  --schedule-2: #122638;
  --schedule-3: #332b08;
  --schedule-4: #362010;
  --schedule-5: #361619;
  --schedule-6: #2d1836;
  --schedule-7: #191f3d;
  --schedule-8: #102c32;
  --schedule-ink-1: #38d9a9;
  --schedule-ink-2: #4dabf7;
  --schedule-ink-3: #ffde00;
  --schedule-ink-4: #ff922b;
  --schedule-ink-5: #ff6b6b;
  --schedule-ink-6: #da77f2;
  --schedule-ink-7: #748ffc;
  --schedule-ink-8: #3bc9db;
}
`
