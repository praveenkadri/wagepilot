# Wagepilot Figma File Structure (Auto Layout Ready)

## File Name
Wagepilot Design System + Product UI

## Page Structure

### 1. Foundations
Store all base tokens and references here.

Frames to create:
- Color / Brand
- Color / Functional
- Typography
- Spacing
- Radius + Shadows
- Grid + Breakpoints
- Iconography
- Motion Principles

#### Color tokens
- Brand / Bronze / 500 — `#8C5A3C`
- Brand / Bronze / 600 — `#7A4E33`
- Brand / Bronze / 100 — `#EADFD6`

- Neutral / Background — `#FAF7F4`
- Neutral / Surface — `#FFFFFF`
- Neutral / Border — `#E8DFD8`
- Neutral / Text / Primary — `#1F1F1F`
- Neutral / Text / Secondary — `#6B6B6B`
- Neutral / Text / Muted — `#9A9A9A`

- Functional / Success — `#2E7D32`
- Functional / Warning — `#C17C2E`
- Functional / Error — `#C62828`

#### Typography styles
- Display / Hero — Inter 56 / 600 / -2%
- Heading / H1 — Inter 48 / 600 / -2%
- Heading / H2 — Inter 36 / 600 / -1%
- Heading / H3 — Inter 24 / 500 / -1%
- Body / Large — Inter 18 / 400 / 150%
- Body / Default — Inter 16 / 400 / 155%
- Body / Small — Inter 14 / 400 / 150%
- Label / Small Caps — Inter 13 / 600 / 8%

#### Spacing scale
Use 8px base unit:
- 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120, 140

#### Radius
- 10
- 12
- 16
- 20
- 24

#### Shadows
- Shadow / Soft: `0 4px 12px rgba(0,0,0,0.04)`
- Shadow / Medium: `0 8px 24px rgba(0,0,0,0.06)`
- Shadow / Hero: `0 18px 40px rgba(0,0,0,0.08)`

### 2. Components
Every component should be built with Auto Layout and variants.

Create sections:
- Buttons
- Inputs
- Pills + Tags
- Cards
- Nav
- Tables
- Empty States
- Modals
- Upload Blocks
- Stats
- Trust Rows

#### Button component
Component name:
`Button / [Type] / [Size] / [State]`

Variants:
- Type: Primary, Secondary, Ghost
- Size: md, lg
- State: default, hover, disabled

Auto layout:
- Horizontal
- Hug contents
- Gap 8
- Padding:
  - md: 14 vertical / 20 horizontal
  - lg: 16 vertical / 24 horizontal

Styles:
- Primary: bronze fill, white text, radius 12, soft shadow
- Secondary: champagne fill, dark text, border 1 neutral border
- Ghost: transparent, no border, dark text

#### Input component
Component name:
`Input / [Type] / [State]`

Variants:
- Type: text, email, password, select, upload
- State: default, focus, error, success, disabled

Auto layout:
- Vertical container
- Label
- Field
- Helper text

Field specs:
- Height 48
- Radius 12
- Border 1 neutral border
- Padding 14 x 16

#### Card component
Component name:
`Card / [Type]`

Variants:
- default
- hero-floating
- trust
- pricing
- metric
- feature

Base specs:
- Auto layout vertical
- Padding 24 or 32
- Gap 16
- Radius 16
- Fill white
- Shadow soft

### 3. Marketing
Create desktop frames first at 1440px width.
Use 12-column grid:
- margin 80
- gutter 24

Frames:
- Homepage / V1
- Pricing / V1
- Login / V1
- Signup / V1
- Auth / 2-step onboarding

#### Homepage structure
- Header
- Hero
- Multi-company differentiator
- How it works
- Social proof
- Pricing teaser
- Final CTA
- Footer

Hero rules:
- Left aligned copy block
- Right side only abstract floating fragment
- No full dashboard screenshot
- Max text width ~560px

#### Pricing structure
- Headline
- 3 pricing cards
- comparison table
- trust strip
- final CTA

#### Login structure
- Centered auth card
- Brand lockup above
- trust chips below
- optional Google secondary

#### Signup structure
- 2-step flow
- Step 1: account setup
- Step 2: payroll workspace setup

### 4. App
Frames:
- Dashboard / First visit
- Dashboard / Default
- Run Payroll / Step 1
- Run Payroll / Step 2
- Run Payroll / Review
- Employees
- Documents
- Settings
- Company Switcher

Grid:
- 1440 wide
- Sidebar 240
- Main content fluid
- Right utility rail optional

#### App principles
- One dominant action per screen
- Sidebar minimal
- Top bar light
- Use cards sparingly
- Prefer whitespace over borders

### 5. Flows
Create prototype-ready frames:
- Auth flow
- Onboarding flow
- First payroll flow
- Add company flow
- Switch company flow

## Auto Layout Rules

### Page sections
- Main wrapper: vertical auto layout
- Section gap: 96 to 120
- Alignment: center
- Content width: 1200 max

### Content blocks
- Hero content block gap: 24
- Card stack gap: 16
- Pricing card gap: 24
- Form stack gap: 16

### Layout widths
- Max content width: 1200
- Text containers: 520 to 600
- Auth card: 440 to 520
- Pricing cards: equal widths

## Naming conventions
Use slash naming everywhere:
- `Color/Brand/Bronze/500`
- `Type/H1`
- `Shadow/Soft`
- `Button/Primary/LG/Default`
- `Input/Text/Focus`
- `Card/Pricing`
- `Nav/Header/Desktop`

## Build order in Figma
1. Foundations
2. Buttons + inputs
3. Cards + nav
4. Homepage
5. Pricing
6. Auth
7. App screens
8. Flows + prototype links

## Quality checklist
- Is there only one dominant CTA?
- Is the hero missing unnecessary badges and bullets?
- Is whitespace generous enough?
- Is bronze used only for brand/actions?
- Is the page readable in 5 seconds?
- Does the page feel calmer after removing one extra element?
