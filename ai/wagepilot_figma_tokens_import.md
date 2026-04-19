# Wagepilot Figma Token Import Structure

This file is designed to be added to the Wagepilot project knowledge base and used as the canonical token reference for Figma setup, AI-assisted design generation, and UI consistency.

It extends the existing Wagepilot foundations for color, typography, spacing, radius, shadows, and naming conventions. The goal is to keep Wagepilot calm, premium, operational, and fintech-trustworthy.

---

## 1. Core Principles

Use these rules across every page and component:

1. **Bronze is for brand, primary action, and calm attention**
2. **Red is reserved for true failure only**
3. **Most issues should use Attention tokens, not Error tokens**
4. **Neutrals should carry most of the interface**
5. **Whitespace should do more work than borders**
6. **One dominant action per screen**

---

## 2. Figma Token Grouping

Create the following top-level token groups in Figma:

- `Color`
- `Type`
- `Space`
- `Radius`
- `Shadow`
- `Motion`
- `Semantic`
- `Component`

Recommended naming style:

- `Color/Brand/Bronze/500`
- `Color/Neutral/200`
- `Type/Heading/H2`
- `Space/4`
- `Radius/Lg`
- `Shadow/Soft`
- `Semantic/State/Attention/Bg`
- `Component/Button/Primary/Bg`

---

## 3. Primitive Color Tokens

## 3.1 Brand

```text
Color/Brand/Bronze/25   #FCF8F5
Color/Brand/Bronze/50   #F7EFE8
Color/Brand/Bronze/100  #EADFD6
Color/Brand/Bronze/200  #D9C3B2
Color/Brand/Bronze/300  #C5A48C
Color/Brand/Bronze/400  #A97855
Color/Brand/Bronze/500  #8C5A3C
Color/Brand/Bronze/600  #7A4E33
Color/Brand/Bronze/700  #683F29
Color/Brand/Bronze/800  #55321F
Color/Brand/Bronze/900  #3E2315
```

## 3.2 Neutral

```text
Color/Neutral/0     #FFFFFF
Color/Neutral/25    #FCFBFA
Color/Neutral/50    #FAF7F4
Color/Neutral/100   #F4EFEB
Color/Neutral/200   #E8DFD8
Color/Neutral/300   #D9CEC5
Color/Neutral/400   #B7AAA0
Color/Neutral/500   #94877E
Color/Neutral/600   #6B6B6B
Color/Neutral/700   #4B4743
Color/Neutral/800   #2E2B28
Color/Neutral/900   #1F1F1F
```

## 3.3 Success

```text
Color/Success/25    #F4FAF5
Color/Success/50    #EAF6EC
Color/Success/100   #D6EEDA
Color/Success/200   #B2DEC0
Color/Success/300   #84C69A
Color/Success/400   #58AB74
Color/Success/500   #2E7D32
Color/Success/600   #25672A
Color/Success/700   #1E5222
```

## 3.4 Attention

Use this for review states, missing details, pending fixes, payroll exceptions, and non-critical items needing attention.

```text
Color/Attention/25   #FDF8F3
Color/Attention/50   #FAF0E6
Color/Attention/100  #F3E0CD
Color/Attention/200  #E8C7A5
Color/Attention/300  #D9A874
Color/Attention/400  #C38746
Color/Attention/500  #A96A2F
Color/Attention/600  #875323
Color/Attention/700  #664019
```

## 3.5 Error

Use only for true failures: failed payroll, failed submission, destructive warnings, unsafe outcomes.

```text
Color/Error/25     #FDF5F5
Color/Error/50     #FAEAEA
Color/Error/100    #F4D6D6
Color/Error/200    #E8B4B4
Color/Error/300    #D88989
Color/Error/400    #C95E5E
Color/Error/500    #C62828
Color/Error/600    #A62020
Color/Error/700    #831919
```

## 3.6 Info

Use for pending confirmation, processor states, and non-critical informational status.

