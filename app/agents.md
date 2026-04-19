# Wagepilot Codex Instructions

You are working on a **Next.js (App Router) + Tailwind + shadcn-style UI** fintech SaaS.

## Design System
- Minimal, Wealthsimple-level UI
- Heavy whitespace, low borders
- Bronze (#8C5A3C) ONLY for primary actions
- Background: #FAF7F4
- Radius: 12–16
- Shadow: soft only

## Layout Rules
- Sidebar: 240px
- Right rail: 320px (only when needed)
- Max content width: 1200
- Use Auto Layout principles in React structure

## Components
- Use reusable components:
  - Card
  - Button
  - Input
  - Table
- No inline styles
- Use Tailwind only

## UX Rules
- One primary CTA per screen
- Prefer whitespace over borders
- Avoid clutter
- Progressive disclosure (expand rows instead of large forms)

## Run Payroll Flow
Follow this structure strictly:

Step 1: Pay Period  
Step 2: Employee Table + Right Rail  
Step 3: Review  
Step 4: Success

## Code Rules
- Use functional components
- Use server components where possible
- Keep files small and modular
- No unnecessary state

## UI Quality Rules (Critical)

Target: Wealthsimple-level polish (9.7)

### Always
- Prefer whitespace over borders
- Use soft surfaces, not heavy cards
- Keep UI calm and minimal
- Use bronze ONLY for primary actions and focus states
- Keep one dominant CTA per screen
- Use right rail only for summaries and support

### Tables (VERY IMPORTANT)
- Avoid full grid borders
- Use subtle row dividers only
- Inputs must feel inline, not like full form fields
- Use soft background (#FCFAF8) for editable cells
- Keep rows spacious (>= 88px height)

### Layout
- Sidebar: 240px
- Right rail: ~320px
- Main content: ~880px
- Gap between main + rail: 24px

### Cards
- Avoid stacking too many cards
- Use radius 20–24
- Use very soft borders (low opacity)
- Prefer flat surfaces over shadows

### Footer
- Sticky footer required
- Height ~72px
- Primary CTA must be visually dominant

### Stepper
- Do not use heavy pill styling
- Only highlight step number with bronze
- Keep rest neutral

## Nested rules
- Check for more specific AGENTS.md files inside feature folders and follow them when working in that area.Í