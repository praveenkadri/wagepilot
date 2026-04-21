## Navigation System

### Sidebar (Primary Navigation)

The sidebar follows an **icon-first, collapsed-by-default pattern**.

#### Default State
- narrow width (~72–84px)
- icons only
- minimal visual weight

#### Expanded State
- triggered by click or toggle
- labels appear beside icons
- smooth width + opacity transition

#### Collapse Behavior
- clicking outside collapses
- toggle collapses

#### Visual Style
- no heavy borders
- soft active state
- no background blocks
- consistent spacing between icons

#### Layout
- logo at top
- primary nav in middle
- utilities (settings/account) at bottom

---

### Top Context (Company / Workspace)

Company context lives in the **top bar**, not sidebar.

#### Includes
- current company name
- dropdown selector
- minimal supporting info

#### Rules
- always visible in header
- no duplication in sidebar
- clean, compact presentation

---

### Dashboard Layout Model

Dashboard follows an **accounts-style layout**:

#### Main Area
- list of companies (primary focus)
- each company displayed as:
  - card OR structured row
  - clear hierarchy
  - key payroll data

#### Right Panel
- selected company details
- summary metrics
- activity
- quick actions

#### Behavior
- selecting a company updates right panel
- main area remains dominant

---

## Activity Differentiation

Activity rows may use subtle category differentiation.

Rules:
- payroll activity: soft warm-neutral tint
- invoice activity: white / soft neutral
- keep differentiation subtle
- never use loud fills or strong semantic colors for routine activity

## Typography Scale

Wagepilot prioritizes readability.

- Base font size must be larger than typical admin dashboards
- Table content must be easily scannable
- Avoid small, dense text
- Design for clarity for older users

Do NOT:
- use compact admin-style typography
- shrink text to fit more content

Do:
- increase readability
- allow breathing space

### Motion

Sidebar animation:
- width transition
- label opacity fade
- slight text translate
- 180–220ms duration
- ease-out

Avoid:
- bounce
- spring-heavy motion
- flashy transitions