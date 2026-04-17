---
applyTo: "**/features/payroll/**"
---

# Payroll Feature Instructions

## Purpose
All payroll-related code must be safe, explicit, and multi-company aware.

## Critical Rules
- ALWAYS require `companyId`
- NEVER process payroll without explicit company context
- Payroll flows must be step-based:
  - Step 1: Select employees
  - Step 2: Enter pay
  - Step 3: Review
  - Step 4: Confirm

## UX Rules
- Show summary before final submission
- Prevent accidental payroll runs
- Use clear labels (no jargon)

## Data Rules
- Employee data must be filtered by `companyId`
- Payroll runs must store:
  - companyId
  - createdBy
  - timestamp
  - status

## Code Expectations
- Use typed models (PayrollRun, PayItem, Employee)
- Keep logic separate from UI
- Prefer hooks/services for calculations

## Avoid
- Hidden calculations in UI components
- Implicit assumptions about employee data
- Bulk operations without confirmation