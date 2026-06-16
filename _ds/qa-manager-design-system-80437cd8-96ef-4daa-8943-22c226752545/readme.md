# QA Manager — Design System

A design system for **QA Manager**, a full-stack test-management product (manage projects, track test cases, log defects, run analytics, generate PDF reports). This system captures the **Figma redesign**: a light, warm-neutral surface with a confident **violet primary**, set entirely in **Inter**.

> **Brand owner:** Vishgyana. The product is referred to in-app as "QA Manager — Test Management".

## Sources

- **Codebase:** `QA_Report _gen/` (read-only, mounted locally) — React 18 + Vite frontend, Node/Express API, Flask PDF renderer.
  - Design tokens & theme: `frontend/src/styles/global.css`
  - Pages: `frontend/src/pages/*` (Dashboard, TestCases, Defects, BugAnalytics, …)
  - Components: `frontend/src/components/*` (Sidebar, KPICard, Modal, Icons, …)
  - Logo mark: inline SVG in `Sidebar.jsx` → copied to `assets/logo-mark.svg`
  - Mascot: `frontend/src/assets/Robot.lottie` → copied to `assets/Robot.lottie`
- **Style guide:** Figma color + type spec supplied by the user (primary `#534AB7`, surface `#F4F3EE`, Inter title/text scale, button + badge specimens). This is the source of truth for tokens.

The codebase ships a dual light/dark theme; **light is the canonical theme** for this design system. Dark values are preserved under `[data-theme="dark"]`.

---

## CONTENT FUNDAMENTALS

**Voice.** Plain, operational, QA-practitioner tone. Labels are short and literal — "Run suite", "Add Case", "Import Excel", "Open Defects", "Avg Pass Rate". No marketing fluff in the product chrome.

**Person.** Product UI is impersonal/imperative ("Sign in to your QA workspace", "No test cases match these filters"). The one personable touch is the **robot mascot**, which addresses the user directly and informally ("Hi, Priya! 👋", "Find one more bug! 🔥").

**Casing.**
- Section/card titles: **Title Case** ("Test Execution", "Bug Analytics", "Recent Activity").
- Micro-labels (KPI labels, table headers, eyebrows): **UPPERCASE** with wide tracking (~0.1em), 700 weight, 10px.
- Body, table cells, descriptions: sentence case.

**Numbers & IDs.** Metrics are formatted with thousands separators ("1,284") and percentages to one decimal ("94.2%"). Test-case / defect IDs (`TC-014`, `BUG-204`) and timestamps render in **JetBrains Mono**.

**Emoji.** Used **only** in the mascot's motivational copy (🔥 😴 🏆 🎉 👋). Never in product chrome, tables, or headings.

**Empty & loading states.** Always descriptive, never blank — "No execution results yet. Import Playwright, JMeter, or Excel results." Skeleton shimmer on cards during fetch.

**Example strings:** `Run suite` · `Cancel` · `+ New Project` · `Avg Pass Rate` · `Sorted by severity` · `7-Day Pass Rate` · `Track every test run across all suites.`

---

## VISUAL FOUNDATIONS

**Color.** Violet primary `#534AB7` carries every action, link, and active state; its tint `#EEEDFE` (primary-50) backs active nav items, info chips and AI-insight panels; `#26215C` (primary-900) is reserved for on-tint text and the logo glyph. Status is a four-color system — pass `#1D9E75`, fail `#D85A30`, warning `#BA7517`, skipped `#888780` — each with a ~10% soft tint for fills. The page sits on warm neutral `#F4F3EE`; cards are pure white. Imagery is minimal; color does the work.

**Type.** Inter only. Titles use 600–800 weight with **negative tracking** that tightens as size grows (-0.4px at 24px → -2px at 64px). Body/UI is 400–500, 12–20px. Functional text: CTA = Inter 600 / 14px, status tag = Inter 600 / 12px. No serif, no display face.

**Backgrounds.** Flat warm neutral — **no gradients** in light-mode product chrome. The only gradients are (a) the green→teal logo mark and (b) a single soft radial glow behind the dark login panel. No photography, no illustration, no repeating texture. (Dark mode adds faint violet radial mesh + a 28px dot grid; light mode keeps a near-invisible dot grid.)

**Cards.** White (`--bg-card`) · 1px `#D3D1C7` border · **12px radius** (`--radius-card`; dashboard section cards use 16–18px) · soft layered shadow `0 1px 3px rgba(0,0,0,.06), 0 4px 16px rgba(0,0,0,.04)`. On hover: border tints violet and shadow deepens with a slight violet cast.

**Corner radii.** 6px (chips/small) · 8px (buttons, inputs) · 12px (cards, tables) · 18px (modals) · 999px (badges, pill tabs, avatars).

