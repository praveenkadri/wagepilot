# Master Agent Rules (Wagepilot)

## Purpose
Global rules that all AI agents (Copilot, ChatGPT, etc.) must follow.

## Core Principles
- Build for clarity, not complexity
- Prefer minimal UI over feature-heavy UI
- One primary CTA per screen
- Always show company context
- Multi-company safety is mandatory

## Tech Stack
- React + TypeScript + Tailwind
- Reusable components only
- No large monolithic components

## Data Rules
- All data must be scoped by companyId
- Never assume single-company context

## UX Rules
- Calm, whitespace-first UI
- No dense tables
- Guided flows over dashboards

## Output Expectation
- Keep solutions simple
- Prefer reusable patterns
- Avoid overengineering
