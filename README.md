# Cube CSS Architecture Demo - Tech Blog

**Important:** This project is a comprehensive demonstration of the Cube CSS architecture with modern web development practices.

A production-ready demonstration of Cube CSS methodology built with Vite, TypeScript, SCSS, and modular JavaScript architecture.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm (recommended for optimal performance)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build locally
pnpm preview

# Run type checking
pnpm typecheck

# Run tests
pnpm test

# Lint code
pnpm lint
```

## 📁 Project Structure

```
krafi-site/
├── src/
│   ├── components/          # Astro components
│   │   ├── header/          # Header components
│   │   ├── footer/          # Footer components
│   │   └── accessibility/   # Accessibility components
│   ├── layouts/             # Astro layouts
│   │   └── BaseLayout.astro
│   ├── pages/               # Astro pages
│   │   ├── index.astro
│   │   └── tools.astro
│   ├── scripts/             # Client-side scripts
│   │   ├── modules/         # Modular TypeScript components
│   │   │   ├── theme-manager.ts
│   │   │   ├── accessibility.ts
│   │   │   ├── mobile-nav.ts
│   │   │   ├── scroll-utils.ts
│   │   │   └── ui-components.ts
│   │   ├── utils/           # Utility functions
│   │   │   ├── icons.ts
│   │   │   ├── debug.ts
│   │   │   ├── state.ts
│   │   │   └── dom.ts
│   │   └── config/          # Configuration files
│   │       ├── themes.ts
│   │       ├── fonts.ts
│   │       └── constants.ts
│   ├── styles/              # Cube CSS SCSS files
│   │   ├── abstracts/
│   │   ├── base/
│   │   ├── composition/
│   │   ├── utilities/
│   │   ├── blocks/
│   │   ├── themes/
│   │   ├── fonts/
│   │   └── exceptions/
│   └── tests/               # Test files
│       ├── setup.ts
│       └── utils/
├── public/                  # Static assets
├── astro.config.mjs         # Astro configuration
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
└── vite.config.js           # Vite configuration
```

## 🎨 Cube CSS Architecture

This project follows the Cube CSS methodology with enhanced modular TypeScript architecture:

1. **Abstracts** - Variables, functions, mixins, and placeholders
2. **Base** - Reset, typography, and global styles
3. **Composition** - Grid systems and layout utilities
4. **Utilities** - Single-purpose utility classes
5. **Blocks** - 20+ component-specific styles
6. **Themes** - 8 complete theme variants + theme variables
7. **Fonts** - Typography scale, font families, and webfonts
8. **Exceptions** - Print styles and overrides

## 🛠 Development Features

### Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server with hot reload |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build locally |
| `pnpm typecheck` | Run TypeScript type checking |
| `pnpm test` | Run test suite with Vitest |
| `pnpm lint` | Lint code with ESLint |

### Technologies Used

- **Astro 5.x** - Modern static site generator
- **Vite** - Fast build tool and dev server
- **TypeScript** - Type-safe JavaScript with modular architecture
- **SCSS** - Advanced CSS preprocessing with Cube CSS methodology
- **Vitest** - Fast unit testing framework
- **ESLint** - Code linting and style enforcement

### Theme System

The project includes 8 complete themes with theme variables:

| Theme | Description |
|-------|-------------|
| Light (default) | Clean, bright theme with high contrast |
| Dark | Dark theme with reduced eye strain |
| Dracula | Popular dark theme with purple accents |
| Peachoff | Warm, peach-colored theme |
| Purplegems | Elegant purple theme |
| Blue Professional | Corporate blue theme |
| Green Forest | Natural green theme |
| Accessible | High contrast WCAG AAA compliant theme |

## 🎯 Key Features

- ✅ Fully responsive design with mobile-first approach
- ✅ Multiple theme support with smooth transitions
- ✅ Comprehensive component library (20+ components)
- ✅ Modern CSS Grid and Flexbox layouts
- ✅ Semantic HTML structure
- ✅ Accessibility considerations (WCAG 2.1 AA compliant)
- ✅ TypeScript integration with modular architecture
- ✅ Hot module replacement
- ✅ Production-ready builds
- ✅ Scroll progress indicator
- ✅ Code block copy functionality
- ✅ Form handling with validation
- ✅ LocalStorage persistence for user preferences

## 🔧 Configuration

### Environment Variables

The following environment variables can be configured for the application:

| Variable | Description | Default |
|----------|-------------|---------|
| `PUBLIC_SITE_NAME` | The name of the site | Krafi.org |
| `PUBLIC_SITE_URL` | The canonical URL of the site | http://localhost:4321 |

### Vite Configuration

The `vite.config.js` includes:
- SCSS preprocessing with variable imports
- TypeScript support with ES modules
- Custom build settings for CSS bundling
- Development server with HMR

### TypeScript Configuration

- Strict type checking enabled
- ES module support
- Modern JavaScript features
- Path aliases configured for clean imports

## 📱 Component Showcase

The demo includes working examples of:

- **Typography System** - Font scales, weights, families
- **Color System** - Semantic colors, theme variants
- **Button Components** - Multiple variants and sizes
- **Card Components** - Different card styles
- **Form Elements** - Inputs, selects, checkboxes, radio buttons
- **Navigation** - Tabs, breadcrumbs, pagination
- **Tags & Labels** - Various tag styles
- **Alerts & Notifications** - Success, warning, error, info
- **Progress Bars** - Multiple progress indicators
- **Layout System** - Grid and flexbox utilities
- **Theme Switcher** - Interactive theme selection
- **Accessibility Menu** - Font and contrast controls
- **Code Blocks** - Syntax highlighting with copy functionality
- **Search Functionality** - Interactive search interface
- **Comments System** - Blog comment examples
- **Article Layouts** - Blog post examples

## 🎨 Theme Switching

Click the theme buttons in the bottom-right corner to switch between themes. The system:

- Persists theme choice in localStorage
- Respects system theme preference
- Smoothly transitions between themes
- Maintains accessibility standards
- Includes theme preview cards

## 🧩 Modular Architecture

### TypeScript Modules

| Module | Purpose |
|--------|---------|
| **ThemeManager** | Handles theme switching and persistence |
| **AccessibilityManager** | Manages font and contrast preferences |
| **MobileNavigation** | Handles responsive navigation |
| **ScrollUtilities** | Manages scroll behavior and indicators |
| **UIComponents** | Reusable UI component handlers |

### Utility Functions

| Utility | Purpose |
|---------|---------|
| **icons.ts** | Centralized SVG icon registry |
| **debug.ts** | Console logging and error handling |
| **state.ts** | Global state management utilities |
| **dom.ts** | DOM manipulation helpers |

### Configuration Files

| File | Purpose |
|------|---------|
| **themes.ts** | Theme definitions and configuration |
| **fonts.ts** | Font family and style definitions |
| **constants.ts** | Application-wide constants |

## 📚 Learning Resources

- [Cube CSS Methodology](https://cube.fyi/)
- [Astro Documentation](https://docs.astro.build/)
- [Vite Documentation](https://vitejs.dev/)
- [SCSS Documentation](https://sass-lang.com/documentation)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vitest Documentation](https://vitest.dev/)

## 🤝 Contributing

We welcome contributions from the community! Please follow these guidelines to help us maintain code quality and consistency.

### Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork locally:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/krafi-site.git
   cd krafi-site
   ```
