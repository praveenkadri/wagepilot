---
applyTo: "**/types/**, **/models/**, **/lib/**"
---

# Data & Models Instructions

## Core rule
Every business entity must include:
- `companyId`

## Required models
- Company
- Employee
- PayrollRun
- PayItem
- Document

## TypeScript rules
- No `any`
- Use strict typing
- Prefer explicit interfaces or type aliases
- Keep shared types canonical and avoid duplicates

## Relationships
- Employee -> companyId
- PayrollRun -> companyId
- PayItem -> payrollRunId
- Document -> companyId

## Modeling guidance
- Make status fields explicit
- Prefer typed enums or controlled unions for payroll state
- Keep display-only derived values out of persistence models when possible

## Avoid
- Implicit relationships
- Unscoped queries
- Duplicate types
