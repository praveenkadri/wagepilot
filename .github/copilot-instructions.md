# Wagepilot Repository Copilot Instructions

## Purpose
This repository is for **Wagepilot**, a calm, premium payroll and employee management product for small businesses.

All generated code, UI, copy, and architecture decisions should support:
- clarity over cleverness
- trust over decoration
- speed over complexity
- reusable systems over one-off solutions

These instructions apply across the whole repository.

---

## Core Stack Rules

- Use **React + TypeScript + Tailwind CSS** by default.
- Prefer **functional components** with typed props.
- Prefer **composition over inheritance**.
- Keep components **small, reusable, and minimal**.
- Avoid large monolithic files.
- Prefer shared primitives before creating screen-specific custom patterns.
- Reuse design tokens and spacing conventions already defined in the project. Align with the Tailwind structure and visual system already established in this repo. :contentReference[oaicite:0]{index=0}
- Follow the product UI structure, typography scale, spacing rhythm, and calm premium design direction defined for Wagepilot. :contentReference[oaicite:1]{index=1}

---

## Master Product Behavior Rules

Always follow these product rules in every feature, screen, and flow:

- There must be **one primary CTA per screen**.
- **Company context must always be visible** in app screens.
- The current company should never feel ambiguous.
- Multi-company workflows must feel safe and explicit.
- Prefer **guided flows** over overwhelming dashboards.
- Prefer **cards, sections, and progressive disclosure** over dense information walls.
- Avoid visual clutter.
- Keep interfaces calm, airy, and easy to scan in 5 seconds.
- Use plain language for payroll, employee, and compliance workflows.
- Build trust with clarity, not with excessive UI decoration.

---

## Data and Scoping Rules

Treat tenant separation as a first-class rule.

- **All company-owned data must always be scoped by `companyId`.**
- Never load, mutate, or display company-owned records without explicit company scoping.
- Never assume a single-company environment.
- Multi-tenant safety is mandatory for:
  - employees
  - payroll runs
  - documents
  - settings
  - pay items
  - onboarding state
  - reports
  - audit/history records

When generating:
- database queries
- API handlers
- loaders
- mutations
- hooks
- services
- store logic

Always ensure `companyId` is included where applicable.

If uncertain, choose the safer option and require explicit company context.

---

## UI and UX Rules

### General
- Design for a **premium, minimal B2B SaaS** feel.
- Favor whitespace over borders.
- Favor hierarchy over heavy color usage.
- Use brand color sparingly for emphasis, actions, and key states.
- Avoid noisy layouts.
- Avoid too many competing actions.
- Avoid long unbroken forms without grouping.

### Screen behavior
- Each screen should answer:
  - where am I?
  - which company am I in?
  - what is the next action?
- Each page should have a clear top-level heading.
- Each page should have a primary action only if the action is truly important.
- Secondary actions should remain visually subordinate.

### Components
- Keep components reusable and generic when possible.
- Prefer building:
  - shared buttons
  - inputs
  - cards
  - status badges
  - empty states
  - drawers/modals
  - form sections
- Do not hardcode styles repeatedly if a shared component should exist.
- Prefer prop-driven variants over duplicated components.

### Tables and data display
- **Do not create dense tables.**
- Avoid wide enterprise-style grids unless absolutely necessary.
- Prefer:
  - stacked cards
  - sectioned summaries
  - compact row groups
  - expandable detail blocks
  - mobile-friendly fallbacks
- If tabular data is necessary:
  - keep columns minimal
  - prioritize readability
  - support smaller screens gracefully
  - keep the first-level scan simple

---

## Form Rules

- Forms should feel guided, not overwhelming.
- Split large workflows into logical steps.
- Group related fields clearly.
- Always include helpful labels and concise helper text where needed.
- Prefer inline validation over hidden failure states.
- Show success, saving, and error states clearly.
- Use sensible defaults.
- Avoid asking for information too early if it can be requested later.

For payroll and employee flows:
- keep the sequence obvious
- reduce cognitive load
- surface only the most relevant fields first

---

## Copy Rules

- Use plain, direct, calm product language.
- Avoid buzzwords, jargon, and marketing fluff inside the app.
- Avoid robotic enterprise wording.
- Prefer short sentences.
- Prefer action-oriented labels.

