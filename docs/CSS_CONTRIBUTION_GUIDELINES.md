# CSS Contribution Guidelines

This document provides guidelines for contributing to the project's CSS architecture. Following these guidelines ensures consistency, maintainability, and adherence to CUBE CSS methodology.

---

## Table of Contents

1. [Getting Started](#getting-started)
2. [Layer Organization](#layer-organization)
3. [Naming Conventions](#naming-conventions)
4. [Writing Styles](#writing-styles)
5. [Testing & Validation](#testing--validation)
6. [Code Review Checklist](#code-review-checklist)
7. [Common Patterns](#common-patterns)
8. [Anti-Patterns to Avoid](#anti-patterns-to-avoid)

---

## Getting Started

### Prerequisites

- Understanding of CUBE CSS methodology
- Familiarity with SASS/SCSS
- Knowledge of CSS custom properties (variables)

### Quick Start

```bash
# 1. Clone the repository
git clone <repo-url>

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Check CSS for errors
npm run lint:css
```

---

## Layer Organization

The CSS is organized into 7 layers. **Always add new code to the correct layer.**

### Layer Priority (Top loads first, takes precedence)

1. **Abstracts** - Design tokens, mixins, functions
2. **Base** - Reset, element selectors
3. **Themes** - Color scheme overrides
4. **Composition** - Layout patterns
5. **Blocks** - BEM components
6. **Utilities** - Single-purpose helpers
7. **Exceptions** - State overrides, print styles

### Adding New Files

**DO:**
- Add utilities to `src/styles/utilities/`
- Add blocks to `src/styles/blocks/`
- Add themes to `src/styles/themes/`

**DON'T:**
- Add utilities to `exceptions/`
- Add blocks to `utilities/`
- Create deep nesting (max 2 levels)

---

## Naming Conventions

### Blocks (Components)

Use BEM naming with kebab-case:

```scss
/* Good */
.card { }
.card__header { }
.card--featured { }

/* Bad */
.Card { }                          // PascalCase
.cardHeader { }                    // camelCase
.card .header { }                  // Descendant selector
.card__header__title { }           // Triple underscore (too deep)
```

### Utilities

Use hyphenated, functional naming:

```scss
/* Good */
.p-4 { padding: 1rem; }
.text-center { text-align: center; }
.flex-col { flex-direction: column; }

/* Bad */
.pad-large { }                     // Not functional
.margin-bottom-16px { }            // Hardcoded values
.myFlexbox { }                     // Not descriptive
```

### CSS Custom Properties

Use kebab-case with semantic names:

```scss
/* Good */
:root {
  --theme-color-primary: #2563eb;
  --text-font-size-base: 1rem;
  --spacing-4: 1rem;
}

/* Bad */
:root {
  --primaryColor: #2563eb;         // camelCase
  --BASE-FONT-SIZE: 1rem;          // SCREAMING_SNAKE
  --margin: 1rem;                  // Too generic
}
```

### Data Attributes for States

```scss
/* Good */
[data-expanded="true"] { }
[data-theme="dark"] { }
[data-loading="true"] { }

/* Bad */
[expanded] { }                     // Missing value
[STATE=EXPANDED] { }               // Uppercase
```

---

## Writing Styles

### Use Design Tokens

Always use CSS custom properties instead of hardcoded values:

```scss
/* Good */
.card {
  padding: var(--spacing-6);
  color: var(--theme-text-primary);
  border-radius: var(--border-radius-lg);
}

/* Bad */
.card {
  padding: 1.5rem;
  color: #1e293b;
  border-radius: 0.5rem;
}
```

### Responsive Design

Use the responsive mixins from abstracts:

```scss
/* Good */
.button {
  padding: var(--spacing-3) var(--spacing-4);

  @include respond-to("md") {
    padding: var(--spacing-4) var(--spacing-6);
  }
}

/* Bad - Magic numbers */
.button {
  padding: 12px 16px;
}

@media (min-width: 768px) {
  .button {
    padding: 16px 24px; /* What breakpoint is this? */
  }
}
```

### Composition Patterns

Prefer composition over nested selectors:

```scss
/* Good - Composition */
<div class="stack">
  <div class="card card--featured">...</div>
  <div class="card">...</div>
</div>

/* Bad - Deep nesting */
.stack .card {
  margin-bottom: 1rem;
}

.stack .card--featured {
  border: 2px solid blue;
}
```

### States and Exceptions

Use data attributes for state changes:

```scss
/* Good */
.modal {
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s;

  &[data-open="true"] {
    opacity: 1;
    visibility: visible;
  }
}

/* Bad */
.modal { opacity: 0; }
.modal.open { opacity: 1; } /* Requires JS class manipulation */
```

---

## Testing & Validation

### Running Linters

```bash
# Check CSS syntax
npm run lint:css

# Check for unused CSS
npm run css:unused

# Check specificity
npm run css:specificity
```

### Browser Testing

Test in:
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile Safari
- [ ] Chrome for Android

### Accessibility Testing

- [ ] Check keyboard navigation
- [ ] Verify focus states (`:focus-visible`)
- [ ] Test with screen reader
- [ ] Check color contrast (WCAG AA minimum)

---

## Code Review Checklist

### General

- [ ] Code follows CUBE CSS methodology
- [ ] File is in the correct layer
- [ ] Naming convention is consistent

### Design Tokens

- [ ] Uses CSS custom properties
- [ ] Follows existing token naming
- [ ] Token is documented

### Utilities

- [ ] Single-purpose class
- [ ] Uses design tokens
- [ ] Naming is functional

### Blocks

- [ ] Uses BEM naming
- [ ] No unintended cascade effects
- [ ] Variants use modifiers (`--`)

### Exceptions

- [ ] Contains only state patterns
- [ ] No utility classes
- [ ] Well-documented

### Performance

- [ ] No unnecessary `!important`
- [ ] No over-qualified selectors
- [ ] CSS output is reasonable size

---

## Common Patterns

### Card Component

```scss
.card {
  background: var(--theme-bg-surface);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-6);

  &__header { /* ... */ }
  &__title { /* ... */ }
  &__body { /* ... */ }
  &__footer { /* ... */ }

  &--featured { border: 2px solid var(--theme-color-primary); }
  &--compact { padding: var(--spacing-3); }
}
```

### Button Component

```scss
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-3) var(--spacing-5);
  border-radius: var(--border-radius-md);
  font-weight: var(--font-weight-semibold);
  transition: var(--transition-duration-fast);

  &:hover { /* ... */ }
  &:focus-visible { /* ... */ }

  &--primary { background: var(--theme-color-primary); }
  &--secondary { background: var(--theme-color-secondary); }
  &--small { padding: var(--spacing-2) var(--spacing-3); }
  &--large { padding: var(--spacing-4) var(--spacing-6); }
}
```

### Responsive Grid

```scss
.grid {
  display: grid;
  gap: var(--spacing-6);

  @include respond-to("sm") { grid-template-columns: repeat(2, 1fr); }
  @include respond-to("md") { grid-template-columns: repeat(3, 1fr); }
  @include respond-to("lg") { grid-template-columns: repeat(4, 1fr); }
}
```

### Stack Layout

```scss
.stack {
  display: flex;
  flex-direction: column;

  > * + * {
    margin-block-start: var(--spacing-4);
  }

  &--gap-6 { --spacing-6: var(--spacing-6); }
  &--gap-8 { --spacing-6: var(--spacing-8); }
}
```

---

## Anti-Patterns to Avoid

### 1. Using `!important`

```scss
/* Bad */
.text-red { color: red !important; }

/* Good */
.text-red { color: var(--color-red); }
```

### 2. Deep Nesting

```scss
/* Bad */
.card {
  .card-header {
    .card-title {
      .icon {
        width: 24px;
      }
    }
  }
}

/* Good */
.card__icon {
  width: 24px;
}
```

### 3. Non-Semantic Class Names

```scss
/* Bad */
.red-box { }
.big-button { }
.wrapper-1234 { }

/* Good */
.alert--error { }
.button--large { }
.hero-wrapper { }
```

### 4. Hardcoding Values

```scss
/* Bad */
.card {
  margin-bottom: 16px;
  padding: 24px;
  font-size: 18px;
}

/* Good */
.card {
  margin-block-end: var(--spacing-4);
  padding: var(--spacing-6);
  font-size: var(--text-font-size-lg);
}
```

### 5. Mixing Layers

```scss
/* Bad - Utilities in Exceptions */
.exceptions/_overrides.scss:
.opacity-50 { }        /* This is a utility! */
.mt-4 { }              /* This is a utility! */

/* Good - Utilities in Utilities layer */
.utilities/_opacity.scss:
.opacity-50 { }

.utilities/_spacing.scss:
.mt-4 { }
```

---

## Resources

- [CUBE CSS Documentation](../docs/CSS_ARCHITECTURE.md)
- [SASS Documentation](https://sass-lang.com/)
- [MDN CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [Every Layout](https://every-layout.dev/)
- [BEM Methodology](https://en.bem.info/methodology/)
