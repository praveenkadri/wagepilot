---
applyTo: "**/api/**, **/server/**, **/services/**"
---

# Backend Instructions

## Core Rules
- ALL endpoints must enforce `companyId`
- Never return unscoped data

## Security
- Validate user → company relationship
- Reject cross-company access

## API Design
- REST or RPC consistency
- Predictable naming:
  - getPayrollRuns
  - createEmployee
  - updateCompanySettings

## Data Integrity
- Use transactions for payroll runs
- Log critical actions

## Error Handling
- Return structured errors
- Avoid silent failures

## Avoid
- Business logic inside route handlers
- Mixing validation + DB logic