**Shadows.** Soft, multi-layer, low-opacity black; primary buttons add a colored violet shadow (`0 2px 8px rgba(83,74,183,.28)`). No hard or neon shadows in light mode. Modals use a heavier `0 16px 48px`.

**Borders.** Hairline `#D3D1C7`; subtle dividers at 55% of that. Secondary buttons use a slightly darker `#B4B2A9` outline. Active sidebar items get a 2px violet left-border.

**Buttons.** Primary = filled violet, white text, colored shadow, hover brighten +8% & lift -1px. Secondary = white card with outline, hover tints border violet. Danger = soft-red fill + red text. Ghost = transparent. Press = `scale(0.97)`.

**Badges (status).** Pill (`border-radius:999px`), Inter 600 / 12px, padding `5px 14px`, Figma-exact bg/fg pairs: pass `#E1F5EE/#085041`, fail `#FAECE7/#712B13`, warning `#FAEEDA/#633806`, skipped `#F1EFE8/#444441`, running `#EEEDFE/#3C3489`. Optional leading dot.

**Motion.** Restrained and functional. Easing `cubic-bezier(0.4,0,0.2,1)` for most transitions; a springy `cubic-bezier(0.34,1.56,0.64,1)` for card hover lift. Durations 0.14–0.30s. Number counters ease-out on load; rows/lists stagger-fade in. Pulse rings on "live" status dots. The mascot loops a Lottie animation with a 7s progress bar. **Respect reduced-motion.** No bounces in chrome, no infinite decorative loops on content.

**Hover / press.** Hover = subtle bg tint (`--bg-hover` = primary-50) on rows/links/items, violet text on links, border-violet on cards/inputs. Press = `scale(0.97)`. Focus = 3px violet ring at 12% (`box-shadow: 0 0 0 3px rgba(83,74,183,.12)`) + solid violet border.

**Transparency / blur.** Used sparingly in light mode — sticky table headers and the topbar use `backdrop-filter: blur(20px)` over a ~97% surface. Dark mode leans on glassmorphism (blur + saturate on cards); light mode prefers solid white.

**Layout.** Fixed 248px sidebar (60px collapsed) · 56px sticky topbar · content padding ~32–48px · 8px spacing grid · responsive grids that collapse 4→2→1 columns. KPI value type is 28px / 700 / -0.02em.

**Imagery vibe.** Essentially none — this is a data product. The only brand image is the geometric logo mark (cool green→teal gradient), which contrasts intentionally against the warm violet UI.

---

## ICONOGRAPHY

- **System:** [Lucide](https://lucide.dev) (MIT) — used as **Lucide React** in the source app at `size={16}`, `strokeWidth={1.8}` default / `2.2` active. Line icons, rounded caps/joins, 24px viewBox.
- **In this design system:** the kit's `ui_kits/qa-dashboard/Icons.jsx` provides a `window.Icon` component with the needed Lucide glyphs recreated as inline SVG (same stroke style), so the kit has no runtime icon dependency. For new work you may instead link Lucide from CDN. Common glyphs: `dashboard/layout`, `layers`, `gauge`, `shield-alert`, `brain-circuit`, `book-open`, `check-circle`, `x-circle`, `bug`, `zap`, `users`, `activity`, `target`, `play`, `bell`, `search`, `plus`.
- **Emoji** appear only in mascot copy (see Content Fundamentals). **Unicode glyphs** are used for tiny affordances (e.g. `▾` select chevron, `⌘K` search hint).
- **Logo:** `assets/logo-mark.svg` — geometric "V"/check mark with green→teal gradient. Pairs with "QA Manager / TEST MANAGEMENT" wordmark in Inter.

---

## Index / Manifest

**Root**
- `styles.css` — entry point (import list only). Consumers link this.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `base.css`.
- `assets/` — `logo-mark.svg`, `Robot.lottie`.
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand).
- `SKILL.md` — Agent-Skill manifest.

**Components** (`window.QAManagerDesignSystem_80437c`)
- `components/core/` — **Button**, **Badge**, **Card**, **KPICard**, **Tabs**
- `components/forms/` — **Input**, **Select**

Each has a `.jsx`, `.d.ts`, `.prompt.md`, and a directory `@dsCard` HTML.

**UI Kits**
- `ui_kits/qa-dashboard/` — interactive QA Manager app (login → dashboard → test cases → bug analytics). See its `README.md`.

## Caveats

- **Fonts** load from Google Fonts via `@import` in `tokens/fonts.css` (Inter + JetBrains Mono). No font binaries are bundled; if you need offline/self-hosted fonts, drop the `woff2` files in `tokens/` and swap to `@font-face`.
- **Icons** in the kit are Lucide glyphs **recreated** as inline SVG (not the npm package) to keep the kit dependency-free.
- The kit's charts are CSS recreations, not Recharts.
