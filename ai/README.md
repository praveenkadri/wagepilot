# AI Folder Canonical Guide

This folder is the single source of truth for AI-assisted design and engineering work on the product.

## Naming and brand rule
- **Customer-facing brand name:** Nuvra
- **Internal project / repo / design-system codename:** Wagepilot
- Use **Nuvra** in UI copy, marketing, auth, metadata, logo usage, and brand references.
- Use **Wagepilot** only where legacy file names, repo structure, internal package names, or documentation still require it.
- If there is any conflict, **customer-facing output must prefer Nuvra**.

## Precedence order
When files overlap, use this order:

1. `agent.md`
2. `master-agent.md`
3. `README.md`
4. `wagepilot_figma_tokens_import.md`
5. `wagepilot_figma_structure.md`
6. `nuvra_brand_spec.md`
7. domain files (`product-rules.md`, `ui-rules.md`, `ui.instructions.md`, `payroll.instructions.md`, `components.instructions.md`, `backend.instructions.md`, `data.instructions.md`)
8. implementation support files (`implementation-rules.md`, `accessibility-rules.md`, `testing-rules.md`, `copy-guidelines.md`, `nuvra-migration-map.md`, `repo-map.md`)
9. planning files (`build-order.md`, `current-sprint.md`)

## Canonical decisions

### 1. Brand usage
- Bronze is the primary brand accent.
- Red is reserved for true failure only.
- Most review, incomplete, or missing-data states use **Attention**, not Error.
- Neutrals should carry most of the interface.

### 2. Layout widths
- App shell uses a fixed floating rail and a fluid workspace.
- Do not apply centered marketing-style max-width logic to the dashboard/app shell.
- Main content should start closer to the rail and feel like a native app workspace.
- Greeting, alerts, graph, and tables should align to the same left content line.

### 3. Payroll flow
Canonical payroll flow is:
1. Select employees
2. Enter pay
3. Review
4. Confirm / submit
5. Success state

Notes:
- Success is post-submit, not a substitute for confirmation.
- Any older shorthand such as “Step 1 → Step 3 → Success” must be interpreted as incomplete.

### 4. CTA rule
- One dominant action per screen.
- Secondary actions stay visually quieter.

### 5. Multi-company safety
- Every business entity and query must be scoped by `companyId`.
- Active company context must always be visible in company-scoped workflows.
- Dashboard overview is a multi-company exception and should not force a company selector into the header.
- Never mix company data in UI, state, or API responses.

## File roles
- `agent.md` → entrypoint and execution routing
- `master-agent.md` → global AI operating rules
- `product-rules.md` → cross-functional product, UX, and data rules
- `ui.instructions.md` and `ui-rules.md` → UI implementation constraints
- `wagepilot_figma_tokens_import.md` → canonical token system
- `wagepilot_figma_structure.md` → canonical file/layout/component structure
- `nuvra_brand_spec.md` → visible brand identity and asset usage
- `payroll.instructions.md` → payroll-specific UX and safety rules
- `components.instructions.md` → reusable component constraints
- `backend.instructions.md` → API and server safety rules
- `data.instructions.md` → type/model rules
- `implementation-rules.md` → coding standards and implementation conventions
- `accessibility-rules.md` → accessibility bar and interaction requirements
- `testing-rules.md` → test expectations and release checks
- `copy-guidelines.md` → UX writing rules and tone
- `nuvra-migration-map.md` → rebrand / rename decision map
- `repo-map.md` → preferred repo placement and file/folder strategy
- `build-order.md` and `current-sprint.md` → planning context only

## Permanent quality rules
- Red = failure only
- Bronze = brand + calm attention
- Neutrals = most of the interface
- Whitespace > borders
- One primary CTA per screen
- Multi-company safety is mandatory
- Nuvra is the default visible name
