# Button System Documentation

A modular, maintainable button system following CUBE CSS methodology.

## File Structure

```
src/styles/blocks/buttons/
├── _index.scss      ← Main entry point
├── _variables.scss  ← Design tokens (sizes, spacing)
├── _base.scss       ← Core button styles
├── _variants.scss   ← Color variants (primary, secondary, etc.)
├── _sizes.scss      ← Size variants (xs, sm, md, lg, xl)
├── _states.scss     ← States (disabled, loading, active)
└── _groups.scss     ← Button groups
```

## Quick Reference

### Basic Usage

```html
<button class="button">Default Button</button>
<button class="button button--primary">Primary</button>
<button class="button button--secondary button--lg">Large Secondary</button>
```

### Combining Classes

```html
<button class="button button--success button--sm">Small Success</button>
<button class="button button--outline button--xl">Extra Large Outline</button>
<button class="button button--ghost button--icon">
  <svg>...</svg>
</button>
```

## Button Variants

### Solid Variants

| Class | Description | Use Case |
|-------|-------------|----------|
| `.button` | Default (primary) | Main actions |
| `.button--primary` | Primary color | Main CTA |
| `.button--secondary` | Secondary color | Secondary actions |
| `.button--success` | Green | Confirmations, success |
| `.button--warning` | Yellow/Amber | Warnings, caution |
| `.button--error` | Red | Destructive actions |
| `.button--danger` | Red (alias) | Same as error |
| `.button--info` | Blue | Informational |

### Outline Variants

| Class | Description |
|-------|-------------|
| `.button--outline` | Primary outline |
| `.button--outline-secondary` | Secondary outline |
| `.button--outline-success` | Success outline |
| `.button--outline-error` | Error outline |

### Ghost & Link Variants

| Class | Description |
|-------|-------------|
| `.button--ghost` | Transparent, shows bg on hover |
| `.button--ghost-secondary` | Ghost with secondary text |
| `.button--link` | Looks like a link |

## Button Sizes

| Class | Height | Padding | Font Size |
|-------|--------|---------|-----------|
| `.button--xs` | 28px | 4px 8px | xs (0.75rem) |
| `.button--sm` | 32px | 4px 12px | sm (0.875rem) |
| `.button` (default) | 40px | 8px 16px | sm (0.875rem) |
| `.button--lg` | 48px | 12px 24px | base (1rem) |
| `.button--xl` | 56px | 16px 32px | lg (1.125rem) |

### Size Examples

```html
<button class="button button--xs">Extra Small</button>
<button class="button button--sm">Small</button>
<button class="button">Default</button>
<button class="button button--lg">Large</button>
<button class="button button--xl">Extra Large</button>
```

## Button States

### Disabled

```html
<button class="button" disabled>Disabled</button>
<button class="button button--disabled">Also Disabled</button>
<button class="button button--primary" disabled>Disabled Primary</button>
```

### Loading

```html
<button class="button button--loading">Loading...</button>
```

### Active/Pressed

```html
<button class="button button--active">Active</button>
<button class="button" aria-pressed="true">Pressed</button>
```

## Special Variants

### Full Width

```html
<button class="button button--full">Full Width Button</button>
```

### Icon Button

```html
<button class="button button--icon" aria-label="Settings">
  <svg>...</svg>
</button>

<button class="button button--icon button--sm" aria-label="Close">
  <svg>...</svg>
</button>
```

### Button with Icon

```html
<button class="button">
  <svg>...</svg>
  With Icon
</button>

<button class="button">
  Download
  <svg>...</svg>
</button>
```

## Button Groups

### Horizontal Group

```html
<div class="button-group">
  <button class="button">Left</button>
  <button class="button">Center</button>
  <button class="button">Right</button>
</div>
```

### Vertical Group

```html
<div class="button-group button-group--vertical">
  <button class="button">Top</button>
  <button class="button">Middle</button>
  <button class="button">Bottom</button>
</div>
```

### Full Width Group

```html
<div class="button-group button-group--full">
  <button class="button">Equal</button>
  <button class="button">Width</button>
  <button class="button">Buttons</button>
</div>
```

## Customization

### Override Variables

```scss
:root {
  // Change default border radius
  --button-border-radius: var(--border-radius-lg);
  
  // Change default size
  --button-md-padding-y: var(--spacing-3);
  --button-md-padding-x: var(--spacing-5);
  --button-md-min-height: 44px;
  
  // Change disabled opacity
  --button-disabled-opacity: 0.5;
}
```

### Custom Size

```scss
.button--custom {
  --button-custom-padding-y: 6px;
  --button-custom-padding-x: 20px;
  
  padding: var(--button-custom-padding-y) var(--button-custom-padding-x);
  font-size: 14px;
  min-height: 36px;
}
```

### Custom Variant

```scss
.button--brand {
  background-color: var(--brand-color);
  border-color: var(--brand-color);
  color: white;
  
  &:hover {
    background-color: var(--brand-color-dark);
  }
}
```

## Accessibility

- All buttons have `cursor: pointer`
- Focus styles via `:focus-visible`
- Disabled buttons have `cursor: not-allowed` and `pointer-events: none`
- Icon buttons should have `aria-label`
- Touch-friendly: `touch-action: manipulation`
- Minimum touch target: 44px (configurable)

## Theme Integration

Buttons use these theme variables:

```scss
--theme-color-primary
--theme-color-on-primary
--theme-color-secondary
--theme-color-on-secondary
--theme-color-success
--theme-color-warning
--theme-color-error
--theme-color-info
--theme-bg-surface-secondary
--theme-focus-ring
```

## Complete Example

```html
<!-- Form with various buttons -->
<form>
  <div class="button-group">
    <button type="button" class="button button--outline">Cancel</button>
    <button type="submit" class="button button--primary">
      <svg>...</svg>
      Submit
    </button>
  </div>
</form>

<!-- Action buttons -->
<button class="button button--success button--lg button--full">
  Complete Order
</button>

<button class="button button--error button--sm">
  Delete
</button>

<!-- Toggle group -->
<div class="button-group" role="group" aria-label="View options">
  <button class="button button--outline" aria-pressed="true">List</button>
  <button class="button button--outline" aria-pressed="false">Grid</button>
</div>
```
