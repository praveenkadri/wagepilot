---
applyTo: "**/components/**"
---

# Component Instructions

## Goal
Build reusable, minimal UI components aligned to the token system.

## Rules
- Components must be generic where possible
- Avoid feature-specific business logic in shared components
- Use props and variants for states and size differences
- Prefer semantic tokens and shared spacing/radius values

## Core patterns
- Button: primary, secondary, ghost
- Input: text, select, textarea, upload, error/success/focus states
- Card: default, metric, trust, review, feature
- Badge: success, attention, info, error
- Alert: attention, info, error
- Table primitives with responsive fallback patterns

## Design rules
- Follow spacing system
- Keep consistent padding and radius
- Avoid hardcoded colors when semantic/component tokens exist
- Red belongs only to failure/destructive states

## Avoid
- Hardcoded styles
- One-off components for repeated patterns
- Deep nesting
- Hidden calculations or feature logic inside UI primitives
