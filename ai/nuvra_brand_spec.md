# Nuvra Brand System (Canonical Spec)

## Brand naming
- Visible customer-facing brand: **Nuvra**
- Internal legacy codename may remain Wagepilot in repo/docs
- When generating UI, logo usage, auth screens, or marketing pages, use **Nuvra**

## Core identity

### Primary mark
- App icon: N + bronze squircle
- Wordmark: N▪uvra
- Symbol: ▪ (squircle)

## Design principles
- Bronze = brand + action + calm attention
- Neutrals = most of the UI
- Red = failure only
- No gradients, no heavy shadows
- Geometry over decoration
- One dominant focal point

## Icon specification

### Grid
- Base: 128x128
- Padding: 16–20%

### Stroke
- Width: 12px
- Linecap: round
- Linejoin: miter with subtle precision

### Accent shape (squircle)
- Width: ~14px
- Height: ~16–18px
- Radius: soft, not fully rounded
- Position: top-right, optically aligned

### Colors
- N: Neutral/700 (#4B4743)
- Accent: Bronze/500 (#8C5A3C)

## Wordmark
Text: N▪uvra

### Typography
- Font: Inter
- Weight: 500–600
- Tracking: -1% to -2%

### Spacing rules
- Tight: N▪
- Relaxed: ▪u
- Normal: uvra

## Variants

### Primary
- N + squircle

### Mono
- Single-color version

### Micro
- Squircle only

## Dark mode
- Background: Neutral/900
- N: Neutral/100
- Accent: Bronze/400

## Export sizes
### iOS
1024, 180, 120, 87

### Android
512, 192, 144

### Web
64, 32, 16

## Figma setup
Create components:
- Brand/Icon/Primary
- Brand/Icon/Mono
- Brand/Icon/Tile
- Brand/Wordmark/Light
- Brand/Wordmark/Dark
- Brand/Symbol

## Usage rules
DO:
- Use whitespace generously
- Keep bronze minimal
- Maintain proportions

DON'T:
- Stretch icon
- Change colors
- Add effects

## Permanent rule
Red = failure only  
Bronze = identity + calm attention  
Neutrals = system
