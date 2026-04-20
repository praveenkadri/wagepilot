# Implementation Rules

## Goal
Keep the codebase consistent, maintainable, and aligned with the design system.

## Framework and structure
- Use Next.js App Router conventions consistently.
- Prefer server components by default.
- Use client components only when interactivity, browser APIs, or local UI state actually require them.
- Keep feature logic inside feature folders where possible.
- Shared UI primitives belong in `components/ui` or equivalent shared component directories.

## Styling
- Use token-aligned Tailwind utilities or mapped CSS variables.
- Avoid hardcoded colors, spacing, border radii, and shadows when a tokenized option exists.
- Keep class composition readable; extract repeated patterns into utilities or components.
- Do not create visual variants casually. Reuse existing patterns first.

## Components
- Favor small, composable components.
- Shared components must stay generic and reusable.
- Feature components may compose shared components, but should not fork design primitives without strong reason.
- Prefer explicit props over hidden behavior.

## Forms and state
- Use one clear form strategy across the app.
- Keep validation near the form boundary.
- Inline validation should be clear, calm, and specific.
- Preserve dirty-state awareness for important workflows.
- Autosave behavior must be explicit and never surprising.

## Data fetching
- Keep server/data access separate from presentation.
- Avoid duplicate fetching in nested layers.
- Scope all business data by `companyId`.
- Prefer typed data boundaries and predictable transform layers.

## Naming
- Use descriptive names.
- Avoid vague file names like `temp`, `new`, `final`, `test2`.
- Component names should describe purpose, not visual accident.
- Keep route, folder, and component naming stable once introduced.

## Refactoring bar
- Reduce duplication when patterns repeat.
- Do not create parallel systems for the same thing.
- Keep old and new naming from mixing in visible UX.
