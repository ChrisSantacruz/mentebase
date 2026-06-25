# Mente Base — Phase 0 Foundations

**Status:** FOUNDATIONS APPROVED (Phase 0.1 remediated)  
**Concept:** The Quiet Mind Interface  
**Location:** `web/` (Next.js 16 + React 19 + Tailwind v4)

---

## 1. Design Tokens

### Spacing scale (4px baseline)

| Token | Value | Usage |
|-------|-------|-------|
| `1` | 4px | Micro gaps |
| `2` | 8px | Tight inline |
| `3` | 12px | Compact |
| `4` | 16px | Default inline |
| `5` | 24px | Card padding |
| `6` | 32px | Grid gap premium |
| `7` | 48px | Block separation |
| `8` | 64px | Footer vertical |
| `9` | 96px | — |
| `10` | 112px | Categorías |
| `11` | 128px | Hub, biblioteca preview |
| `12` | 144px | Hero, episodio |
| `13` | 176px | About, CTA |

**Rule:** Adjacent sections must not share the same section padding.

### Typography scale

| Token | Size | Line-height | Font |
|-------|------|-------------|------|
| `display-xl` | clamp 40→68px | 1.04 | Instrument Serif |
| `display-lg` | 48px | 1.08 | Instrument Serif |
| `display-md` | 32px | 1.12 | Instrument Serif |
| `heading-sm` | 24px | 1.2 | Geist Sans |
| `pull-quote` | 32px | 1.25 | Source Serif 4 |
| `body-lg` | 19px | 1.6 | Geist Sans |
| `body-md` | 16px | 1.6 | Geist Sans |
| `body-sm` | 14px | 1.5 | Geist Sans |
| `label` | 12px | 1.3 | Geist Sans |
| `caption` | 11px | 1.4 | Geist Mono / Sans |

### Color system

**Light (Modo día)**

| Token | Hex |
|-------|-----|
| canvas | `#F7F6F3` |
| surface | `#FFFFFF` |
| surface-muted | `#EFEDE8` |
| ink-primary | `#1C1C1E` |
| ink-secondary | `#5A5A5E` |
| ink-tertiary | `#8E8E93` |
| accent | `#5748C6` |
| accent-soft | `#EEECF9` |
| inverse | `#1A1A1D` |

**Dark (Modo lectura)**

| Token | Value |
|-------|-------|
| canvas | `#141416` |
| surface | `#1C1C1F` |
| surface-elevated | `#242428` |
| ink-primary | `#F5F5F7` |
| ink-secondary | `#A1A1A6` |
| accent | `#8B7FE8` |

### Radius

| Token | Value | Usage |
|-------|-------|-------|
| `sm` | 6px | Inputs |
| `md` | 12px | Cards, CTAs |
| `lg` | 16px | Modals |
| `full` | 9999px | Sparingly |

### Borders

- Default: 1px @ 6% opacity (light)
- Hover: 12% opacity
- Accent emphasis: 3px left border (featured cards)

### Elevation

Border-first. Shadow only for: dropdowns, modals, PDF preview, document stack.

### Z-index

| Level | Value |
|-------|-------|
| raised | 10 |
| sticky | 100 |
| overlay | 200 |
| modal | 300 |
| toast | 400 |

---

## 2. Fonts

| Role | Family | Justification |
|------|--------|---------------|
| **Display Serif** | Instrument Serif | Editorial authority; avoids wellness-template fatigue; Apple-grade refinement |
| **Reading Serif** | Source Serif 4 | Long-form legibility; pull quotes and manifiesto |
| **Sans UI** | Geist Sans | Vercel-native clarity; tabular nums; Linear-adjacent |

Files: `lib/fonts.ts`  
Runtime: `next/font/google`, `display: swap`, latin subset

---

## 3. Tailwind Theme

- **Source:** `styles/globals.css` via `@theme inline`
- **CSS variables:** `:root` (light) + `.dark` (Modo lectura)
- **Dark mode:** `class` strategy via `next-themes`
- **Semantic aliases:** `bg-canvas`, `text-ink-secondary`, `border-border`, etc.

---

## 4. Motion Foundations

| Token | Value |
|-------|-------|
| instant | 100ms |
| fast | 200ms |
| normal | 350ms |
| slow | 500ms |
| theme | 400ms |

**Tiers:** subtle (8px) · editorial (12px) · emphasis (16px)  
**Springs:** panel (260/32) · subtle (300/30) · emphasis (400/25)  
**Budget:** max 2 simultaneous animations per viewport

Files: `lib/motion.ts`

---

## 5. Accessibility Foundations

- Focus: 2px accent ring, 2px offset
- Reduced motion: global collapse in `globals.css`
- Contrast: AA pairs documented in `lib/accessibility.ts`
- Skip link: first DOM element
- Touch targets: 44px minimum
- Theme labels: "Modo día" / "Modo lectura"

Files: `lib/accessibility.ts`

---

## 6. Global Layout System

| Token | Value |
|-------|-------|
| content | 1120px |
| editorial | 580px |
| cta | 520px |
| command | 560px |
| preview | 480px |
| sidebar | 240px |

Grid: 12/8/4 columns · gutters 24/20/16px · margins 80/40/20px

Files: `lib/layout.ts`

---

## 7. UIUX Pro Max Validation — Phase 0

| Check | Result |
|-------|--------|
| ¿Parece SaaS? | **NO** — no pill CTAs in tokens, no uppercase eyebrows, canvas not white-clinical |
| ¿Parece Dashboard? | **NO** — no dense data-viz palette, no sidebar-first tokens |
| ¿Parece shadcn default? | **NO** — custom semantic colors, radius-md for CTAs, editorial widths |
| ¿Parece Magic UI demo? | **NO** — no animation utilities in CSS, motion gated in lib/motion.ts |

### Governance compliance

- [x] Sentence case (no uppercase enforcement in CSS)
- [x] Section spacing rhythm defined and non-repeating
- [x] 60/40 composition tokens in layout.ts
- [x] Accent used as ink, not atmosphere
- [x] Modo lectura dark (#141416, not #000)
- [x] No blobs, loops, or decorative patterns in foundations
- [x] Priority order preserved: identity → emotion → hierarchy → performance

---

## File map

```
web/
├── styles/globals.css          ← Tailwind @theme + CSS variables
├── lib/
│   ├── fonts.ts
│   ├── motion.ts
│   ├── layout.ts
│   ├── accessibility.ts
│   └── tokens/
│       ├── index.ts
│       ├── spacing.ts
│       ├── typography.ts
│       ├── colors.ts
│       ├── radius.ts
│       ├── borders.ts
│       ├── elevation.ts
│       └── z-index.ts
├── components/providers/
│   └── theme-provider.tsx      ← infrastructure only
└── app/
    ├── layout.tsx              ← fonts + theme + skip link
    └── page.tsx                  ← null stub (Phase 0)
```

---

**Next:** Phase 1 — Layout shell (Navbar, Footer, Section, Eyebrow)
