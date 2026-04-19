# Conflict Report and Resolution

## Conflicts found

### 1. Payroll flow length
- Older files implied `Step 1 -> Step 3 -> Success`
- Payroll feature file required `Step 1 -> Step 4 (Confirm)`

### Resolution
Canonical flow is now:
1. Select employees
2. Enter pay
3. Review
4. Confirm / submit
5. Success state

### 2. Layout width ambiguity
- Some files said `Max width: 1200px`
- Design structure used `1440px` app and marketing frames

### Resolution
- 1440px = desktop frame target
- 1200px = content container max-width for marketing or central content areas
- App shell remains 1440px with fluid content

### 3. Brand naming conflict
- Legacy system uses `Wagepilot`
- New brand work uses `Nuvra`

### Resolution
- Nuvra = visible customer-facing brand
- Wagepilot = internal codename only when needed for repo/docs

### 4. Color intent ambiguity
- Some files said use brand color only for actions
- Newer token system also uses bronze for calm attention

### Resolution
- Bronze = brand, primary action, and calm attention
- Red = true failure only
- Most review states use Attention, not Error

## Result
The cleaned folder makes `README.md` and `master-agent.md` the top-level canonical sources so lower-level docs no longer drift.