```text
Color/Info/25      #F5F8FC
Color/Info/50      #ECF3FB
Color/Info/100     #D8E7F8
Color/Info/200     #B9D3F1
Color/Info/300     #89B4E5
Color/Info/400     #5C95D7
Color/Info/500     #3F7FC4
Color/Info/600     #3367A1
Color/Info/700     #28507D
```

---

## 4. Semantic Color Tokens

Use semantic tokens in design work instead of raw primitive values whenever possible.

```text
Semantic/Bg/App                    Color/Neutral/50
Semantic/Bg/Surface                Color/Neutral/0
Semantic/Bg/SurfaceSubtle          Color/Neutral/25
Semantic/Bg/SurfaceTint            Color/Brand/Bronze/25

Semantic/Text/Primary              Color/Neutral/900
Semantic/Text/Secondary            Color/Neutral/600
Semantic/Text/Muted                Color/Neutral/500
Semantic/Text/OnBrand              Color/Neutral/0

Semantic/Border/Default            Color/Neutral/200
Semantic/Border/Subtle             Color/Neutral/100
Semantic/Border/Strong             Color/Neutral/300

Semantic/Action/Primary/Bg         Color/Brand/Bronze/500
Semantic/Action/Primary/Hover      Color/Brand/Bronze/600
Semantic/Action/Primary/Text       Color/Neutral/0

Semantic/Action/Secondary/Bg       Color/Neutral/0
Semantic/Action/Secondary/Text     Color/Neutral/900
Semantic/Action/Secondary/Border   Color/Neutral/200

Semantic/State/Success/Bg          Color/Success/50
Semantic/State/Success/Border      Color/Success/200
Semantic/State/Success/Text        Color/Success/600

Semantic/State/Attention/Bg        Color/Attention/50
Semantic/State/Attention/Border    Color/Attention/200
Semantic/State/Attention/Text      Color/Attention/600

Semantic/State/Error/Bg            Color/Error/50
Semantic/State/Error/Border        Color/Error/200
Semantic/State/Error/Text          Color/Error/600

Semantic/State/Info/Bg             Color/Info/50
Semantic/State/Info/Border         Color/Info/200
Semantic/State/Info/Text           Color/Info/600
```

---

## 5. Typography Tokens

```text
Type/Display/Hero      Inter 56 / 600 / -2%
Type/Heading/H1        Inter 48 / 600 / -2%
Type/Heading/H2        Inter 36 / 600 / -1%
Type/Heading/H3        Inter 24 / 500 / -1%

Type/Title/Page        Inter 20 / 600 / -1%
Type/Title/Section     Inter 18 / 600 / -1%
Type/Title/Card        Inter 16 / 600 / -1%

Type/Body/Large        Inter 18 / 400 / 150%
Type/Body/Default      Inter 16 / 400 / 155%
Type/Body/Small        Inter 14 / 400 / 150%

Type/Label/Default     Inter 12 / 600 / 8%
Type/Label/SmallCaps   Inter 13 / 600 / 8%

Type/Data/Large        Inter 18 / 600 / -1%
Type/Data/Default      Inter 16 / 600 / -1%
Type/Data/Small        Inter 14 / 600 / 0%
```

Guidance:

- Use `Type/Data/*` for money, counts, dates, and confirmation values.
- Use `Type/Label/*` for eyebrow text, table headers, and filter labels.
- Use `Type/Title/Section` for card headers and page sub-sections.

---

## 6. Spacing Tokens

```text
Space/0   0
Space/1   4
Space/2   8
Space/3   12
Space/4   16
Space/6   24
Space/8   32
Space/10  40
Space/12  48
Space/16  64
Space/20  80
Space/24  96
Space/30  120
Space/35  140
```

Usage guidance:

- Section gap: `Space/8` to `Space/10`
- Card padding: `Space/6` or `Space/8`
- Internal card gap: `Space/4`
- Table row density: `Space/3` to `Space/4`
- Form layout gap: `Space/4`

---

## 7. Radius Tokens

```text
Radius/Sm    10
Radius/Md    12
Radius/Lg    16
Radius/Xl    20
Radius/2xl   24
Radius/Full  999
```

