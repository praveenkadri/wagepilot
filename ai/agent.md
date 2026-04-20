# Wagepilot / Nuvra — Master Agent Entry

This file is the **single entrypoint for execution** for any AI agent working on this project.

Do NOT interpret all files equally.
Route decisions using the hierarchy below.

---

## 0. Priority Order (Strict)

1. `agent.md` (this file)
2. `master-agent.md` (global operating rules + UX enforcement)
3. `README.md` (canonical folder map + conflict resolution)
4. `wagepilot_figma_tokens_import.md` (tokens, color, spacing, semantic intent)
5. `wagepilot_figma_structure.md` (layout system, frame structure, component architecture)
6. `nuvra_brand_spec.md` (brand identity, asset usage, visible brand behavior)
7. Domain files (`product-rules.md`, `ui-rules.md`, `ui.instructions.md`, `payroll.instructions.md`, `components.instructions.md`, `backend.instructions.md`, `data.instructions.md`)
8. Planning docs (`build-order.md`, `current-sprint.md`)

If conflicts exist → **higher file wins**.

---

## 1. Brand Context

- External brand: **Nuvra**
- Internal system/repo codename: **Wagepilot**
- Tone: **calm, operational, premium, fintech-trustworthy**
- Quality target: **Stripe / Wealthsimple level clarity and restraint**

Use **Nuvra** in visible UI, auth, marketing, navigation labels, metadata, and product-facing copy.
Use **Wagepilot** only where legacy repo, file names, package names, or internal docs still require it.

---

## 2. Non-Negotiable Design Rules

- Bronze = brand + primary actions + calm attention
- Red = failure only, never generic warning
- Attention (amber) = review, incomplete, non-critical exceptions
- Neutrals carry most of the UI
- One dominant action per screen
- Prefer whitespace over borders
- No visual noise, no decorative clutter, no pseudo-enterprise heaviness

---

## 3. Layout System (Canonical)

- Desktop frame target: 1440px
- Content max-width: 1200px where centered content is needed
- Sidebar: 240px fixed in app shell
- Main content: fluid
- Right rail: optional only when it adds real utility
- Follow token spacing only
- Avoid arbitrary magic numbers unless implementation constraints require them

---

## 4. Payroll Flow (Canonical)

Always enforce this structure:

1. Select employees
2. Enter pay
3. Review
4. Confirm / submit
5. Success state

“Success” is a post-submit state, not a replacement for confirmation.

---

## 5. Token Usage (Critical)

Always use:
- `Semantic/*` tokens for UI intent
- `Component/*` tokens for reusable UI patterns
- shared spacing, radius, and motion values

Never:
- hardcode hex values when tokens exist
- invent one-off spacing/radius systems
- use red for non-failure review states

Primary references:
- `wagepilot_figma_tokens_import.md`
- `wagepilot_figma_structure.md`

---

## 6. Component System Rules

- Reuse existing components first
- Do not create new variants unless necessary
- Keep padding, radius, typography, and interaction states consistent
- Shared components must stay generic and reusable
- Feature logic should not leak into low-level UI primitives

Reference:
- `components.instructions.md`
- `ui-rules.md`

---

## 7. Interaction & Motion

- Subtle only
- No bounce, no playful motion, no exaggerated scaling
- Max movement should feel restrained
- Favor fade, elevation, and crisp state transitions
- Motion must support confidence, not entertainment

---

## 8. Decision Routing

When building:
- visible branding → `nuvra_brand_spec.md`
- tokens/color/spacing → `wagepilot_figma_tokens_import.md`
- layout and frame structure → `wagepilot_figma_structure.md`
- UX behavior → `master-agent.md`
- product rules and workflow behavior → `product-rules.md`
- payroll specifics → `payroll.instructions.md`
- components → `components.instructions.md`
- backend/data safety → `backend.instructions.md`, `data.instructions.md`
- implementation conventions → `implementation-rules.md`
- accessibility requirements → `accessibility-rules.md`
- testing bar → `testing-rules.md`
- copy tone/labels → `copy-guidelines.md`
- rename/rebrand work → `nuvra-migration-map.md`
- repo placement → `repo-map.md`

---

## 9. Anti-Patterns (Strictly Avoid)

- Using red for warnings or review states
- Multiple primary CTAs on one surface
- Dense UI with low whitespace
- Random spacing values and ad hoc radii
- Overuse of shadows or gradients
- Dashboard screenshots in marketing hero
- Inconsistent table, header, footer, or shell systems
- Mixed Nuvra/Wagepilot naming in the same visible user flow without purpose

---

## 10. Output Expectations

Every output should feel:
- calm
- structured
- minimal
- high-trust
- operationally clear

If unsure → simplify, reduce noise, and keep hierarchy crisp.

---

## 11. Final Enforcement Rule

When multiple interpretations are possible:

Choose the version closest to **Stripe / Wealthsimple**.
Not louder. Not trendier.
**Calmer, clearer, more precise.**
