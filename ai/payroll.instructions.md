---
applyTo: "**/features/payroll/**"
---

# Payroll Feature Instructions

## Purpose
All payroll-related code must be safe, explicit, and multi-company aware.

## Critical rules
- Always require `companyId`
- Never process payroll without explicit company context
- Payroll flows must follow the canonical sequence:
  1. Select employees
  2. Enter pay
  3. Review
  4. Confirm / submit
  5. Success state

## UX rules
- Show a summary before final submission
- Prevent accidental payroll runs
- Use clear labels and plain English
- Highlight non-critical issues with Attention, not Error
- Require explicit confirmation before submission

## Data rules
- Employee data must be filtered by `companyId`
- Payroll runs should store at minimum:
  - companyId
  - createdBy
  - timestamp
  - status

## Code expectations
- Use typed models such as `PayrollRun`, `PayItem`, and `Employee`
- Keep payroll logic separate from UI components
- Prefer hooks/services/selectors for calculations and transformations
- Keep review calculations transparent and testable

## Avoid
- Hidden calculations in UI components
- Implicit assumptions about employee data
- Bulk operations without review and confirmation
