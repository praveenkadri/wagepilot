---
applyTo: "**/api/**, **/server/**, **/services/**"
---

# Backend Instructions

## Core rules
- All endpoints and service functions must enforce `companyId`
- Never return unscoped data
- Validate the user-to-company relationship before access

## Security
- Reject cross-company access
- Log critical payroll and settings actions
- Use transactions for payroll runs and related write operations

## API design
- Keep REST or RPC naming consistent
- Prefer predictable names like:
  - `getPayrollRuns`
  - `createEmployee`
  - `updateCompanySettings`

## Data integrity
- Preserve auditability for payroll submission and status changes
- Store explicit status transitions where important
- Avoid silent mutation side effects

## Error handling
- Return structured errors
- Separate validation, authorization, and processing failures clearly
- Use safe failure messaging without leaking cross-company data

## Avoid
- Business logic inside route handlers
- Mixing validation and DB logic in the same layer
- Implicit company scoping
