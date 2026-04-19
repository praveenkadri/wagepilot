# Run Payroll Flow Rules

## Scope
These rules apply to the full Run Payroll flow:
- Step 1: Pay Period
- Step 2: Pay Details
- Step 3: Review
- Step 4: Submitted / Success

## Product goal
Run Payroll should feel like a premium, guided fintech workflow.
The experience should feel calm, controlled, and trustworthy.

## Global flow rules
- All payroll steps must use one consistent design system.
- Step 2 is the benchmark for visual quality.
- Step 1 and Step 3 must match Step 2 in typography, spacing, label treatment, and surface quality.
- One dominant CTA per screen.
- Prefer whitespace over borders.
- Avoid heavy dashboard/card stacking.

## Stepper behavior
- Completed steps are clickable.
- Current step is active and not clickable.
- Future steps are disabled and not clickable.
- Never allow forward skipping.
- Backward navigation only.

## Step 1 — Pay Period
- Keep the page light and simple.
- Avoid making it feel like a heavy enterprise form.
- Helper content should stay secondary.
- Footer should feel light and controlled.

## Step 2 — Pay Details
- This is the most important screen in the flow.
- Main content on the left, right rail on the right.
- Right rail hierarchy:
  1. Payroll summary
  2. Warnings / blockers
  3. Trust / support
- Employee table is an overview surface, not a full editing form.
- Detailed editing must happen in a right-side drawer.
- Do not use inline expanded row forms.
- Table should feel like a ledger, not a form.

## Step 3 — Review
- This page must feel calmer and more final than Step 2.
- Payroll overview is the strongest surface.
- Employee payment review is a secondary ledger surface.
- Review table must be a real desktop 4-column ledger:
  - Employee
  - Gross
  - Deductions
  - Net
- Numeric values must be right-aligned and use tabular numerals.
- Net values should be the strongest values in the table.
- Remittance / funding / confirmation content should stay flatter and quieter than the overview card.

## Surfaces
- Use soft surfaces, not heavy cards.
- Use radius 20–24 for major surfaces.
- Use very soft borders.
- Prefer flat or near-flat surfaces over visible shadow unless hierarchy needs gentle lift.

## Typography
- Keep page title, section titles, helper labels, and numeric emphasis consistent across all payroll steps.
- Uppercase helper labels should be subtle, tracked, and muted.
- Important numbers should use tighter tracking and stronger contrast.
- Do not let Step 3 typography drift from Step 2.

## Footer
- Sticky footer required on all main payroll steps.
- Height around 72px.
- Should feel like a floating action layer, not a heavy bar.
- Back and Save draft are quiet.
- Primary CTA is clearly dominant.

## Priority
Polish, consistency, and spacing quality are more important than adding extra UI complexity.