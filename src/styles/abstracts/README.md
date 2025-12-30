# Abstracts Layer

Design system utilities - functions, mixins, placeholders, and tokens.

## Files

### `_variables.scss`
Global CSS custom properties (`:root`). Tokens for:
- **Typography**: Fluid font sizes (`--text-font-size-*`), line heights, letter spacing
- **Spacing**: `--spacing-1` through `--spacing-24` (0.25rem increments)
- **Radii**: `--border-radius-*` (none to full)
- **Transitions**: `--transition-duration-{fast,normal,slow}`
- **Z-index**: Layer stack (`--z-index-dropdown` to `--z-index-tooltip`)
- **Fonts**: `--font-{inter,poppins,sora,jetbrains-mono,roboto-flex,tinos,source-serif-pro,lora}`
- **Weights**: `--font-weight-{base,thin,regular,medium,semibold,bold}` + semantic mappings
- **Breakpoints**: `--breakpoint-{sm,md,lg,xl,2xl}`
- **Surface**: `--surface-border-width`, `--surface-transition-*`

### `_theme.scss`
Theme token placeholders. Theme files populate these CSS variables:
- **Backgrounds**: `--theme-bg-{primary,surface,secondary,tertiary}`
- **Text**: `--theme-text-{primary,secondary,muted,inverse}`
- **Colors**: `--theme-color-{primary,secondary,accent}` + hover/light/rgb variants
- **Semantic**: `--theme-color-{success,warning,error,info}` + soft variants (bg, text, border)
- **Borders**: `--theme-border-{primary,muted,strong}`
- **Focus**: `--theme-focus-ring`, `--theme-focus-ring-width`
- **Effects**: `--shadow-{xs,sm,md,lg,xl,2xl}`, `--glow-intensity`
- **Components**: `--header-height`

### `_functions.scss`
Utility functions:
- `strip-unit($number)` - Remove units from number
- `rem($pixels, $context: 16)` - Convert to rem
- `em($pixels, $context: 16)` - Convert to em
- `darken-color($color, $amount)` - Mix with black
- `lighten-color($color, $amount)` - Mix with white
- `get-contrast($color)` - Return black/white based on luminance
- `fluid-type($min-vw, $max-vw, $min-size, $max-size)` - Clamp-based fluid typography
- `grid-columns($columns, $gap)` - Calculate grid column widths

### `_mixins.scss`
SCSS mixins (CUBE CSS methodology):
- **Breakpoints**: `$breakpoints` map (sm:640, md:768, lg:1024, xl:1280, 2xl:1536)
  - `@include respond-to($breakpoint)` - min-width query
  - `@include respond-below($breakpoint)` - max-width query
  - `@include respond-between($from, $to)` - range query
- **Container**: `@include container($name)` - container-type/name queries
- **Color**: `@include gradient-bg($hue, $saturation, $lightness, $alpha)`
- **Focus**: `@include focus-outline($color, $offset, $width)`, `@include focus-visible`
- **Typography**: `@include fluid-type($min, $max, $min-width, $max-width)`
- **Layout**: `@include center`, `@include center-y`, `@include center-x`, `@include aspect-ratio($w, $h)`
- **Animation**: `@include transition($props, $duration, $timing, $delay)`, `@include animate(...)`
- **Theme**: `@include theme-color($property, $theme-var, $fallback)`, `@include dark-mode`, `@include high-contrast`, `@include reduced-motion`
- **State**: `@include hover($touch)`, `@include disabled`, `@include loading`
- **Utility**: `@include sr-only`, `@include sr-only-focusable`, `@include clearfix`
- **Spacing**: `@include spacing($property, $sizes)`, `@include spacing-responsive`

### `_placeholders.scss`
Reusable `%` selectors (extend, not include):
- `%clearfix` - Float clearing
- `%visually-hidden` - Screen reader only
- `%focus-visible` - Focus ring outline
- `%container` - Centered container with responsive padding
- `%scrollbar` - Thin scrollbar styling
- `%hover-lift` - Transform + shadow on hover
- `%hover-focus-ring` - Box-shadow hover + focus-visible

## Usage

```scss
@use "abstracts/variables" as *;
@use "abstracts/mixins" as *;
@use "abstracts/functions" as *;
@use "abstracts/placeholders" as *;

// Mixin usage
@include respond-to("lg") { /* ... */ }
@include fluid-type(1rem, 1.5rem);

// Function usage
padding: rem(24);
color: get-contrast($bg);

// Placeholder usage
@extend %container;
```

## Key Patterns

- CSS custom properties for runtime theming
- SCSS functions for compile-time calculations
- Type-safe mixins with `@error` validation
- Mobile-first breakpoints (min-width)
- Fluid typography via `clamp()`
- Semantic color naming (primary, secondary, accent, success, warning, error, info)
