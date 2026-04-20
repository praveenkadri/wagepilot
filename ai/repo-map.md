# Repo Map

## Goal
Create a predictable place for every kind of code and avoid duplicate structure.

## Recommended placement
- `app/` → routes, layouts, page-level composition
- `components/` → shared and cross-feature presentation components
- `components/ui/` → low-level design-system primitives
- `features/` → feature-specific logic, composed UI, hooks, actions, schemas
- `lib/` → utilities, helpers, formatting, shared pure functions
- `types/` → shared type declarations when not colocated with a feature
- `public/` or `assets/` → static brand assets, icons, favicons, social images
- `config/` → navigation, constants, route metadata, structured config
- `ai/` → canonical AI instructions and operating rules

## Placement rules
- Shared primitive UI should not live inside feature folders.
- Feature-specific code should not leak into global shared folders unless it is genuinely reusable.
- Keep route-specific composition close to the route.
- Keep pure business helpers outside UI files.

## Naming patterns
- route files should reflect route purpose
- component names should match exported component names
- avoid duplicate folders that represent the same concept under different names

## Asset guidance
- keep brand assets organized by purpose
- use stable filenames once referenced in metadata or manifests
- remove outdated unused assets when the new system is adopted
