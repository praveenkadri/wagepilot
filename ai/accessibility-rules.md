# Accessibility Rules

## Goal
Every critical workflow must be keyboard-usable, screen-reader friendly, and visually clear.

## Core requirements
- Use semantic HTML first.
- Preserve heading hierarchy.
- Every input must have a programmatic label.
- Helper text and error text must be associated to the relevant field.
- Interactive controls must be reachable and usable by keyboard.
- Focus states must always be visible.

## Forms
- Labels must be clear and persistent.
- Do not rely on placeholder text as the only label.
- Validation messages must explain what is wrong and how to fix it.
- Required fields must be indicated clearly, without visual clutter.

## Tables and dense data
- Use real table semantics for tabular data.
- Keep header associations intact.
- Provide responsive fallbacks for small screens when tables become unusable.
- Sticky first columns or card fallbacks are preferred over horizontal chaos.

## Color and status
- Never communicate state with color alone.
- Error, success, and attention states must include iconography, text, or both.
- Maintain strong enough contrast for text, controls, and focus indicators.

## Motion and interaction
- Motion should be subtle and never disorienting.
- Avoid interaction patterns that depend on hover alone.
- Critical actions must have clear affordances and confirmation when needed.

## Release bar
Before shipping, verify:
- keyboard-only path works
- focus order is logical
- labels and errors are announced correctly
- modal/dialog focus is trapped appropriately
- visible text contrast is acceptable
