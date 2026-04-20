# Testing Rules

## Goal
Protect trust-critical workflows, especially payroll, company scoping, and data integrity.

## What must be tested
- payroll calculations and totals
- payroll step transitions and confirmation behavior
- multi-company scoping with `companyId`
- destructive and submission flows
- empty, loading, success, error, and attention states
- auth and company-switching boundaries where relevant

## Recommended layers
- Unit tests for formatting, calculations, validation, and pure helpers
- Integration tests for feature workflows and state transitions
- UI smoke tests for key pages and critical interactions

## Payroll-specific expectations
- Review totals must match submitted totals
- Success state must reflect actual completion, not optimistic assumption
- Validation must prevent incomplete or unsafe submission
- Confirmation step must be explicit

## Multi-company expectations
- No cross-company data leakage
- Queries, mutations, and cached state must stay scoped
- Switching company context must update visible context and underlying data safely

## UI state coverage
Every core page should account for:
- empty
- loading
- partial data
- attention/review
- failure
- success

## Shipping bar
A change is not complete if it only looks correct.
Critical logic and trust-sensitive paths must also be verified through tests or documented manual checks.
