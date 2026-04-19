# AI Folder Canonical Guide

This folder is the single source of truth for AI-assisted design and engineering work on the product.

## Naming and brand rule
- **Customer-facing brand name:** Nuvra
- **Internal project/repo/design-system codename:** Wagepilot
- Use **Nuvra** in UI copy, marketing, auth, logo usage, and brand references.
- Use **Wagepilot** only where legacy file names, repo structure, or internal documentation still require it.
- If there is any conflict, **customer-facing output must prefer Nuvra**.

## Precedence order
When two files seem to overlap, use this order:

1. `master-agent.md`
2. `product-rules.md`
3. `wagepilot_figma_tokens_import.md`
4. `nuvra_brand_spec.md`
5. feature-specific instructions (`payroll.instructions.md`, `backend.instructions.md`, etc.)
6. implementation planning docs (`build-order.md`, `current-sprint.md`)

## Canonical decisions

### 1. Brand usage
- Bronze is the primary brand accent.
- Red is reserved for true failure only.
- Most review/missing-data states use **Attention**, not Error.
- Neutrals should carry most of the interface.

### 2. Layout widths
- **Marketing pages:** content max-width 1200px within a 1440px desktop frame.
- **App shell:** desktop design target 1440px frame with sidebar + fluid main content.
- `1200px` is the content container target, not the overall screen/frame size.

### 3. Payroll flow
Canonical payroll flow is:
1. Select employees
2. Enter pay
3. Review
4. Confirm / submit
5. Success state

Notes:
- “Success” is a post-submit state, not a step that replaces confirmation.
- Any older reference to “Step 1 → Step 3 → Success” should be interpreted as shorthand, not the full canonical flow.

### 4. CTA rule
- One dominant action per screen.
- Secondary actions must stay visually quieter.

### 5. Multi-company safety
- Every business entity and query must be scoped by `companyId`.
- Active company context must always be visible in the app.
- Never mix company data in UI or API responses.

## File roles
- `master-agent.md` → global AI operating rules
- `product-rules.md` → cross-functional product/UX/data rules
- `ui.instructions.md` and `ui-rules.md` → implementation-facing UI constraints
- `wagepilot_figma_tokens_import.md` → canonical design tokens
- `nuvra_brand_spec.md` → visible brand system
- `payroll.instructions.md` → payroll-specific safety and UX rules
- `components.instructions.md` → reusable component constraints
- `backend.instructions.md` → API/server safety rules
- `data.instructions.md` → model/type rules
- `build-order.md` and `current-sprint.md` → planning context only

## Permanent quality rules
- Red = failure only
- Bronze = brand + calm attention
- Neutrals = most of the interface
- Whitespace > borders
- One primary CTA per screen
- Multi-company safety is mandatory
