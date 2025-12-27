# Header System Documentation

This document explains the modular header system in the Krafi.org project, following CUBE CSS architecture for maintainability and scalability.

## File Structure

```
krafi-site/
├── src/
│   ├── components/
│   │   ├── header/                    ← Header component directory
│   │   │   ├── Header.astro           ← Main header component
│   │   │   ├── BrandLogo.astro        ← Animated logo component
│   │   │   └── index.ts               ← Component exports
│   │   └── index.ts                   ← Global component exports
│   ├── scripts/
│   │   ├── modules/
│   │   │   ├── header/                ← Header scripts
│   │   │   │   ├── index.ts           ← Exports + initializer
│   │   │   │   ├── HeaderController.ts
│   │   │   │   ├── MobileNavigation.ts
│   │   │   │   └── Tooltip.ts
│   │   │   ├── accessibility/         ← Theme & a11y
│   │   │   ├── ui/                    ← UI interactions
│   │   │   ├── core/                  ← Core utilities
│   │   │   └── index.ts               ← All modules export
│   │   └── utils/                     ← Shared utilities
│   ├── layouts/
│   │   └── BaseLayout.astro           ← Layout with header controller
│   ├── pages/
│   │   └── index.astro                ← Page that imports Header
│   └── styles/
│       ├── main.scss                  ← Main stylesheet
│       └── blocks/
│           └── header/                ← Header styles directory
│               ├── _index.scss        ← Main entry point
│               ├── _variables.scss    ← CSS custom properties
│               ├── _container.scss    ← Main header container
│               ├── _brand.scss        ← Brand/logo styles
│               ├── _navigation.scss   ← Desktop navigation
│               ├── _actions.scss      ← Search, theme toggle
│               ├── _mobile.scss       ← Mobile navigation
│               └── _print.scss        ← Print & accessibility
```

## CUBE CSS Architecture

The header follows CUBE CSS methodology with modular partials:

| Partial | Purpose |
|---------|---------|
| `_variables.scss` | Design tokens (heights, colors, transitions) |
| `_container.scss` | Main `.site-header` container with sticky positioning |
| `_brand.scss` | `.site-brand` logo and name styles |
| `_navigation.scss` | Desktop nav, dropdowns |
| `_actions.scss` | Search input, theme toggle, mobile toggle |
| `_mobile.scss` | Mobile overlay, drawer, mobile nav links |
| `_print.scss` | Print styles and focus-visible |

## Component Usage

### Import in Pages

```astro
---
import { Header } from '../components/header';
---

<Header 
  siteName="Krafi.org" 
  tagline="Tech & Innovation" 
  showSearch={true}
/>
```

### Props Interface

```typescript
interface Props {
  siteName?: string;      // Default: "Krafi.org"
  tagline?: string;       // Default: "Tech & Innovation"
  logoIcon?: string;      // Default: "K"
  navItems?: NavItem[];   // Navigation links array
  showSearch?: boolean;   // Show/hide search bar
}

interface NavItem {
  label: string;
  href: string;
  icon?: string;
  children?: Array<{
    label: string;
    href: string;
    description?: string;
  }>;
}
```

### Custom Navigation

```astro
<Header 
  navItems={[
    { label: "Home", href: "/", icon: "home" },
    { label: "Blog", href: "/blog", icon: "book" },
    { 
      label: "Resources", 
      href: "#resources",
      children: [
        { label: "Projects", href: "/projects", description: "View our work" }
      ]
    }
  ]}
/>
```

## JavaScript Modules

### Import Scripts

```typescript
// Import individual modules
import { HeaderController, MobileNavigation, Tooltip } from './scripts/modules/header';

// Or use convenience initializer
import { initHeaderModules } from './scripts/modules/header';
initHeaderModules();
```

### Module Details

| Module | Purpose | Key Methods |
|--------|---------|-------------|
| `HeaderController` | Scroll detection, sticky state | `init()`, `isHeaderScrolled()` |
| `MobileNavigation` | Mobile menu, scroll lock | `init()` |
| `Tooltip` | Mouse-following tooltips | `init()` |

### Manual Initialization

```typescript
import { HeaderController, MobileNavigation, Tooltip } from './scripts/modules/header';

const headerController = new HeaderController(50); // scroll threshold
const mobileNav = new MobileNavigation();
const tooltip = new Tooltip();

headerController.init();
mobileNav.init();
tooltip.init();
```

