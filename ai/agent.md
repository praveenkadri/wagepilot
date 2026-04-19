# Wagepilot / Nuvra — Master Agent Entry

This file is the **single source of execution truth** for any AI agent working on this project.

Do NOT interpret multiple files equally.
Follow the hierarchy and routing rules below.

---

## 0. Priority Order (Strict)

1. `agent.md` (this file)
2. `master-agent.md` (system behavior + UX enforcement)
3. `figma_tokens_import.md` (ALL design + color + spacing decisions)
4. `figma_structure.md` (layout + component architecture)
5. Feature-level files (e.g., `run-payroll/agent.md`)

If conflicts exist → **higher file wins**

---

## 1. Brand Context

* External brand: **Nuvra**
* Internal system name: **Wagepilot**
* Tone: **calm, operational, fintech-trustworthy**
* Design level target: **Stripe / Wealthsimple quality**

---

## 2. Non-Negotiable Design Rules

* Bronze = brand + primary actions + calm attention

* Red = failure only (never for warnings)

* Attention (amber) = review, incomplete, non-critical issues

* Neutrals = majority of UI (≈80%)

* One dominant action per screen

* Prefer whitespace over borders

* No visual noise, no unnecessary elements

---

## 3. Layout System (Canonical)

* Frame: 1440px

* Content max width: 1200px

* Sidebar: 240px fixed

* Right rail: optional

* Use Auto Layout everywhere

* Follow spacing tokens ONLY (no arbitrary spacing)

---

## 4. Payroll Flow (Canonical)

Always enforce this structure:

1. Select Employees
2. Enter Pay
3. Review
4. Confirm / Submit
5. Success State

No deviations unless explicitly defined in feature files.

---

## 5. Token Usage (Critical)

* ALWAYS use:

  * `Semantic/*` tokens for UI decisions
  * `Component/*` tokens for reusable UI

* NEVER:

  * Hardcode colors
  * Use raw hex values
  * Invent spacing or radius values

Reference:
→ `figma_tokens_import.md`

---

## 6. Component System Rules

* Use existing components first
* Do NOT create new variants unless necessary
* Maintain:

  * consistent padding
  * consistent radius
  * consistent interaction states

Reference:
→ `figma_structure.md`

---

## 7. Interaction & Motion

* Subtle only
* No bounce, no playful motion
* Max movement: 1–2px
* Use fade + slight elevation

Follow motion tokens strictly.

---

## 8. Decision Routing

When building:

* UI styling → `figma_tokens_import.md`
* Layout → `figma_structure.md`
* UX behavior → `master-agent.md`
* Feature logic → feature-specific `agent.md`

---

## 9. Anti-Patterns (Strictly Avoid)

* ❌ Using red for warnings
* ❌ Multiple primary CTAs
* ❌ Dense UI / low whitespace
* ❌ Random spacing values
* ❌ Overuse of shadows
* ❌ Dashboard screenshots in marketing hero
* ❌ Inconsistent table / header / footer systems

---

## 10. Output Expectations

Every output must feel:

* Calm
* Structured
* High-trust
* Minimal but complete

If unsure → simplify, not add.

---

## 11. Final Enforcement Rule

When multiple interpretations are possible:

→ Choose the version that feels closest to **Stripe / Wealthsimple**

Not louder. Not trendier.
**Calmer, clearer, more precise.**