Use:

- Inputs and buttons: `Radius/Md`
- Standard cards: `Radius/Lg`
- Hero/major surfaces: `Radius/Xl`
- Badges: `Radius/Full` or a slightly reduced rounded value when you want less pill feel

---

## 8. Shadow Tokens

```text
Shadow/None    none
Shadow/Soft    0 4px 12px rgba(0,0,0,0.04)
Shadow/Medium  0 8px 24px rgba(0,0,0,0.06)
Shadow/Hero    0 18px 40px rgba(0,0,0,0.08)
```

Guidance:

- Prefer border + whitespace over shadow in app surfaces
- Use `Shadow/Soft` sparingly
- Reserve `Shadow/Hero` for rare major surfaces only

---

## 9. Motion Tokens

```text
Motion/Duration/Fast      160ms
Motion/Duration/Default   220ms
Motion/Duration/Slow      320ms

Motion/Easing/Standard    ease-out
Motion/Easing/Refined     cubic-bezier(0.22, 1, 0.36, 1)

Motion/Translate/Xs       2px
Motion/Translate/Sm       4px
Motion/Translate/Md       6px
```

Guidance:

- Use fade + slight rise
- No bounce, no flashy motion, no playful easing
- Hover movement should stay within 1–2px for premium calmness

---

## 10. Component Token Structure

## 10.1 Buttons

```text
Component/Button/Primary/Bg         Semantic/Action/Primary/Bg
Component/Button/Primary/Hover      Semantic/Action/Primary/Hover
Component/Button/Primary/Text       Semantic/Text/OnBrand

Component/Button/Secondary/Bg       Semantic/Bg/Surface
Component/Button/Secondary/Text     Semantic/Text/Primary
Component/Button/Secondary/Border   Semantic/Border/Default

Component/Button/Ghost/Text         Semantic/Text/Primary
Component/Button/Ghost/HoverBg      Color/Neutral/25
```

## 10.2 Inputs

```text
Component/Input/Bg                  Semantic/Bg/Surface
Component/Input/Border              Semantic/Border/Default
Component/Input/BorderFocus         Color/Brand/Bronze/300
Component/Input/Text                Semantic/Text/Primary
Component/Input/Placeholder         Semantic/Text/Muted
Component/Input/Label               Semantic/Text/Muted
```

## 10.3 Cards

```text
Component/Card/Bg                   Semantic/Bg/Surface
Component/Card/Border               Semantic/Border/Default
Component/Card/Shadow               Shadow/Soft
Component/Card/Title                Semantic/Text/Primary
Component/Card/Body                 Semantic/Text/Secondary
```

## 10.4 Table

```text
Component/Table/HeaderText          Semantic/Text/Muted
Component/Table/RowText             Semantic/Text/Primary
Component/Table/RowBorder           Semantic/Border/Subtle
Component/Table/RowHover            Color/Neutral/25
Component/Table/RowAttention        Semantic/State/Attention/Bg
```

## 10.5 Badges

```text
Component/Badge/Success/Bg          Semantic/State/Success/Bg
Component/Badge/Success/Border      Semantic/State/Success/Border
Component/Badge/Success/Text        Semantic/State/Success/Text

Component/Badge/Attention/Bg        Semantic/State/Attention/Bg
Component/Badge/Attention/Border    Semantic/State/Attention/Border
Component/Badge/Attention/Text      Semantic/State/Attention/Text

Component/Badge/Info/Bg             Semantic/State/Info/Bg
Component/Badge/Info/Border         Semantic/State/Info/Border
Component/Badge/Info/Text           Semantic/State/Info/Text

Component/Badge/Error/Bg            Semantic/State/Error/Bg
Component/Badge/Error/Border        Semantic/State/Error/Border
Component/Badge/Error/Text          Semantic/State/Error/Text
```

## 10.6 Alerts

