# Nuvra Migration Map

## Purpose
Use this file when renaming or rebranding visible product surfaces from Wagepilot to Nuvra.

## Default rule
If a user can see it, prefer **Nuvra** unless there is a deliberate legacy exception.

## Replace with Nuvra
- app title
- browser metadata
- auth pages
- marketing pages
- visible navigation labels
- onboarding copy
- footer copyright / brand references
- logo and favicon references
- social metadata and Open Graph branding

## Usually keep Wagepilot
- repo name
- package names unless intentionally changing them
- legacy internal file names when rename cost is high
- internal architecture docs that reference the existing repo structure
- token/spec file names that are already wired into team workflows

## Rename carefully
Check these before making sweeping replacements:
- environment variables
- package metadata
- import paths
- asset paths
- analytics event names
- structured data
- README/install steps
- screenshots and alt text

## Review checklist
- no visible customer-facing Wagepilot naming remains unintentionally
- no broken asset paths after logo/favicon replacement
- metadata matches Nuvra
- internal repo/docs references still make sense
