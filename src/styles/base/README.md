# Base Layer

Global resets, defaults, and foundational styles.

## Files

### `_reset.scss`
Modern CSS reset (Josh Comeau-inspired):
- `box-sizing: border-box` on all elements
- `text-size-adjust: none` for predictable text scaling
- `min-height: 100vh` on body
- Media defaults (`max-width: 100%`, `display: block`)
- Form element `font: inherit`
- Typography `overflow-wrap: break-word`
- List `list-style: none` with `ul[role='list']` selector
- `a:not([class])` gets `currentColor` + skip-ink
- Button reset (transparent, no border, pointer)
- Table/fieldset/legend/summary resets

### `_accessibility.scss`
Media query-based accessibility overrides:
- `prefers-reduced-motion: reduce` - Kill animations/transitions
- `prefers-contrast: more` - Force high-contrast light theme values
- Dark mode + high contrast - Force high-contrast dark theme values
- Overrides theme variables on `:root` and `[data-theme]`

### `_global.scss`
Global styling defaults:
- **Font loading**: `@font-face` with `font-display: swap`, `size-adjust`, `ascent-override` for Inter, Poppins, Sora
- **HTML**: `scroll-behavior: smooth`, `overflow-x: clip`
- **Body**: Font family, size, line-height, color, background, antialiasing, font-smooth
- **Selection**: Primary color background, inverse text
- **Headings**: Bold weight, primary text color
- **Focus**: `:focus-visible` with theme primary outline
- **Theme transitions**: Smooth `background-color`, `color`, `border-color` transitions on body and common components

## Load Order

1. `_reset.scss` - Strip defaults
2. `_accessibility.scss` - Apply a11y overrides
3. `_global.scss` - Apply base styles

## Key Patterns

- Font metric overrides (CLS prevention)
- System font stack fallbacks via CSS variables
- Native focus accessibility (`:focus-visible`)
- Theme-aware selection styling
- Component-agnostic base layer
