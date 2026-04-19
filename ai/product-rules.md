# Product Rules

## Core rules
- One primary CTA per screen
- Always show active company in the app shell
- Never mix company data
- Break risky workflows into explicit steps

## Language rules
- Use simple language only
- No jargon unless the audience clearly expects it
- Explain sensitive data collection in plain English
- Prefer operational clarity over marketing flourish in the app

## Data rules
- Every business entity must include `companyId`
- Payroll, employees, documents, settings, and reports must be company-scoped
- Never display or mutate records outside the active company context

## Workflow rules
- Break complex flows into steps
- Avoid overwhelming forms
- Show progress clearly
- Use review states before irreversible actions
- Always provide a clear final confirmation for payroll submission

## Status color rules
- Use Attention for missing details, review items, mismatches, and non-critical blockers
- Use Error only for true failures, destructive confirmation, or unsafe outcomes
- Use Info for pending or in-progress states
- Use Success for completed and confirmed states

## Brand rule
- Customer-facing product brand is **Nuvra**
- Legacy internal references to Wagepilot may remain in repo/docs only
