# Wagepilot Agent Rules (Global)

These rules apply to ALL UI and layout decisions.

---

## Mission

Maintain a **calm, premium, fintech-grade product UI**.

- whitespace-driven
- low noise
- consistent system
- high trust

Do NOT redesign product flows.
Do NOT change business logic.
Only refine structure, layout, and consistency.

---

## Theme Rules (Critical)

- Base UI = white / neutral
- Bronze = accent only
- Beige MUST NOT be used as base UI

Do NOT:
- use warm/beige backgrounds
- tint large surfaces
- create muddy UI

---

## Navigation System (NEW STANDARD)

## Sidebar

Sidebar is a fixed app navigation rail.

Rules:
- fixed position
- never scrolls
- all icons always visible
- content scrolls independently

Interaction:
- collapsed: icon-only
- expanded: icons + labels

Hover:
- same hover behavior in both states
- soft neutral highlight
- no boxed background styles

Do NOT:
- use different hover styles for collapsed vs expanded
- use heavy backgrounds
- make sidebar feel like a component

---

## Layout Alignment

All dashboard content must align to ONE vertical grid.

The following must share the same left start:
- greeting
- alerts
- graph
- tables

Do NOT:
- use separate containers with different padding
- center content like a marketing page

### Company / Workspace Context

Company context MUST NOT live in the sidebar.

It must be placed in the **top bar**.

Top context includes:
- company name
- selector/dropdown
- minimal metadata

Do NOT:
- duplicate company info across sidebar + page
- create large company cards in sidebar

---

## Company Detail Pattern

A company detail page should behave like an account-detail page in a premium fintech app.

Top summary:
- primary metric: total revenue
- secondary metric: total payroll

Below:
- recent operational activity
- payroll and invoice events

Right rail:
- operational actions only
- Create invoice
- Run payroll
- supporting company actions below

--

## Layout System

- main content should have priority
- sidebar should feel lightweight
- right rail should feel secondary
- spacing > borders

---

## Cards

- radius: 16px
- soft border
- white background

Variants:
- default
- soft
- semantic (muted only)

No beige cards.

---

## Tables

- one system only
- no zebra rows
- no tinted rows
- clean white rows
- subtle separators

---

## Semantic States

- muted only
- no bright red/green/orange
- no loud banners

---

## Sticky Footer

- one consistent pattern
- light
- not visually heavy

---

## Forms

- consistent inputs
- no mixing styles

---

## Interaction

- subtle motion only
- no flashy animations
- no spring-heavy effects

---

## What to Avoid

- gradients
- glassmorphism
- heavy shadows
- startup-style UI
- visual clutter

---

## What to Aim For

- Stripe-level clarity
- Wealthsimple-level calm
- Linear-level structure