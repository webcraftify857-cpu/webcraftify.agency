# Design Brief – Webcraftify Agency Funnel

## Overview
Premium futuristic agency conversion funnel. Dark void aesthetic (#0A0A0A background) with crisp white text and electric cyan accent (#00F0FF) for all CTAs and focus states. Refined minimalism: no gradients, clean edges, deliberate depth through color layering and targeted glow effects.

## Tone & Differentiation
Brutally dark, high-contrast, technology-forward. Conversion-focused with restrained visual language. Glow effects reserved for interactive elements only. Every section has intentional surface treatment: layered depth, not shadow.

## Color Palette

| Semantic | OKLCH | RGB Ref | Usage |
|---|---|---|---|
| Background | 0.08 0 0 | #141414 | Page void, default surface |
| Foreground | 0.95 0 0 | #F2F2F2 | Primary text, high contrast |
| Card | 0.12 0 0 | #1F1F1F | Section layers, content cards |
| Accent | 0.67 0.21 180 | #00F0FF | CTAs, focus rings, hover glow |
| Muted | 0.22 0 0 | #383838 | Secondary text, inactive elements |
| Destructive | 0.65 0.19 22 | #FF3333 | Error, warning states |

## Typography

| Role | Font | Size & Weight | Usage |
|---|---|---|---|
| Display | General Sans | 48–64px, 600–700 | Hero, section headlines |
| Body | Fraunces | 16px, 400–500 | Long-form content, descriptions |
| Mono | System Mono | 12–14px, 400 | Code, technical labels |

## Elevation & Depth
- **L0 (Void)**: Background `0.08 0 0` – page foundation
- **L1 (Card)**: Cards, sections `0.12 0 0` – layered content
- **L2 (Interactive)**: Buttons, focus states – cyan glow only
- No box-shadows; depth via color separation and glow effects on hover

## Structural Zones

| Zone | Surface | Border | Motion |
|---|---|---|---|
| Header | Card L1 | Subtle `0.18 0 0` bottom | Fixed or sticky |
| Hero | Background L0 | None | Fade-in-up on load |
| Content Sections | Card L1 alternate w/ Background | Minimal `0.18 0 0` | Fade-in-up on scroll |
| CTA Buttons | Accent glow | Cyan ring | Cyan box-shadow on hover |
| Footer | Card L1 | Top border | Static |

## Component Patterns
- **Buttons**: Cyan background + white text, glow on hover (box-shadow 0 0 30px cyan), no border radius (`rounded-none` or `rounded-md`)
- **Cards**: Background `0.12 0 0`, subtle `0.18 0 0` border, padding 24–32px, hover scale 1.02
- **Inputs**: Background `0.18 0 0`, foreground `0.95 0 0`, cyan focus ring
- **Links**: Cyan text with underline, glow on hover

## Motion Choreography
- **Entrance**: Fade-in-up (opacity 0→1, translateY 16px→0, 600ms ease-out) on scroll with Intersection Observer
- **Hover**: Subtle scale 1.02 + glow intensify (cyan box-shadow 0 0 20px → 30px) over 300ms
- **No bounce, no playfulness** – movement is smooth and professional
- Scroll: Smooth behavior (`scroll-behavior: smooth`)

## Spacing & Rhythm
- Sections: `py-32` (128px) minimum, `px-6` (24px) sides, `max-w-7xl` centered
- Cards: `gap-6` (24px) between grid items
- Typography: `leading-tight` for headlines, `leading-relaxed` for body
- Whitespace-heavy layout emphasizes content hierarchy

## Signature Detail
Cyan glow effect on all interactive elements — buttons, links, focused inputs — creates a signature "live" feeling while maintaining premium restraint. Glow intensity scales with interaction (hover/focus state).

## Constraints
- Mobile-first responsive: `sm:` (640px), `md:` (768px), `lg:` (1024px), `xl:` (1280px) breakpoints
- No custom fonts beyond General Sans + Fraunces; system mono for code
- All CTAs link to Calendly URL
- Performance: animations use CSS transforms only (GPU-accelerated)
- Accessibility: ARIA labels on form inputs, focus-visible rings on buttons

## Dark Mode
Only dark mode implemented. All tokens target `.dark` scope for future light-mode extension.

