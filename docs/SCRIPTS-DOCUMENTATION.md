# Scripts Architecture Documentation

This document explains the modular scripts architecture in the Krafi.org project, designed for maintainability and scalability.

## Directory Structure

```
src/scripts/
├── modules/
│   ├── index.ts                      ← Main entry (exports all modules)
│   │
│   ├── header/                       ← Header-related modules
│   │   ├── index.ts                  ← Exports + initHeaderModules()
│   │   ├── HeaderController.ts       ← Scroll detection, sticky state
│   │   ├── MobileNavigation.ts       ← Mobile menu, scroll lock
│   │   └── Tooltip.ts                ← Mouse-following tooltips
│   │
│   ├── accessibility/                ← Theme & accessibility
│   │   ├── index.ts
│   │   ├── AccessibilityManager.ts   ← A11y menu, font settings
│   │   └── ThemeManager.ts           ← Theme switching
│   │
│   ├── ui/                           ← UI interactions
│   │   ├── index.ts
│   │   ├── CodeBlockCopy.ts          ← Copy code to clipboard
│   │   └── FormHandler.ts            ← Form submission handling
│   │
│   └── core/                         ← Core utilities
│       ├── index.ts
│       ├── ScrollUtilities.ts        ← Scroll progress, back-to-top
│       └── PerformanceMonitor.ts     ← Performance tracking
│
└── utils/                            ← Shared utilities
    ├── debug.ts                      ← Debug logging
    └── state.ts                      ← State management helpers
```

## Module Categories

| Category | Purpose | Modules |
|----------|---------|---------|
| `header/` | Header interactions | HeaderController, MobileNavigation, Tooltip |
| `accessibility/` | Theme & a11y features | AccessibilityManager, ThemeManager |
| `ui/` | UI component interactions | CodeBlockCopy, FormHandler |
| `core/` | Core page utilities | ScrollUtilities, PerformanceMonitor |

## Import Patterns

### Import All Modules
```typescript
import * as Modules from './scripts/modules';

const theme = new Modules.ThemeManager();
const header = new Modules.HeaderController();
```

### Import by Category
```typescript
// Header modules
import { HeaderController, MobileNavigation, Tooltip } from './scripts/modules/header';

// Accessibility modules
import { ThemeManager, AccessibilityManager } from './scripts/modules/accessibility';

// UI modules
import { CodeBlockCopy, FormHandler } from './scripts/modules/ui';

// Core modules
import { ScrollUtilities, PerformanceMonitor } from './scripts/modules/core';
```

### Import Specific Module
```typescript
import { ThemeManager } from './scripts/modules/accessibility/ThemeManager';
```

## Module Details

### Header Modules

#### HeaderController
Handles scroll detection and header state.

```typescript
const controller = new HeaderController(50); // scroll threshold
controller.init();

// Methods
controller.isHeaderScrolled(); // boolean
controller.getHeader();        // HTMLElement | null
```

#### MobileNavigation
Handles mobile menu toggle, scroll lock, and accessibility.

```typescript
const mobileNav = new MobileNavigation();
mobileNav.init();
```

Features:
- Touch support
- Scroll lock when open
- Focus trap
- Escape key to close

#### Tooltip
Mouse-following tooltip system.

```typescript
const tooltip = new Tooltip();
tooltip.init();
```

Usage in HTML:
```html
<button data-tooltip="Click to submit">Submit</button>
```

### Accessibility Modules

#### ThemeManager
Handles theme switching and persistence.

```typescript
const themeManager = new ThemeManager();
themeManager.init();
```

#### AccessibilityManager
Manages accessibility menu and settings.

```typescript
const a11yManager = new AccessibilityManager(themeManager);
a11yManager.init();
```

### UI Modules

#### CodeBlockCopy
Adds copy functionality to code blocks.

```typescript
const codeCopy = new CodeBlockCopy();
codeCopy.init();
```

#### FormHandler
Handles form submissions.

```typescript
const formHandler = new FormHandler();
formHandler.init();
```

### Core Modules

#### ScrollUtilities
Scroll progress indicator and back-to-top button.

```typescript
const scrollUtils = new ScrollUtilities();
scrollUtils.init();
```

#### PerformanceMonitor
Performance tracking and metrics.

```typescript
const perfMonitor = new PerformanceMonitor();
perfMonitor.init();
```

## Shared Utilities

### utils/state.ts
State management helpers for data attributes.

```typescript
import { setState, getState, toggleState } from '../utils/state';

setState(element, 'active');     // Sets data-state="active"
getState(element);               // Returns current state
toggleState(element, 'active');  // Toggles state
```

### utils/debug.ts
Debug logging utilities.

```typescript
import { debugLog } from '../utils/debug';

debugLog('Message', isSuccess, 'Context');
```

## Adding New Modules

1. **Create module file** in appropriate category:
   ```
   src/scripts/modules/ui/MyNewModule.ts
   ```

2. **Export from category index**:
   ```typescript
   // ui/index.ts
   export { MyNewModule } from './MyNewModule';
   ```

3. **Module template**:
   ```typescript
   /**
    * My New Module
    * Description of functionality
    */
   export class MyNewModule {
     constructor() {
       // Initialize references
     }

     public init(): void {
       // Setup event listeners
     }

     private handleSomething(): void {
       // Implementation
     }
   }
   ```

## Best Practices

1. **Single Responsibility**: Each module handles one concern
2. **Init Pattern**: Use `init()` method for setup after DOM ready
3. **Null Checks**: Always check for DOM elements before use
4. **Event Cleanup**: Remove listeners when appropriate
5. **Passive Listeners**: Use `{ passive: true }` for scroll/touch events
6. **TypeScript**: Use proper typing for all parameters