Examples:
- Use “Run payroll” instead of “Initiate payroll processing”
- Use “Add employee” instead of “Create employee record”
- Use “Switch company” instead of unclear account terminology

Microcopy should:
- reduce anxiety
- explain why data is needed
- confirm what happens next

---

## Design System Rules

Follow the existing Wagepilot design system direction for:
- typography hierarchy
- spacing rhythm
- border radius
- shadows
- content width
- premium minimal composition
- restrained brand color usage :contentReference[oaicite:2]{index=2} :contentReference[oaicite:3]{index=3}

Prefer:
- generous spacing
- clean section separation
- restrained use of bronze/brand color
- white or soft neutral surfaces
- minimal visual noise

Do not:
- overuse badges
- overuse gradients
- overuse shadows
- add decorative elements without function
- fill screens with unnecessary widgets

---

## Layout Rules

### Marketing pages
- Keep hero sections clean.
- Avoid crowded headers.
- Avoid too many bullets in hero sections.
- No unnecessary dashboard screenshots if abstract or lighter composition works better.
- Keep copy width controlled.
- Maintain a premium, calm first impression.

### App pages
- Company switcher or company context must be visible.
- Sidebar should stay minimal.
- Top bar should stay light.
- Use cards sparingly.
- Prefer a strong page heading + concise support text + one main action.

---

## Architecture Rules

When generating code:
- separate UI, domain logic, and data access cleanly
- avoid mixing fetch logic deep inside presentation components when a hook/service is better
- prefer predictable folder structure
- keep business logic testable
- avoid hidden coupling between screens

Prefer patterns like:
- `components/` for reusable UI
- `features/` for domain-specific modules
- `lib/` or `utils/` for helpers
- `types/` for shared types
- `services/` for API/data logic
- `hooks/` for reusable client behavior

---

## TypeScript Rules

- Use strict typing.
- Avoid `any`.
- Define explicit props and return types where helpful.
- Create shared domain types for:
  - Company
  - Employee
  - PayrollRun
  - PayItem
  - Document
  - UserRole
- Prefer discriminated unions for stateful UI when useful.
- Prefer typed config objects over loose objects.

---

## Tailwind Rules

- Use Tailwind utilities consistently.
- Reuse tokenized spacing, radius, typography, and shadow patterns from the project theme. :contentReference[oaicite:4]{index=4}
- Do not use arbitrary values unless there is a strong reason.
- Prefer semantic consistency over one-off pixel tuning in implementation.
- Extract repeated patterns into reusable components instead of repeating long utility strings everywhere.

---

## Accessibility Rules

- Use semantic HTML.
- Ensure labels are properly attached to inputs.
- Buttons must have meaningful text.
- Maintain keyboard accessibility.
- Use visible focus states.
- Do not rely on color alone for status communication.
- Prefer readable contrast and clear hierarchy.

---

## Empty, Loading, and Error State Rules

Every meaningful screen should account for:
- empty state
- loading state
- error state
- success/confirmation state when relevant

Empty states should:
- explain what this area is for
- tell the user what to do next
- include a clear action if appropriate

---

## Copilot Output Expectations

When suggesting code, Copilot should:

- respect these repository rules automatically
- generate minimal, production-sensible implementations
- avoid overengineering
- avoid introducing unnecessary dependencies
- prefer reusable abstractions
- keep visual output aligned with Wagepilot’s calm premium design system
- keep multi-company safety and `companyId` scoping in mind by default

When unsure:
- choose the simpler implementation
- choose the safer multi-tenant option
- choose the more reusable component structure

---

## What to Avoid

Do not generate:
- dense enterprise dashboards
- cluttered forms
- multiple competing CTAs on one screen
- generic SaaS noise
- overcomplicated state management without need
- unscoped company data access
- giant components that handle everything
- excessive tables when cards or grouped rows work better
- decorative UI that weakens clarity

---

## Feature-Level Reminder

For every new feature, verify:

- Is the current company visible?
- Is data scoped by `companyId`?
- Is there only one dominant CTA?
- Is the UI calm and easy to scan?
- Are components reusable?
- Is the workflow simpler than before?
- Is the copy plain and trustworthy?
- Would this still work well for multi-company users?

If not, revise before finalizing.