```text
Component/Alert/Attention/Bg        Semantic/State/Attention/Bg
Component/Alert/Attention/Border    Semantic/State/Attention/Border
Component/Alert/Attention/Text      Semantic/Text/Primary

Component/Alert/Info/Bg             Semantic/State/Info/Bg
Component/Alert/Info/Border         Semantic/State/Info/Border
Component/Alert/Info/Text           Semantic/Text/Primary

Component/Alert/Error/Bg            Semantic/State/Error/Bg
Component/Alert/Error/Border        Semantic/State/Error/Border
Component/Alert/Error/Text          Semantic/Text/Primary
```

Note: For premium fintech tone, keep alert titles and body text primarily in default text colors. Use state color mostly for background, border, icon, and subtle emphasis.

---

## 11. State Usage Rules

## 11.1 Use Attention, not Error, for:

- missing employee tax details
- missing bank details
- hours mismatch
- payroll review items
- rows requiring manual review
- non-critical pre-submit issues

## 11.2 Use Error only for:

- failed payroll
- failed submission
- destructive confirmation
- unrecoverable or unsafe states
- uncertain submission requiring caution

## 11.3 Use Info for:

- pending confirmation
- report generation in progress
- processor waiting states
- informational payroll status

## 11.4 Use Success for:

- processed payroll badges
- confirmed record states
- completed status labels

---

## 12. Dashboard-Specific Mapping

```text
Dashboard/CurrentPayroll/Draft        Semantic/Bg/Surface
Dashboard/NeedsReview/CardBg          Semantic/State/Attention/Bg
Dashboard/NeedsReview/CardBorder      Semantic/State/Attention/Border
Dashboard/NeedsReview/Number          Semantic/State/Attention/Text

Dashboard/AlertBar/Bg                 Semantic/State/Attention/Bg
Dashboard/AlertBar/Border             Semantic/State/Attention/Border
Dashboard/AlertBar/Icon               Semantic/State/Attention/Text

Dashboard/Table/ReviewRow             Semantic/State/Attention/Bg
Dashboard/Table/ReviewBadge           Component/Badge/Attention/*
Dashboard/Table/ReadyBadge            Component/Badge/Success/*
```

---

## 13. Payroll History Mapping

```text
History/Status/Processed              Component/Badge/Success/*
History/Status/Pending                Component/Badge/Info/*
History/Status/Failed                 Component/Badge/Error/*
```

---

## 14. Payroll Detail Mapping

```text
Detail/Note/ExcludedEmployees         Semantic/State/Attention/Bg
Detail/Note/ExcludedText              Semantic/Text/Primary
Detail/SystemEvent/Default            Semantic/Text/Secondary
```

---

## 15. Figma Setup Instructions

In Figma Variables or Tokens Studio, create collections in this order:

1. **Primitive**
   - Brand
   - Neutral
   - Success
   - Attention
   - Error
   - Info

2. **Semantic**
   - Background
   - Text
   - Border
   - Action
   - State

3. **Foundation**
   - Type
   - Space
   - Radius
   - Shadow
   - Motion

4. **Component**
   - Button
   - Input
   - Card
   - Table
   - Badge
   - Alert

Recommended practice:

- Designers use `Semantic/*` for page design
- Engineers map code to `Semantic/*`
- `Primitive/*` stays stable and should rarely change
- `Component/*` references semantic tokens instead of raw primitives

---

## 16. AI Guidance Block

Use this block in AI project context to keep output consistent:

```text
Wagepilot uses a calm premium fintech design system.

Rules:
- Bronze is used for brand, primary actions, and calm attention.
- Red is reserved only for true failures.
- Most review and issue states should use Attention tokens, not Error tokens.
- Neutrals carry most of the UI.
- Use whitespace over borders.
- Keep one dominant action per screen.
- Prefer factual, operational tone over celebratory or marketing language.

When generating UI:
- Use Semantic tokens first
- Use Component tokens for repeated UI patterns
- Keep hierarchy calm and structured
- Avoid loud warning banners unless the state is truly critical
```

---

## 17. Final Rules to Preserve Brand Quality

Use these 3 lines as the permanent visual rule set:

```text
Red = failure only
Bronze = brand + calm attention
Neutrals = 80% of the interface
```

