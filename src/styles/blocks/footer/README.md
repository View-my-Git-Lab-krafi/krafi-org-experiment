# Footer Block

Following CUBE CSS (Composition, Utility, Block, Exception) methodology.

## Structure

```
site-footer/
├── _index.scss        # Entry point, imports, and mixins
├── _variables.scss    # CSS custom properties (design tokens)
├── _container.scss    # Main layout and sections
├── _brand.scss        # Brand logo, name, tagline
├── _social.scss       # Social media icons
├── _newsletter.scss   # Newsletter signup form
├── _navigation.scss   # Footer navigation columns
├── _tooltip.scss      # Footer-specific tooltip overrides
└── _cookie-banner.scss # Privacy consent banner
```

## Breakpoints

| Breakpoint | Prefix | Description |
|------------|--------|-------------|
| Default    | -      | Mobile first |
| `sm`       | --sm   | Small screens (≥640px) |
| `md`       | --md   | Medium screens (≥768px) |
| `lg`       | --lg   | Large screens (≥1024px) |

## HTML Structure

```html
<footer class="site-footer">
  <div class="site-footer__inner">
    <!-- Top: Brand + Newsletter -->
    <div class="site-footer__top">
      <div class="site-footer__brand">
        <a href="/" class="footer-brand">
          <span class="footer-brand__logo">
            <!-- SVG logo -->
          </span>
          <span class="footer-brand__content">
            <span class="footer-brand__name">Site Name</span>
            <span class="footer-brand__tagline">Tagline</span>
          </span>
        </a>
        <p class="site-footer__description">Description text...</p>
        <div class="site-footer__social">
          <!-- Social buttons using existing button classes -->
        </div>
      </div>

      <div class="site-footer__newsletter">
        <!-- Newsletter component -->
      </div>
    </div>

    <!-- Middle: Navigation -->
    <div class="site-footer__middle">
      <nav class="footer-nav" aria-label="Footer navigation">
        <h3 class="footer-nav__title">Section</h3>
        <ul class="footer-nav__list">
          <li class="footer-nav__item">
            <a href="#" class="footer-nav__link">
              <span class="footer-nav__label">Link</span>
              <span class="footer-nav__description">Description</span>
            </a>
          </li>
        </ul>
      </nav>
      <!-- More nav columns -->
    </div>

    <!-- Bottom: Copyright + Legal -->
    <div class="site-footer__bottom">
      <div class="site-footer__copyright">
        <p>&copy; 2025 Site Name</p>
      </div>
      <div class="site-footer__legal">
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
      </div>
    </div>
  </div>
</footer>
```

## Theme Integration

The footer uses theme-aware CSS variables:

- `--footer-bg`: Surface background color
- `--footer-border-color`: Border between sections
- `--theme-color-primary`: Accent color for links/buttons
- `--theme-text-*`: Text colors for hierarchy

## Cookie Banner

The cookie banner is a separate component that can be toggled via JavaScript:

```javascript
// Show banner
document.querySelector('.cookie-banner').classList.add('is-active');

// Show preferences panel
document.querySelector('.cookie-banner').setAttribute('data-preferences', 'true');
```

## Social Buttons

Use existing button classes with footer-specific adjustments:

```html
<a href="#" class="button button--icon button--ghost" aria-label="Twitter">
  <svg><!-- Twitter icon --></svg>
</a>
```

## Accessibility Checklist

- [x] 44px minimum touch targets
- [x] Focus-visible outlines on all interactive elements
- [x] Semantic `<footer>`, `<nav>`, `<h3>` hierarchy
- [x] Aria-labels on icon-only buttons
- [x] Reduced motion support
- [x] High contrast mode support
- [x] Respects `prefers-reduced-motion`