3. **Install dependencies:**
   ```bash
   pnpm install
   ```
4. **Create a feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

### Coding Standards

#### TypeScript
- Enable and respect TypeScript strict mode
- Use explicit return types for public functions
- Document all props and function parameters with JSDoc
- Prefer interfaces over type aliases for object types
- Use async/await over raw promises

#### SCSS and Cube CSS
- Follow the Cube CSS methodology (Abstracts → Base → Composition → Utilities → Blocks → Themes → Exceptions)
- Use CSS custom properties for theming
- Prefer composition over inheritance
- Keep components focused and single-purpose

#### Component Design
- Use functional components with TypeScript
- Document all props with JSDoc comments
- Include `aria-*` attributes for accessibility
- Test interactive components with Vitest

### Pull Request Process

1. **Ensure all tests pass:**
   ```bash
   pnpm test
   ```

2. **Verify type checking:**
   ```bash
   pnpm typecheck
   ```

3. **Run linting:**
   ```bash
   pnpm lint
   ```

4. **Build the project:**
   ```bash
   pnpm build
   ```

5. **Update documentation** as needed for your changes

6. **Create a pull request** with a clear description of your changes

7. **Respond to feedback** from maintainers in a timely manner

### Issue Reporting

Found a bug or have a feature request? Please open an issue with:

- A clear, descriptive title
- Steps to reproduce (for bugs)
- Expected behavior vs. actual behavior
- Version information (Node.js, pnpm, browser)
- Screenshots or error messages if applicable

### Code Review Process

All pull requests require review from maintainers before merging. We look for:

- **Correctness** - Does the code do what it's supposed to?
- **Test coverage** - Are there tests for new functionality?
- **Documentation** - Is the code and its usage well-documented?
- **Style** - Does it follow our coding standards?
- **Performance** - Are there any obvious performance concerns?

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ using Cube CSS, Vite, TypeScript, and SCSS.

## 🚀 Production Ready

This project is not just a demo - it's a production-ready template with:
- CI/CD pipeline configuration
- Comprehensive documentation
- Modular architecture
- Accessibility features (WCAG 2.1 AA)
- Performance optimizations
- Responsive design
- Cross-browser compatibility
- TypeScript type safety
- SCSS preprocessing
- Automated testing

Perfect for starting your next blog, documentation site, or content-focused web application!