## Component Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  [ Brand/Logo ]    [ Navigation Links ]    [ Search + Theme ] │
│  ─────────────     ───────────────────     ─────────────────  │
│  • site-brand      • site-nav              • site-search      │
│  • BrandLogo       • site-nav__list        • accessibility-toggle
│                                            • mobile-toggle
└─────────────────────────────────────────────────────────────┘
```

## CSS Class Reference

### Container Classes
| Class | Description |
|-------|-------------|
| `.site-header` | Main header container (sticky) |
| `.site-header__inner` | Inner wrapper with max-width |
| `.site-header[data-scrolled="true"]` | Scrolled state |
| `.site-header[data-mobile-open="true"]` | Mobile menu open |

### Brand Classes
| Class | Description |
|-------|-------------|
| `.site-brand` | Brand link wrapper |
| `.site-brand__logo` | Logo container |
| `.site-brand__content` | Name + tagline wrapper |
| `.site-brand__name` | Site name text |
| `.site-brand__tagline` | Tagline text |

### Navigation Classes
| Class | Description |
|-------|-------------|
| `.site-nav` | Navigation wrapper |
| `.site-nav__list` | Nav items list |
| `.site-nav__item` | Single nav item |
| `.site-nav__link` | Nav link |
| `.site-nav__dropdown` | Dropdown menu |

### Mobile Classes
| Class | Description |
|-------|-------------|
| `.mobile-toggle` | Hamburger button |
| `.mobile-overlay` | Dark overlay |
| `.mobile-nav` | Mobile drawer |
| `.mobile-nav__content` | Drawer content |
| `.mobile-brand` | Brand in mobile drawer |

## Customization

### Change Variables

Edit `_variables.scss`:
```scss
:root {
  --header-height: 80px;
  --header-height-scrolled: 64px;
  --header-blur: 20px;
  --mobile-nav-width: 360px;
  --dropdown-min-width: 250px;
}
```

### Add New Styles

1. Create new partial: `_my-feature.scss`
2. Add to `_index.scss`: `@forward "my-feature";`

### Theme Integration

Header uses these theme variables:
```scss
--theme-color-primary      // Primary accent color
--theme-color-primary-rgb  // RGB values for shadows
--theme-bg-surface         // Background color
--theme-bg-surface-rgb     // RGB for glassmorphism
--theme-text-primary       // Text color
--theme-text-secondary     // Muted text
--theme-border-primary     // Border color
```

## Responsive Behavior

| Breakpoint | Desktop (≥1025px) | Mobile (<1024px) |
|------------|-------------------|------------------|
| Layout | 3-column | Hamburger menu |
| Navigation | Visible | Hidden |
| Mobile Toggle | Hidden | Visible |
| Logo Size | 48px | 44px |
| Tagline | Visible | Hidden (header), Visible (mobile drawer) |
| Search | Visible | In mobile drawer |

## Accessibility Features

- **ARIA Labels**: All interactive elements have descriptive labels
- **Focus Visible**: Clear focus indicators for keyboard navigation
- **Screen Readers**: Proper roles (navigation, button)
- **Reduced Motion**: Respects `prefers-reduced-motion`
- **High Contrast**: Respects `prefers-contrast: high`
- **Touch Support**: Touch-optimized for mobile devices
- **Escape Key**: Closes mobile menu

## Touch & Mobile Optimizations

- `touch-action: manipulation` - Removes 300ms tap delay
- `-webkit-tap-highlight-color: transparent` - No blue flash on tap
- `-webkit-overflow-scrolling: touch` - Smooth iOS scrolling
- `overscroll-behavior: contain` - Prevents scroll chaining
- Scroll lock when mobile menu is open

## Print Styles

When printing:
- Header becomes static (not sticky)
- Mobile menu elements hidden
- Search and toggles hidden
- Navigation links visible

## Troubleshooting

### Sticky header not working
Check for `overflow: hidden` on parent elements. Use `overflow-x: clip` instead.

### Blur causing horizontal scroll
Ensure `overflow-x: clip` on `html` and `body`.

### Mobile menu not closing
Verify element IDs match: `siteHeader`, `mobileToggle`, `mobileOverlay`, `mobileMenu`.

### Tooltip blurry text
Font smoothing properties are applied. Check `_tooltip.scss` for antialiasing rules.
