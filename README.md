# Cube CSS Architecture Demo - Tech Blog
**Important:** This project is a comprehensive demonstration of the Cube CSS architecture with modern web development practices.

A production-ready demonstration of Cube CSS methodology built with Vite, TypeScript, SCSS, and modular JavaScript architecture.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm (recommended)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
cube-css-demo/
├── src/
│   ├── layouts/            # Astro layouts
│   │   └── BaseLayout.astro
│   ├── pages/              # Astro pages
│   │   └── index.astro
│   ├── scripts/            # Client-side scripts
│   │   ├── modules/        # Modular TypeScript components
│   │   └── utils/          # Utility functions
│   └── styles/             # Cube CSS SCSS files
├── public/                 # Static assets
├── astro.config.mjs        # Astro configuration
├── package.json            # Dependencies and scripts
└── tsconfig.json           # TypeScript configuration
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

- `pnpm dev` - Start development server with hot reload
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build locally
- `pnpm build:full` - Build with PostCSS processing

### Technologies Used

- **Vite** - Fast build tool and dev server
- **TypeScript** - Type-safe JavaScript with modular architecture
- **SCSS** - Advanced CSS preprocessing with Cube CSS methodology
- **PostCSS** - CSS transformation and optimization
- **Autoprefixer** - Automatic vendor prefixing

### Theme System

The project includes 8 complete themes with theme variables:
- Light (default)
- Dark
- Dracula
- Peachoff
- Purplegems
- Blue Professional
- Green Forest
- Accessible (high contrast)

## 🎯 Key Features

- ✅ Fully responsive design with mobile-first approach
- ✅ Multiple theme support with smooth transitions
- ✅ Comprehensive component library (20+ components)
- ✅ Modern CSS Grid and Flexbox layouts
- ✅ Semantic HTML structure
- ✅ Accessibility considerations (WCAG compliant)
- ✅ TypeScript integration with modular architecture
- ✅ Hot module replacement
- ✅ Production-ready builds
- ✅ Scroll progress indicator
- ✅ Code block copy functionality
- ✅ Form handling with validation
- ✅ LocalStorage persistence for user preferences

## 🔧 Configuration

### Vite Configuration
The `vite.config.ts` includes:
- SCSS preprocessing with variable imports
- TypeScript support with ES modules
- Custom build settings for CSS bundling
- Development server with HMR

### PostCSS Configuration
- Autoprefixer for browser compatibility
- Custom PostCSS pipeline for production builds

### TypeScript Configuration
- Strict type checking
- ES module support
- Modern JavaScript features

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
- **ThemeManager**: Handles theme switching and persistence
- **AccessibilityManager**: Manages font and contrast preferences
- **MobileNavigation**: Handles responsive navigation
- **ScrollUtilities**: Manages scroll behavior and indicators
- **CodeBlockCopy**: Handles code block copy functionality
- **FormHandler**: Manages form submissions and validation

### Utility Functions
- **debug.ts**: Console logging and error handling
- **state.ts**: Global state management

## 📚 Learning Resources

- [Cube CSS Methodology](https://cube.fyi/)
- [Vite Documentation](https://vitejs.dev/)
- [SCSS Documentation](https://sass-lang.com/documentation)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [PostCSS Documentation](https://postcss.org/)

## 🤝 Contributing

This is a demonstration project. Feel free to explore the code and use it as a reference for your own projects!

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ using Cube CSS, Vite, TypeScript, and SCSS.

## 🚀 Production Ready

This project is not just a demo - it's a production-ready template with:
- CI/CD pipeline configuration
- Comprehensive documentation
- Modular architecture
- Accessibility features
- Performance optimizations
- Responsive design
- Cross-browser compatibility
- TypeScript type safety
- SCSS preprocessing
- PostCSS optimization

Perfect for starting your next blog, documentation site, or content-focused web application!