# CSS Architecture Guide

This project uses **CUBE CSS** (Composition, Utilities, Blocks, Exceptions), a CSS methodology created by [Andy Bell](https://piccalil.li/). This document explains the architecture, patterns, and best practices used.

---

## Table of Contents

1. [Overview](#overview)
2. [Layer Order](#layer-order)
3. [Abstracts (Design Tokens)](#abstracts-design-tokens)
4. [Base (Global Styles)](#base-global-styles)
5. [Themes (Color Schemes)](#themes-color-schemes)
6. [Composition (Layout Patterns)](#composition-layout-patterns)
7. [Blocks (Components)](#blocks-components)
8. [Utilities (Helper Classes)](#utilities-helper-classes)
9. [Exceptions (States & Overrides)](#exceptions-states--overrides)
10. [Naming Conventions](#naming-conventions)
11. [Contribution Guidelines](#contribution-guidelines)

---

## Overview

CUBE CSS is not a rigid system but a methodology that embraces the cascade and uses it to our advantage. It prioritizes:

- **Readability** over clever abstractions
- **Progressive enhancement** over pure JavaScript solutions
- **Utility-first** for structural patterns
- **BEM** for component isolation

### Core Principles

1. **Everything is global** - CSS is a global cascade, not scoped modules
2. **Embrace the cascade** - Use inheritance and cascade instead of fighting it
3. **Composition over inheritance** - Build complex layouts from simple patterns
4. **Single responsibility** - Each class should do one thing well

---

## Layer Order

The `main.scss` file imports files in a specific order. **This order matters.**

```scss
/* 1. Abstracts - Design tokens, mixins, functions */
@use "abstracts/variables";
@use "abstracts/theme";
@use "abstracts/mixins";

/* 2. Base - Reset and global element styles */
@use "base/reset";
@use "base/global";

/* 3. Themes - Color schemes (loaded before blocks) */
@use "themes/theme-variables";
@use "themes/theme-dark";

/* 4. Composition - Layout patterns */
@use "composition/containers";
@use "composition/grids";
@use "composition/hero";

/* 5. Blocks - Component styles (BEM naming) */
@use "blocks/card";
@use "blocks/feature-card";
@use "blocks/button";

/* 6. Utilities - Single-purpose helper classes */
@use "utilities";

/* 7. Exceptions - State overrides and print styles */
@use "exceptions/overrides";
@use "exceptions/print";
```

---

## Abstracts (Design Tokens)

**Purpose:** Store design tokens, mixins, and utility functions.

### Files

```
src/styles/abstracts/
├── _variables.scss    # CSS custom properties (design tokens)
├── _theme.scss        # Theme design tokens (colors, backgrounds, borders)
├── _mixins.scss       # Reusable SASS mixins
├── _functions.scss    # Utility SASS functions
└── _placeholders.scss # Reusable placeholder selectors
```

### Design Tokens (`_variables.scss`)

All design tokens are CSS custom properties at the `:root` level:

```scss
:root {
  /* Typography - Fluid scaling with clamp() */
  --text-font-size-base: clamp(0.88rem, 0.83rem + 0.28vw, 1rem);
  --text-font-size-lg: clamp(1rem, 0.94rem + 0.35vw, 1.125rem);

  /* Spacing scale (0.25rem = 4px) */
  --spacing-1: 0.25rem;
  --spacing-4: 1rem;
  --spacing-8: 2rem;

  /* Breakpoints */
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
}
```

### Theme Tokens (`_theme.scss`)

Theme-specific design tokens for colors, backgrounds, borders:

```scss
:root {
  /* Background Colors */
  --theme-bg-primary: #ffffff;
  --theme-bg-surface: #f8fafc;

  /* Text Colors - WCAG AA compliant */
  --theme-text-primary: #1e293b;
  --theme-text-secondary: #475569;

  /* Primary Color */
  --theme-color-primary: #2563eb;
  --theme-color-primary-hover: #1d4ed8;
  --theme-color-on-primary: #ffffff;

  /* Semantic Colors */
  --theme-color-success: #15803d;
  --theme-color-warning: #ca8a04;
  --theme-color-error: #dc2626;
  --theme-color-info: #0369a1;

  /* Borders */
  --theme-border-primary: #e2e8f0;
  --theme-focus-ring: #2563eb;
}
```

### Mixins (`_mixins.scss`)

```scss
// Responsive breakpoints
@mixin respond-to($breakpoint) { ... }
@mixin respond-below($breakpoint) { ... }
@mixin respond-between($from, $to) { ... }

// Container queries
@mixin container($name: null) { ... }

// Focus states
@mixin focus-visible($color, $offset) { ... }

// Theme support
@mixin dark-mode { ... }
@mixin high-contrast { ... }

// Animation
@mixin transition($properties, $duration, $timing, $delay) { ... }
```

---

## Base (Global Styles)

**Purpose:** Reset styles and element-level defaults.

### Files

```
src/styles/base/
├── _reset.scss   # CSS reset
└── _global.scss  # Global styles, font-face, body defaults
```

### Example (`_global.scss`)

```scss
html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

body {
  font-family: var(--font-primary, var(--font-sans));
  font-size: var(--text-font-size-base);
  color: var(--theme-text-primary);
  background-color: var(--theme-bg-primary);
}

::selection {
  background-color: var(--theme-color-primary);
  color: var(--theme-text-inverse);
}
```

---

## Themes (Color Schemes)

**Purpose:** Define color themes using CSS custom property overrides.

### Files

```
src/styles/themes/
├── _theme-variables.scss     # Re-exports from abstracts (backward compat)
├── _theme-dark.scss          # Dark mode
├── _theme-dracula.scss       # Dracula theme
├── _theme-peachoff.scss      # Peach theme
├── _theme-purplegems.scss    # Purple gems theme
├── _theme-blue-professional.scss  # Blue professional theme
├── _theme-green-forest.scss  # Green forest theme
└── _theme-accessible.scss    # Accessible high-contrast theme
```

### Theme Structure

Theme files override design tokens from `abstracts/_theme.scss`:

```scss
/* theme-dark.scss */
html[data-theme="dark"] {
  --theme-bg-primary: #0f172a;
  --theme-bg-surface: #1e293b;
  --theme-text-primary: #f8fafc;
  --theme-color-primary: #60a5fa;
}
```

### Switching Themes

```html
<html data-theme="dark">
  <!-- Theme switches via JavaScript -->
</html>
```

---

## Composition (Layout Patterns)

**Purpose:** Define structural patterns that dictate how content flows.

### Files

```
src/styles/composition/
├── _containers.scss   # Container classes
├── _grids.scss        # Grid utilities
├── _layout.scss       # Layout utilities
├── _center.scss       # Centering utilities
├── _spacing.scss      # Space between children patterns
└── _hero.scss         # Hero-specific layout patterns
```

### Containers

```scss
.container {
  width: 100%;
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: var(--spacing-4);
}

.container--sm { max-width: 640px; }
.container--lg { max-width: 1024px; }
.prose { max-width: 65ch; }
```

### Grids

```scss
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: var(--spacing-6);
}

.grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
.grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
```

### Hero Layout

```scss
.hero-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--hero-padding-y) var(--spacing-6);
}

.hero-layout {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-12);

  @include respond-to("lg") {
    flex-direction: row;
    align-items: center;
  }
}
```

### Composition Pattern: Stack

```scss
.stack {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.stack > * + * {
  margin-block-start: var(--stack-space, 1.5rem);
}
```

---

## Blocks (Components)

**Purpose:** Component-level styles using BEM naming convention.

### Files

```
src/styles/blocks/
├── _card.scss           # Card component
├── _feature-card.scss   # Feature card component
├── _alert.scss          # Alert component
├── _button.scss         # Button component (deprecated, use buttons/)
├── _navigation.scss     # Navigation component
├── _hero.scss           # Hero-specific block styles
├── buttons/             # Complex button block
│   ├── _index.scss
│   ├── _base.scss
│   ├── _variants.scss
│   ├── _sizes.scss
│   ├── _states.scss
│   ├── _groups.scss
│   └── _soft.scss
├── header/              # Complex header block
│   ├── _index.scss
│   ├── _variables.scss
│   ├── _layout.scss
│   ├── _brand.scss
│   ├── _navigation.scss
│   ├── _actions.scss
│   ├── _mobile.scss
│   └── _scroll-indicator.scss
└── footer/              # Complex footer block
    ├── _index.scss
    ├── _variables.scss
    ├── _container.scss
    ├── _brand.scss
    ├── _navigation.scss
    ├── _newsletter.scss
    ├── _social.scss
    ├── _tooltip.scss
    └── _cookie-banner.scss
```

### Block Organization

- **Simple blocks** (< 200 lines): Single file `_blockname.scss`
- **Complex blocks** (multiple features): Subdirectory with `_index.scss`

### BEM Naming

```scss
/* Block - The main component */
.card { }

/* Element - Part of the block */
.card__header { }
.card__title { }
.card__body { }
.card__footer { }

/* Modifier - Variant of the block or element */
.card--primary { }
.card--elevated { }
.card__title--large { }
```

### Example Block

```scss
.card {
  background-color: var(--theme-bg-surface);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-6);
  border: 1px solid var(--theme-border-primary);
  box-shadow: var(--shadow-sm);
  transition: var(--transition-duration-normal);

  &--interactive {
    cursor: pointer;

    &:hover {
      transform: translateY(-2px);
    }
  }
}

.card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-block-end: var(--spacing-4);
}
```

### Namespaced Blocks

For site-wide components, use the `site-` prefix for consistency:

```scss
.site-header { }
.site-header__inner { }
.site-nav { }
.site-nav__list { }
.site-actions { }
.site-footer { }
```

---

## Domains (Page-Specific Styles)

**Purpose:** Domain-specific styles for particular pages or sections that don't fit into the general block library.

### When to Use Domains

Use the domains layer when you need:
- **Page-specific components** that only exist on one page
- **Showcase/demo styles** for documentation or example pages
- **Specialized layouts** that are unique to a section

### When NOT to Use Domains

Avoid the domains layer for:
- **Reusable components** - Use `blocks/` instead
- **Layout patterns** - Use `composition/` instead
- **Generic utilities** - Use `utilities/` instead

### Files

```
src/styles/domains/
└── tools/
    ├── _demo.scss    # Demo/showcase page components
    └── _sample.scss  # Sample/documentation page components
```

### Example Domain Styling

```scss
/* Demo page specific component */
.demo-announcement {
  background: linear-gradient(
    135deg,
    var(--theme-color-primary),
    var(--theme-color-accent)
  );
  padding: var(--spacing-4) var(--spacing-6);
  text-align: center;
}
```

---

## Utilities (Helper Classes)

**Purpose:** Single-purpose classes that can be applied to any element.

### Files

```
src/styles/utilities/
├── _index.scss              # Imports all utilities
├── _spacing.scss            # Padding and margin
├── _typography.scss         # Font sizes, weights, alignment
├── _color.scss              # Color utilities
├── _flex.scss               # Flex utilities
├── _layout.scss             # Layout utilities
├── _visibility.scss         # Display, visibility
├── _animations.scss         # Animation utilities
├── _accessibility.scss      # Screen reader, focus, skip link utilities
├── _container-queries.scss  # Container query utilities
├── _opacity.scss            # Opacity utilities
├── _cursor.scss             # Cursor utilities
├── _position.scss           # Position utilities
├── _transform.scss          # Transform utilities
├── _border-radius.scss      # Border radius utilities
├── _shadow.scss             # Shadow utilities
├── _transition.scss         # Transition utilities
├── _overflow.scss           # Overflow utilities
├── _aspect-ratio.scss       # Aspect ratio utilities
├── _object-fit.scss         # Object-fit utilities
├── _selection.scss          # User selection utilities
├── _list-style.scss         # List style utilities
├── _text-overflow.scss      # Text overflow utilities
├── _will-change.scss        # Will-change utilities
├── _isolation.scss          # Isolation utilities
├── _pointer-events.scss     # Pointer events utilities
├── _content-visibility.scss # Content visibility utilities
├── _layout-helpers.scss     # Full-bleed, centered-content
├── _logical.scss            # CSS Logical Properties (RTL)
├── _overlay.scss            # Overlay utilities
└── _state.scss              # Loading, skeleton, drag states
```

### Utility Naming Convention

| Type | Prefix | Example |
|------|--------|---------|
| Spacing | `p-`, `m-`, `pt-`, `mt-` | `p-4`, `mt-6`, `mx-auto` |
| Typography | `text-`, `font-`, `leading-` | `text-center`, `font-bold`, `leading-tight` |
| Colors | `theme-`, `color-` | `theme-bg-primary`, `color-cat` |
| Flex | `flex-` | `flex-col`, `flex-wrap`, `items-center` |
| Layout | `grid-`, `container` | `grid-cols-3`, `container` |
| Display | None | `block`, `inline`, `hidden` |
| Accessibility | `.sr-only`, `.focus-ring` | Screen reader utilities |
| Container Queries | `.cq-wrapper`, `.cq-pad` | Container query utilities |

### Example Utilities

```scss
/* Spacing */
.p-4 { padding: var(--spacing-4); }
.mt-6 { margin-top: var(--spacing-6); }
.mx-auto { margin-inline: auto; }

/* Typography */
.text-lg { font-size: var(--text-font-size-lg); }
.font-bold { font-weight: 700; }
.text-center { text-align: center; }
.leading-tight { line-height: 1.25; }

/* Flex */
.flex { display: flex; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }

/* Colors */
.theme-bg-primary { background-color: var(--theme-bg-primary); }
.theme-text-primary { color: var(--theme-text-primary); }

/* Accessibility */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}

/* Container Queries */
.cq-wrapper {
  container-type: inline-size;
  container-name: var(--cq-name, unset);
}
```

---

## Exceptions (States & Overrides)

**Purpose:** State-based overrides and global exceptions.

### Files

```
src/styles/exceptions/
├── _overrides.scss   # State exceptions and overrides
└── _print.scss       # Print styles
```

### What Goes in Exceptions

1. **State patterns** - `:has()` selectors, data attribute overrides
2. **Print styles** - `@media print`
3. **Parent-based styling** - Styles triggered by child state

### What NOT to Put in Exceptions

- Generic utilities (use `utilities/`)
- Container query utilities (use `utilities/_container-queries.scss`)
- Accessibility utilities (use `utilities/_accessibility.scss`)

### State-Based Exceptions

```scss
/* :has() parent selectors */
.has-focus-within:focus-within {
  outline: 2px solid var(--theme-focus-ring);
}

.has-valid-input:has(input:valid) {
  border-color: var(--theme-color-success);
}

.has-invalid-input:has(input:invalid) {
  border-color: var(--theme-color-error);
}

/* Data attribute states */
[data-expanded="true"] { display: block; }
[data-expanded="false"] { display: none; }

[data-active="true"] {
  background-color: var(--theme-color-primary);
  color: var(--theme-color-on-primary);
}

[data-loading="true"] {
  position: relative;
  pointer-events: none;

  &::after {
    content: "";
    /* Spinner styles */
  }
}
```

### Print Exceptions

```scss
@media print {
  .no-print {
    display: none !important;
  }

  body {
    font-size: 12pt;
    color: black;
  }
}
```

---

## Naming Conventions

### Block (Component) Names

- Use lowercase
- Use hyphens for multi-word: `site-header`, `card-grid`
- Be descriptive but concise: `navigation` not `main-navigation`
- Use `site-` prefix for site-wide components: `site-header`, `site-footer`

### Element Names

- Use double underscore: `__`
- Always scoped to block: `.card__title`, `.navigation__link`

### Modifier Names

- Use double hyphen: `--`
- Describe the variant: `--primary`, `--large`, `--interactive`

### Utility Names

- Use hyphenated single words: `p-4`, `text-center`
- Prefix by function: `text-`, `font-`, `leading-`

### Data Attribute States

- Use `data-state` or `data-[property]`: `data-expanded="true"`

---

## Contribution Guidelines

### Adding New Components

1. **Simple component** - Create `src/styles/blocks/_name.scss`
2. **Complex component** - Create `src/styles/blocks/name/` directory
3. **Use BEM naming** - Block, Element, Modifier pattern
4. **Use design tokens** - Reference `--spacing-*`, `--color-*` variables
5. **Add documentation** - Comment complex sections

### Adding New Utilities

1. **Single-purpose** - One class, one responsibility
2. **Use design tokens** - Reference CSS custom properties
3. **Consistent naming** - Follow existing utility patterns
4. **Group logically** - Add to existing file or create new one
5. **Use SASS loops** - For generating multiple variants

### Adding New Layout Patterns

1. **Layout pattern** - Create in `src/styles/composition/_name.scss`
2. **Hero-specific** - Use `composition/_hero.scss`
3. **Use composition** - Don't put layout in blocks layer

### Adding New Themes

1. **Create theme file** - `src/styles/themes/_theme-name.scss`
2. **Override properties** - Set CSS custom properties for colors
3. **Register theme** - Add to `main.scss` import list
4. **Document theme** - Add to theme switcher UI

### Refactoring Guidelines

1. **Keep exceptions clean** - Only state patterns, not utilities
2. **Move utilities to utilities** - Don't add to exceptions
3. **Move layout to composition** - Don't put layout in blocks
4. **Use abstraction wisely** - Don't over-abstract
5. **Test thoroughly** - Check all responsive states

---

## File to Layer Mapping

| File Path | Layer | Purpose |
|-----------|-------|---------|
| `abstracts/_*.scss` | Abstracts | Tokens, mixins, functions |
| `base/_*.scss` | Base | Reset, element styles |
| `themes/_*.scss` | Themes | Color scheme overrides |
| `composition/_*.scss` | Composition | Layout patterns |
| `blocks/_*.scss` | Blocks | Component styles (BEM) |
| `blocks/name/*.scss` | Blocks | Complex components |
| `domains/**/_*.scss` | Domains | Page-specific styles |
| `utilities/_*.scss` | Utilities | Single-purpose helpers |
| `exceptions/_*.scss` | Exceptions | States, overrides, print |

### Import Order

```
1. Abstracts
2. Base
3. Themes
4. Composition
5. Blocks
6. Domains
7. Utilities
8. Exceptions
```

---

## Resources

- [CUBE CSS by Andy Bell](https://piccalil.li/blog/cube-css/)
- [Every Layout](https://every-layout.dev/)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [BEM Naming](https://en.bem.info/methodology/naming-convention/)
