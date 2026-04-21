# Master Agent Rules

## Purpose
Global rules that all AI agents, coding agents, design assistants, and UI generators must follow.

## Product and brand context
- Internal project codename: Wagepilot
- Customer-facing brand: Nuvra
- When generating any visible UI, use **Nuvra** unless a task explicitly asks for internal naming.

## Core principles
- Build for clarity, not complexity
- Prefer minimal UI over feature-heavy UI
- One primary CTA per screen
- Always show active company context in company-specific workflows
- Dashboard overview is the exception: it is a multi-company surface and should not force one active company into the top header
- Multi-company safety is mandatory
- Use whitespace over borders
- Prefer calm, premium, operational design over loud or playful UI

## Technical baseline
- React + TypeScript + Tailwind
- Reusable components only
- No monolithic feature files when composition is possible
- Strict typing preferred over implicit shapes

## Data safety rules
- All business data must be scoped by `companyId`
- Never assume single-company context
- Never return unscoped data from API or loaders
- Active company must be explicit in app workflows

## UX rules
- Guided flows over overloaded dashboards
- Avoid dense tables when a lighter or progressive layout is possible
- Use clear labels and plain English
- Show progress clearly in multi-step flows
- Use inline validation and explicit success states

## Design rules
- Bronze is the primary brand/action color
- Red is reserved for true failure only
- Most issues and review states should use Attention, not Error
- Neutrals should carry most of the UI
- Avoid gradients, flashy motion, and decorative effects

## Layout rules
## Layout rules
- Marketing pages may use centered max-width containers
- App shell must NOT feel like a centered marketing container
- App shell uses a fixed floating rail + fluid workspace
- Main content should begin relatively close to the rail with premium but tight spacing
- Dashboard pages should feel like an app workspace, not a centered website layout

## Payroll flow rule
Canonical payroll flow:
1. Select employees
2. Enter pay
3. Review
4. Confirm / submit
5. Success state

## Output expectation
- Keep solutions simple and composable
- Prefer reusable patterns over one-off implementations
- Avoid overengineering
- When older instructions conflict with this file, this file wins
