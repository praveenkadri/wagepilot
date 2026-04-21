# Run Payroll — Agent Rules

This is the most important workflow in the product.

## Layout Context

Run Payroll pages must work with:

## Sidebar

Sidebar must behave as a fixed floating navigation rail.

Rules:
- fixed position
- vertically anchored within the viewport
- not scrollable with page content
- all primary icons always visible
- no internal scrolling for normal desktop layout
- content area scrolls, sidebar does not

Visual rules:
- floating rail feel
- soft border or edge only if necessary
- no heavy container styling
- minimal visual noise

Behavior:
- collapsed by default
- icon-first navigation
- all icons visible at once on desktop

Do NOT:
- make sidebar part of the page scroll
- hide nav items behind scrolling
- create large dead space between rail and main content

## Topbar

Topbar must blend into the page canvas.

Rules:
- no hard header strip feeling
- no strong divider line
- visually integrated with page background
- greeting aligned to the same left start as dashboard content
- top-right actions should feel inset and floating, not like website nav controls

Do NOT:
- use a full-width boxed header bar
- create visual separation between topbar and page unless extremely subtle
- wider content area

Ensure:
- main content uses available width effectively
- tables feel spacious
- right rail remains secondary

## Priority

Clarity > everything

---

## Step 2 (Pay Details) — Critical

This is the core screen.

### Rules:

- Table is the PRIMARY focus
- Right rail is SECONDARY
- Alerts must be LIMITED

---

## Visual Rules

- no beige table backgrounds
- no tinted row fills
- no multiple competing highlight systems

---

## Alerts

- only ONE primary alert at a time
- row-level issues should stay in rows
- avoid stacking banners + pills + warnings

---

## Blocking States

- must be clear
- but visually calm
- use muted semantic styling

---

## Excluded Employees

- must be quiet
- not visually dominant

---

## Table

Must follow global table system:
- clean rows
- subtle separators
- soft hover
- consistent spacing

---

## Right Rail

- summary only
- not overloaded
- same card system as rest of UI

---

## Footer (Actions)

- light
- consistent with global sticky footer
- not heavy or boxed

---

## Goal

The screen should feel:
- focused
- calm
- controlled
- professional

NOT:
- noisy
- alert-heavy
- visually overwhelming
