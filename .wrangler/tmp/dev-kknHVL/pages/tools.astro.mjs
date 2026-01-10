var _a2;
globalThis.process ?? (globalThis.process = {});
(_a2 = globalThis.process).env ?? (_a2.env = {});
import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, d as addAttribute, m as maybeRenderHead } from "../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$BaseLayout } from "../chunks/BaseLayout_CjEaCman.mjs";
import { renderers } from "../renderers.mjs";
const postsData = [
  {
    id: 1,
    title: "Building Modern Web Applications with Astro",
    description: "Learn how to create lightning-fast websites using Astro's innovative island architecture and component-based development approach.",
    date: "2024-12-15",
    category: "Technology",
    superCategory: "Web Dev",
    superCategoryIcon: "⚡",
    tags: ["Astro", "Web Dev", "Performance", "SSR", "Islands"],
    author: "Sarah Johnson",
    authorAvatar: "https://picsum.photos/seed/avatar1/150/150",
    image: "https://picsum.photos/seed/astro/800/450",
    priority: 3
  },
  {
    id: 2,
    title: "The Art of Minimalist UI Design",
    description: "Explore principles of minimalist design and learn how to create clean, intuitive user interfaces that prioritize content.",
    date: "2024-12-12",
    category: "Design",
    superCategory: "UI/UX",
    superCategoryIcon: "🎨",
    tags: ["UI Design", "Minimalism", "UX", "Clean Code"],
    author: "Michael Chen",
    authorAvatar: "https://picsum.photos/seed/avatar2/150/150",
    image: "https://picsum.photos/seed/design/800/450",
    priority: 8
  },
  {
    id: 3,
    title: "JavaScript ES2024: New Features",
    description: "Discover the latest additions to JavaScript including new array methods, pattern matching, and improved async functionality.",
    date: "2024-12-10",
    category: "Development",
    superCategory: "JavaScript",
    superCategoryIcon: "JS",
    tags: ["JavaScript", "ES2024", "Async", "Patterns"],
    author: "Emily Rodriguez",
    authorAvatar: "https://picsum.photos/seed/avatar3/150/150",
    image: "https://picsum.photos/seed/js/800/450",
    priority: 5
  },
  {
    id: 4,
    title: "CSS Grid vs Flexbox: Guide",
    description: "A comprehensive guide to understanding when to use CSS Grid versus Flexbox for different layout scenarios.",
    date: "2024-12-08",
    category: "Tutorial",
    superCategory: "CSS",
    superCategoryIcon: "🎯",
    tags: ["CSS", "Layout", "Design"],
    author: "David Park",
    authorAvatar: "https://picsum.photos/seed/avatar4/150/150",
    image: "https://picsum.photos/seed/css/800/450",
    priority: 6
  },
  {
    id: 5,
    title: "Accessibility First",
    description: "Learn how to make your websites accessible to everyone through proper semantic HTML, ARIA labels, and keyboard navigation.",
    date: "2024-12-05",
    category: "Technology",
    superCategory: "A11y",
    superCategoryIcon: "♿",
    tags: ["Accessibility", "A11y", "Inclusive", "ARIA"],
    author: "Lisa Thompson",
    authorAvatar: "https://picsum.photos/seed/avatar5/150/150",
    image: "https://picsum.photos/seed/a11y/800/450",
    priority: 4
  },
  {
    id: 6,
    title: "Mastering TypeScript Patterns",
    description: "Take your TypeScript skills to the next level with advanced type patterns, generics, and real-world best practices.",
    date: "2024-12-03",
    category: "Development",
    superCategory: "TypeScript",
    superCategoryIcon: "TS",
    tags: ["TypeScript", "Advanced", "Patterns"],
    author: "Alex Kumar",
    authorAvatar: "https://picsum.photos/seed/avatar6/150/150",
    image: "https://picsum.photos/seed/ts/800/450",
    priority: 7
  }
];
const generateHue = (str, offset = 0) => {
  if (!str) return 210;
  let hash = 0;
  for (let i = 0; i < str.length; i++)
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  return (Math.abs(hash) + offset) % 360;
};
const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric"
});
const getRating = (priority) => {
  const score = Math.max(0.25, (21 - priority) * 0.25);
  return { score: score.toFixed(2), fillPct: score / 5 * 100 };
};
const superCategories = [
  {
    id: 1,
    title: "AI & ML",
    icon: "🤖",
    description: "Neural networks, LLM training, and computer vision strategies.",
    color: "#3B82F6",
    colorRgb: "59, 130, 246",
    articles: 12,
    tags: [
      "#PyTorch",
      "#LLMs",
      "#TensorFlow",
      "#Scikit",
      "#OpenCV",
      "#Keras",
      "#NLP",
      "#GANs",
      "#Data",
      "#Math"
    ],
    visible: true
  },
  {
    id: 2,
    title: "Web Dev",
    icon: "💻",
    description: "Full-stack development, frontend frameworks, and UI/UX.",
    color: "#F97316",
    colorRgb: "249, 115, 22",
    articles: 18,
    tags: [
      "#React",
      "#Node.js",
      "#Vue",
      "#Angular",
      "#Next.js",
      "#Nuxt",
      "#HTML",
      "#CSS",
      "#Sass",
      "#Webpack"
    ],
    visible: true
  },
  {
    id: 3,
    title: "DevOps",
    icon: "☁️",
    description: "Cloud infrastructure, CI/CD pipelines, and containerization.",
    color: "#EF4444",
    colorRgb: "239, 68, 68",
    articles: 15,
    tags: [
      "#Docker",
      "#Kubernetes",
      "#AWS",
      "#Azure",
      "#GCP",
      "#Jenkins",
      "#Terraform",
      "#Ansible",
      "#CI/CD",
      "#Linux"
    ],
    visible: true
  },
  {
    id: 4,
    title: "Data Science",
    icon: "📊",
    description: "Big data processing, analytics, and visualization.",
    color: "#10B981",
    colorRgb: "16, 185, 129",
    articles: 10,
    tags: [
      "#Pandas",
      "#SQL",
      "#Spark",
      "#Hadoop",
      "#Tableau",
      "#PowerBI",
      "#R",
      "#Excel",
      "#Math",
      "#Stats"
    ],
    visible: true
  },
  {
    id: 5,
    title: "Mobile Dev",
    icon: "📱",
    description: "iOS and Android application development.",
    color: "#EC4899",
    colorRgb: "236, 72, 153",
    articles: 7,
    tags: [
      "#Swift",
      "#Kotlin",
      "#Flutter",
      "#React Native",
      "#Dart",
      "#Xcode",
      "#Android",
      "#iOS",
      "#UI",
      "#UX"
    ],
    visible: true
  },
  {
    id: 6,
    title: "IoT",
    icon: "🔌",
    description: "Connected devices, sensors, and smart home automation.",
    color: "#F472B6",
    colorRgb: "244, 114, 182",
    articles: 9,
    tags: [
      "#Arduino",
      "#Raspberry Pi",
      "#Sensors",
      "#MQTT",
      "#HomeKit",
      "#Smart Home",
      "#ESP32",
      "#C++",
      "#Hardware",
      "#5G"
    ],
    visible: true
  },
  {
    id: 7,
    title: "Security",
    icon: "🛡️",
    description: "Penetration testing, network security, and cryptography.",
    color: "#6366F1",
    colorRgb: "99, 102, 241",
    articles: 8,
    tags: [
      "#OWASP",
      "#Encryption",
      "#Kali",
      "#PenTest",
      "#Network",
      "#VPN",
      "#SSL",
      "#Hacking",
      "#Ethics",
      "#Defense"
    ],
    visible: false
  },
  {
    id: 8,
    title: "Blockchain",
    icon: "⛓️",
    description: "Smart contracts, DeFi protocols, and Web3 applications.",
    color: "#06B6D4",
    colorRgb: "6, 182, 212",
    articles: 6,
    tags: [
      "#Solidity",
      "#Web3",
      "#NFT",
      "#DeFi",
      "#Ethereum",
      "#Bitcoin",
      "#Smart Contracts",
      "#Crypto",
      "#Mining",
      "#Wallet"
    ],
    visible: false
  },
  {
    id: 9,
    title: "AR/VR",
    icon: "🥽",
    description: "Augmented reality and virtual reality experiences.",
    color: "#8B5CF6",
    colorRgb: "139, 92, 246",
    articles: 5,
    tags: [
      "#Unity",
      "#A-Frame",
      "#WebXR",
      "#Three.js",
      "#Oculus",
      "#HoloLens",
      "#3D",
      "#Metaverse",
      "#Spatial",
      "#Audio"
    ],
    visible: false
  }
];
const categories = [
  {
    id: 101,
    title: "Programming",
    color: "#3B82F6",
    colorRgb: "59, 130, 246",
    articles: 15,
    tags: [
      "#Algorithms",
      "#Clean Code",
      "#Patterns",
      "#Java",
      "#Python",
      "#C++",
      "#Go",
      "#Rust",
      "#Refactoring",
      "#Logic"
    ],
    visible: true
  },
  {
    id: 102,
    title: "Databases",
    color: "#F59E0B",
    colorRgb: "245, 158, 11",
    articles: 12,
    tags: [
      "#PostgreSQL",
      "#MongoDB",
      "#Redis",
      "#MySQL",
      "#Cassandra",
      "#Oracle",
      "#Elastic",
      "#NoSQL",
      "#Schema",
      "#Backup"
    ],
    visible: true
  },
  {
    id: 103,
    title: "Linux",
    color: "#10B981",
    colorRgb: "16, 185, 129",
    articles: 11,
    tags: [
      "#Bash",
      "#Systemd",
      "#Ubuntu",
      "#CentOS",
      "#Kernel",
      "#Cron",
      "#SSH",
      "#Vim",
      "#Scripting",
      "#Admin"
    ],
    visible: true
  },
  {
    id: 104,
    title: "APIs",
    color: "#8B5CF6",
    colorRgb: "139, 92, 246",
    articles: 9,
    tags: [
      "#REST",
      "#GraphQL",
      "#WebSocket",
      "#HTTP",
      "#JSON",
      "#gRPC",
      "#Postman",
      "#Swagger",
      "#Microservices",
      "#Integration"
    ],
    visible: true
  },
  {
    id: 105,
    title: "Tools",
    color: "#64748B",
    colorRgb: "100, 116, 139",
    articles: 7,
    tags: [
      "#Git",
      "#VS Code",
      "#Figma",
      "#Jira",
      "#Slack",
      "#Notion",
      "#IDE",
      "#CLI",
      "#Extensions",
      "#Workflow"
    ],
    visible: true
  },
  {
    id: 106,
    title: "Testing",
    color: "#EF4444",
    colorRgb: "239, 68, 68",
    articles: 8,
    tags: [
      "#Jest",
      "#Cypress",
      "#QA",
      "#Selenium",
      "#Mocha",
      "#Chai",
      "#Unit",
      "#E2E",
      "#Integration",
      "#Bug"
    ],
    visible: true
  },
  {
    id: 107,
    title: "Gaming",
    color: "#F59E0B",
    colorRgb: "245, 158, 11",
    articles: 5,
    tags: [
      "#Unity",
      "#Unreal",
      "#Physics",
      "#Shaders",
      "#C#",
      "#Blueprints",
      "#Steam",
      "#Indie",
      "#2D",
      "#3D"
    ],
    visible: false
  },
  {
    id: 108,
    title: "Productivity",
    color: "#3B82F6",
    colorRgb: "59, 130, 246",
    articles: 4,
    tags: [
      "#Notion",
      "#Obsidian",
      "#Todoist",
      "#Pomodoro",
      "#Focus",
      "#Time",
      "#Management",
      "#Goals",
      "#Habits",
      "#Zen"
    ],
    visible: false
  },
  {
    id: 109,
    title: "Cloud",
    color: "#EC4899",
    colorRgb: "236, 72, 153",
    articles: 14,
    tags: [
      "#AWS",
      "#Azure",
      "#GCP",
      "#Serverless",
      "#Lambda",
      "#S3",
      "#EC2",
      "#Compute",
      "#Storage",
      "#CDN"
    ],
    visible: false
  },
  {
    id: 110,
    title: "Design",
    color: "#8B5CF6",
    colorRgb: "139, 92, 246",
    articles: 6,
    tags: [
      "#Figma",
      "#Sketch",
      "#UI",
      "#UX",
      "#Wireframing",
      "#Prototyping",
      "#Color",
      "#Typography",
      "#Grid",
      "#Layout"
    ],
    visible: false
  }
];
const tagsCloud = [
  "#Python",
  "#JavaScript",
  "#React",
  "#Node.js",
  "#Docker",
  "#AWS",
  "#Security",
  "#DevOps"
];
var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://cube-css-demo.example.com");
const $$Tools = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Tools;
  const {
    title = "Krafi.org - Tech & Innovation",
    description = "A comprehensive demo of our Cube CSS architecture showcasing the typography, color, and component systems."
  } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": title, "description": description }, { "default": ($$result2) => renderTemplate(_a || (_a = __template(["\n    \n    ", '<div class="scroll-indicator" id="scrollIndicator" role="progressbar" aria-label="Scroll progress"></div>\n\n    \n    <main class="sample-content">\n        <!-- Announcement Banner -->\n        <div class="demo-announcement">\n            🎉 This is a comprehensive demo of our Cube CSS architecture.\n            <a href="#components">Explore components</a> or\n            <a href="#themes">switch themes</a> to see the full power!\n        </div>\n\n        <!-- Hero Section -->\n        <section class="sample-header">\n            <h1 class="sample-title">Cube CSS Architecture Demo</h1>\n            <p class="sample-subtitle">\n                A comprehensive showcase of our robust, scalable CSS system\n                for tech blogging websites\n            </p>\n        </section>\n\n        <!-- Table of Contents -->\n        <nav class="sample-toc" aria-label="Table of contents">\n            <h2 class="sample-toc__title">Contents</h2>\n            <ul class="sample-toc__list">\n                <li class="sample-toc__item"><a href="#typography" class="sample-toc__link">Typography System</a></li>\n                <li class="sample-toc__item"><a href="#colors" class="sample-toc__link">Color System</a></li>\n                <li class="sample-toc__item"><a href="#components" class="sample-toc__link">Component System</a></li>\n                <li class="sample-toc__item"><a href="#layout" class="sample-toc__link">Layout System</a></li>\n                <li class="sample-toc__item"><a href="#themes" class="sample-toc__link">Theme System</a></li>\n                <li class="sample-toc__item"><a href="#additional-components" class="sample-toc__link">Additional Components</a></li>\n            </ul>\n        </nav>\n\n        <!-- Typography Section -->\n        <section id="typography" class="sample-section" aria-labelledby="typography-heading">\n            <h2 id="typography-heading" class="sample-title">Typography System</h2>\n            <p class="sample-text mb-4">\n                Our typography system provides a consistent visual hierarchy\n                with responsive font sizes and multiple font families.\n            </p>\n\n            <div class="demo-grid">\n                <div class="sample-card">\n                    <h3 class="sample-title">Font Sizes</h3>\n                    <div class="demo-typography-scale">\n                        <p class="text-font-size-xs">\n                            Extra Small Text (0.75rem)\n                        </p>\n                        <p class="text-font-size-sm">\n                            Small Text (0.875rem)\n                        </p>\n                        <p class="text-font-size-base">Base Text (1rem)</p>\n                        <p class="text-font-size-lg">\n                            Large Text (1.125rem)\n                        </p>\n                        <p class="text-font-size-xl">\n                            Extra Large Text (1.25rem)\n                        </p>\n                        <p class="text-font-size-2xl">2XL Text (1.5rem)</p>\n                        <p class="text-font-size-3xl">\n                            3XL Text (1.875rem)\n                        </p>\n                        <p class="text-font-size-4xl">4XL Text (2.25rem)</p>\n                        <p class="text-font-size-5xl">5XL Text (3rem)</p>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Line Heights</h3>\n                    <div class="demo-typography-scale">\n                        <p class="text-line-height-tight">\n                            Tight line height (1.25)\n                        </p>\n                        <p class="text-line-height-snug">\n                            Snug line height (1.375)\n                        </p>\n                        <p class="text-line-height-normal">\n                            Normal line height (1.5)\n                        </p>\n                        <p class="text-line-height-relaxed">\n                            Relaxed line height (1.625)\n                        </p>\n                        <p class="text-line-height-loose">\n                            Loose line height (2)\n                        </p>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Letter Spacing</h3>\n                    <div class="demo-typography-scale">\n                        <p class="text-letter-spacing-tight">\n                            Tight letter spacing (-0.025em)\n                        </p>\n                        <p class="text-letter-spacing-normal">\n                            Normal letter spacing (0)\n                        </p>\n                        <p class="text-letter-spacing-wide">\n                            Wide letter spacing (0.025em)\n                        </p>\n                    </div>\n                </div>\n            </div>\n\n            <div class="sample-card">\n                <h3 class="sample-title">Font Families</h3>\n                <div class="demo-typography-scale">\n                    <p class="font-sans">\n                        Sans Font (Inter) - The quick brown fox jumps over\n                        the lazy dog\n                    </p>\n                    <p class="font-secondary">\n                        Secondary Font (Poppins) - The quick brown fox jumps\n                        over the lazy dog\n                    </p>\n                    <p class="font-display">\n                        Display Font (Sora) - The quick brown fox jumps over\n                        the lazy dog\n                    </p>\n                    <p class="font-mono">\n                        Mono Font (JetBrains Mono) - The quick brown fox\n                        jumps over the lazy dog\n                    </p>\n                    <p class="font-technical">\n                        Technical Font (Roboto Flex) - The quick brown fox\n                        jumps over the lazy dog\n                    </p>\n                </div>\n            </div>\n        </section>\n\n        <!-- Colors Section -->\n        <section id="colors" class="sample-section" aria-labelledby="colors-heading">\n            <h2 id="colors-heading" class="sample-title">Color System</h2>\n            <p class="sample-text mb-4">\n                Our color system provides a comprehensive palette with theme\n                variants and semantic color categories.\n            </p>\n\n            <div class="sample-card">\n                <h3 class="sample-title">Theme Colors</h3>\n                <div class="demo-color-grid" style="content-visibility: auto; contain-intrinsic-size: 120px;">\n                    <div class="demo-color-swatch theme-color-primary-bg" style="color: var(--theme-color-on-primary)">\n                        Primary\n                    </div>\n                    <div class="demo-color-swatch theme-color-secondary-bg" style="color: var(--theme-color-on-secondary)">\n                        Secondary\n                    </div>\n                    <div class="demo-color-swatch theme-color-accent-bg" style="color: var(--theme-color-on-accent)">\n                        Accent\n                    </div>\n                    <div class="demo-color-swatch theme-color-success-bg" style="color: var(--theme-color-on-success)">\n                        Success\n                    </div>\n                    <div class="demo-color-swatch theme-color-warning-bg" style="color: var(--theme-color-on-warning)">\n                        Warning\n                    </div>\n                    <div class="demo-color-swatch theme-color-error-bg" style="color: var(--theme-color-on-error)">\n                        Error\n                    </div>\n                    <div class="demo-color-swatch theme-color-info-bg" style="color: var(--theme-color-on-info)">\n                        Info\n                    </div>\n                </div>\n            </div>\n\n            <div class="sample-card">\n                <h3 class="sample-title">Background Colors</h3>\n                <div class="demo-color-grid demo-color-grid--bordered" style="content-visibility: auto; contain-intrinsic-size: 120px;">\n                    <div class="demo-color-swatch theme-bg-primary">\n                        Primary\n                    </div>\n                    <div class="demo-color-swatch theme-bg-surface">\n                        Surface\n                    </div>\n                    <div class="demo-color-swatch theme-bg-surface-secondary">\n                        Surface Secondary\n                    </div>\n                    <div class="demo-color-swatch theme-bg-surface-tertiary">\n                        Surface Tertiary\n                    </div>\n                </div>\n            </div>\n\n            <div class="sample-card">\n                <h3 class="sample-title">Text Colors</h3>\n                <div class="demo-color-grid demo-color-grid--bordered" style="content-visibility: auto; contain-intrinsic-size: 120px;">\n                    <div class="demo-color-swatch theme-bg-primary">\n                        Primary Text\n                    </div>\n                    <div class="demo-color-swatch theme-bg-primary" style="color: var(--theme-text-secondary)">\n                        Secondary Text\n                    </div>\n                    <div class="demo-color-swatch theme-bg-primary" style="color: var(--theme-text-muted)">\n                        Muted Text\n                    </div>\n                    <div class="demo-color-swatch theme-bg-surface-tertiary">\n                        Inverse Text (on Surface)\n                    </div>\n                </div>\n            </div>\n\n            <div class="sample-card">\n                <h3 class="sample-title">Category Colors</h3>\n                <div class="demo-color-grid">\n                    <div class="demo-color-swatch demo-color-swatch--cat">\n                        Category\n                    </div>\n                    <div class="demo-color-swatch demo-color-swatch--tag">\n                        Tag\n                    </div>\n                    <div class="demo-color-swatch demo-color-swatch--author">\n                        Author\n                    </div>\n                    <div class="demo-color-swatch demo-color-swatch--year">\n                        Year\n                    </div>\n                    <div class="demo-color-swatch demo-color-swatch--super-cat">\n                        Super Category\n                    </div>\n                    <div class="demo-color-swatch demo-color-swatch--pop">\n                        Popular\n                    </div>\n                </div>\n            </div>\n        </section>\n\n        <!-- Components Section -->\n        <section id="components" class="sample-section" aria-labelledby="components-heading">\n            <h2 id="components-heading" class="sample-title">Component System</h2>\n            <p class="sample-text mb-4">\n                Our component system provides reusable UI elements with\n                multiple variants and states.\n            </p>\n\n            <!-- Buttons -->\n            <div id="buttons" class="demo-component-showcase">\n                <div class="sample-card">\n                    <h3 class="sample-title">Buttons</h3>\n                    <div class="flex flex-wrap gap-4 justify-center">\n                        <button class="button">Default Button</button>\n                        <button class="button button--primary">\n                            Primary Button\n                        </button>\n                        <button class="button button--secondary">\n                            Secondary Button\n                        </button>\n                        <button class="button button--success">\n                            Success Button\n                        </button>\n                        <button class="button button--warning">\n                            Warning Button\n                        </button>\n                        <button class="button button--error">\n                            Error Button\n                        </button>\n                        <button class="button button--info">\n                            Info Button\n                        </button>\n                    </div>\n\n                    <div class="flex flex-wrap gap-4 mt-6 justify-center">\n                        <button class="button" disabled>\n                            Disabled Button\n                        </button>\n                        <button class="button button--primary" disabled>\n                            Disabled Primary\n                        </button>\n                    </div>\n                </div>\n\n                <!-- Advanced Button Variants -->\n                <div class="sample-card">\n                    <h3 class="sample-title">Outline Buttons</h3>\n                    <div class="flex flex-wrap gap-4 justify-center">\n                        <button class="button button--outline">Outline</button>\n                        <button class="button button--outline-secondary">Secondary</button>\n                        <button class="button button--outline-success">Success</button>\n                        <button class="button button--outline-error">Error</button>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Glass Buttons</h3>\n                    <div class="flex flex-wrap gap-4 justify-center">\n                        <button class="button button--glass">Glass Primary</button>\n                        <button class="button button--glass-success">Glass Success</button>\n                        <button class="button button--glass-error">Glass Error</button>\n                        <button class="button button--glass-warning">Glass Warning</button>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Ghost Buttons</h3>\n                    <div class="flex flex-wrap gap-4 justify-center">\n                        <button class="button button--ghost">Ghost Primary</button>\n                        <button class="button button--ghost-success">Ghost Success</button>\n                        <button class="button button--ghost-error">Ghost Error</button>\n                        <button class="button button--ghost-warning">Ghost Warning</button>\n                        <button class="button button--link">Link Style</button>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Loading States</h3>\n                    <div class="flex flex-wrap gap-4 justify-center">\n                        <button class="button button--primary">Normal</button>\n                        <button class="button button--primary" disabled>Disabled</button>\n                        <button class="button button--primary button--loading" aria-label="Loading" style="min-width: 140px;"><span class="button__spinner"></span><span class="button__text">Loading</span></button>\n                        <button class="button button--success button--loading-dots" aria-label="Loading" style="min-width: 140px;"><span class="loading-dot"></span>Processing</button>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Icon Buttons</h3>\n                    <div class="flex flex-wrap gap-4 items-center justify-center">\n                        <button class="button button--primary button--icon button--xs" title="Like" aria-label="Like">\n                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>\n                        </button>\n                        <button class="button button--primary button--icon button--sm" title="Share" aria-label="Share">\n                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>\n                        </button>\n                        <button class="button button--primary button--icon" title="Bookmark" aria-label="Bookmark">\n                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>\n                        </button>\n                        <button class="button button--outline button--icon" title="Settings" aria-label="Settings">\n                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>\n                        </button>\n                        <button class="button button--glass button--icon button--lg" title="Search" aria-label="Search">\n                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>\n                        </button>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Button Sizes</h3>\n                    <div class="flex flex-wrap gap-4 items-center justify-center">\n                        <button class="button button--primary button--xs">Extra Small</button>\n                        <button class="button button--primary button--sm">Small</button>\n                        <button class="button button--primary">Default</button>\n                        <button class="button button--primary button--lg">Large</button>\n                        <button class="button button--primary button--xl">Extra Large</button>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Full Width Button</h3>\n                    <div style="max-width: 400px; margin: 0 auto;">\n                        <button class="button button--primary button--full button--lg">Subscribe to Newsletter</button>\n                    </div>\n                </div>\n\n                <!-- Blog Actions -->\n                <div class="sample-card">\n                    <h3 class="sample-title">Blog Actions</h3>\n                    <div class="flex flex-wrap gap-4 justify-center">\n                        <button class="button button--primary" aria-label="Like this post">\n                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>\n                            Like\n                        </button>\n                        <button class="button button--outline" aria-label="Comment">\n                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>\n                            Comment\n                        </button>\n                        <button class="button button--glass" aria-label="Share">\n                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>\n                            Share\n                        </button>\n                        <button class="button button--ghost" aria-label="Save">\n                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>\n                            Save\n                        </button>\n                    </div>\n                </div>\n\n                <!-- Advanced Pagination System -->\n                <div class="sample-card">\n                    <h3 class="sample-title">Advanced Pagination</h3>\n                    <div class="pagination-container" style="background: var(--theme-bg-surface); border-radius: var(--radius-xl); padding: 1.5rem;">\n                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 1rem;">\n                            <div style="color: var(--theme-text-secondary); font-size: 0.875rem;">\n                                <strong>Results:</strong> 201-300 of 2,847 items\n                            </div>\n                        </div>\n                        <div class="flex flex-wrap gap-2 justify-center items-center" role="navigation" aria-label="Pagination">\n                            <button class="button button--outline button--sm" title="First page" aria-label="First page">\n                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="11 17 6 12 11 7"></polyline><polyline points="18 17 13 12 18 7"></polyline></svg>\n                            </button>\n                            <button class="button button--outline button--sm" title="Previous" aria-label="Previous">\n                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg>\n                            </button>\n                            <button class="button button--outline button--sm">1</button>\n                            <button class="button button--outline button--sm">2</button>\n                            <button class="button button--outline button--sm">3</button>\n                            <button class="button button--primary button--sm" aria-current="page">4</button>\n                            <button class="button button--outline button--sm">5</button>\n                            <span style="padding: 0.5rem; color: var(--theme-text-muted);">...</span>\n                            <button class="button button--outline button--sm">57</button>\n                            <button class="button button--outline button--sm" title="Next" aria-label="Next">\n                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>\n                            </button>\n                            <button class="button button--outline button--sm" title="Last page" aria-label="Last page">\n                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="13 17 18 12 13 7"></polyline><polyline points="6 17 11 12 6 7"></polyline></svg>\n                            </button>\n                        </div>\n                        <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--theme-border-primary); display: flex; justify-content: space-between; align-items: center; font-size: 0.875rem; color: var(--theme-text-muted);">\n                            <div>Page <strong>4</strong> of <strong>57</strong></div>\n                            <div style="display: flex; align-items: center; gap: 0.5rem;">\n                                <span>Progress:</span>\n                                <div class="progress-bar" style="width: 150px;">\n                                    <div class="progress-bar__fill" style="width: 7%;"></div>\n                                </div>\n                                <span>7%</span>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n            </div>\n\n            <!-- Cards -->\n            <div id="cards" class="demo-component-showcase mt-8">\n                <div class="sample-card">\n                    <h3 class="sample-title">Cards</h3>\n\n                    <!-- View Switcher Controls -->\n                    <nav class="cmp-controls" aria-label="View Options" style="margin-bottom: 1.5rem;">\n                        <button class="blk-view-btn active" data-view="grid" aria-pressed="true">\n                            <svg viewBox="0 0 24 24"><path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"></path></svg>\n                            Grid\n                        </button>\n                        <button class="blk-view-btn" data-view="list" aria-pressed="false">\n                            <svg viewBox="0 0 24 24"><path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z"></path></svg>\n                            List\n                        </button>\n                        <button class="blk-view-btn" data-view="gridcompact" aria-pressed="false">\n                            <svg viewBox="0 0 24 24"><path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z"></path></svg>\n                            Compact\n                        </button>\n                        <button class="blk-view-btn" data-view="magazine" aria-pressed="false">\n                            <svg viewBox="0 0 24 24"><path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z"></path></svg>\n                            Magazine\n                        </button>\n                    </nav>\n\n                    <!-- Card Grid -->\n                    <!-- Card Grid -->\n                    <section class="cmp-grid cmp-grid--grid" id="postcardsGrid" aria-live="polite">\n                        ', `
                    </section>
                </div>
            </div>

            <!-- View Switcher Script -->
            <script>
                document.addEventListener('DOMContentLoaded', () => {
                    const grid = document.getElementById('postcardsGrid');
                    if (!grid) return;
                    const viewBtns = document.querySelectorAll('.blk-view-btn');

                    viewBtns.forEach((btn) => {
                        btn.addEventListener('click', () => {
                            const viewMode = btn.dataset.view;
                            viewBtns.forEach((b) => {
                                b.classList.remove('active');
                                b.setAttribute('aria-pressed', 'false');
                            });
                            btn.classList.add('active');
                            btn.setAttribute('aria-pressed', 'true');
                            grid.classList.remove('cmp-grid--grid', 'cmp-grid--list', 'cmp-grid--gridcompact', 'cmp-grid--magazine');
                            grid.classList.add(\`cmp-grid--\${viewMode}\`);
                        });
                    });
                });
            <\/script>

            <!-- Forms -->
            <div id="forms" class="demo-component-showcase mt-8">
                <div class="sample-card">
                    <h3 class="sample-title">Form Elements</h3>
                    <form class="space-y-4">
                        <div class="form-group">
                            <label class="form-label" for="name">Name</label>
                            <input type="text" id="name" class="input" placeholder="Enter your name">
                        </div>

                        <div class="form-group">
                            <label class="form-label" for="email">Email</label>
                            <input type="email" id="email" class="input" placeholder="Enter your email">
                        </div>

                        <div class="form-group">
                            <label class="form-label" for="message">Message</label>
                            <textarea id="message" class="input" rows="4" placeholder="Enter your message"></textarea>
                        </div>

                        <div class="form-group">
                            <label class="form-label" for="select">Select Option</label>
                            <select id="select" class="input">
                                <option>Option 1</option>
                                <option>Option 2</option>
                                <option>Option 3</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <div class="flex items-center gap-3">
                                <input type="checkbox" id="checkbox" class="sample-checkbox">
                                <label for="checkbox">I agree to the terms and
                                    conditions</label>
                            </div>
                        </div>

                        <div class="form-group">
                            <div class="flex items-center gap-3">
                                <input type="radio" id="radio1" name="radio" class="sample-radio">
                                <label for="radio1">Option 1</label>
                            </div>
                            <div class="flex items-center gap-3">
                                <input type="radio" id="radio2" name="radio" class="sample-radio">
                                <label for="radio2">Option 2</label>
                            </div>
                        </div>

                        <div class="form-group">
                            <button type="submit" class="button button--primary">
                                Submit
                            </button>
                            <button type="reset" class="button button--secondary">
                                Reset
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <!-- Topics / DevStacks -->
            <div id="topics" class="demo-component-showcase mt-8">
                <div class="sample-card" style="position: relative;">
                    <h3 class="sample-title">Topic Cards</h3>
                    <p class="sample-text mb-4">
                        A flexible topic card system with expandable tags,
                        themed colors, and responsive layouts.
                    </p>

                    <!-- Theme Toggle -->
                    <button id="topicThemeToggle" class="topic-theme-toggle" aria-label="Toggle Theme">
                        <svg class="icon-sun" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                        </svg>
                        <svg class="icon-moon" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                        </svg>
                    </button>

                    <!-- Search -->
                    <div class="topic-search">
                        <input type="text" id="topicSearchInput" class="topic-search__input" placeholder="Search for stacks, categories, or tags..." autocomplete="off">
                        <svg class="topic-search__icon" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                        <button id="topicViewToggle" class="topic-search__toggle" aria-label="Toggle View Mode">
                            <svg class="view-icon-grid" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
                            </svg>
                        </button>
                        <button id="topicClearSearch" class="topic-search__clear" aria-label="Clear Search">
                            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>

                    <!-- Super Categories Section -->
                    <section style="margin-top: var(--spacing-xl);">
                        <div class="topic-section-header">
                            <div class="topic-section-icon">🚀</div>
                            <div style="display: flex; flex-direction: column; align-items: flex-start;">
                                <h2 style="font-size: 2rem; font-weight: 800; letter-spacing: -0.01em; color: var(--theme-text-primary); margin: 0;">Super Categories</h2>
                                <p style="color: var(--theme-text-muted); font-weight: 500; margin: var(--spacing-xs) 0 0 0;">Core frameworks and development tools.</p>
                            </div>
                        </div>

                        <div id="superCatGrid" class="topic-grid">
                            `, '\n                        </div>\n\n                        <div class="topic-cluster" style="display: flex; flex-wrap: wrap; justify-content: center; align-items: center; margin-top: var(--spacing-lg);">\n                            <button class="topic-btn" id="loadMoreSuper">Show More Super Categories</button>\n                        </div>\n                    </section>\n\n                    <!-- Categories Section -->\n                    <section style="margin-top: var(--spacing-xl);">\n                        <div class="topic-section-header">\n                            <div class="topic-section-icon" style="background: linear-gradient(135deg, #8B5CF6, #06B6D4);">📂</div>\n                            <div style="display: flex; flex-direction: column; align-items: flex-start;">\n                                <h2 style="font-size: 2rem; font-weight: 800; letter-spacing: -0.01em; color: var(--theme-text-primary); margin: 0;">Categories</h2>\n                                <p style="color: var(--theme-text-muted); font-weight: 500; margin: var(--spacing-xs) 0 0 0;">Deep dives by specific topics.</p>\n                            </div>\n                        </div>\n\n                        <div id="categoryGrid" class="topic-grid">\n                            ', '\n                        </div>\n\n                        <div class="topic-cluster" style="display: flex; flex-wrap: wrap; justify-content: center; align-items: center; margin-top: var(--spacing-lg);">\n                            <button class="topic-btn" id="loadMoreCat">Show More Categories</button>\n                        </div>\n                    </section>\n\n                    <!-- Tags Cloud -->\n                    <section style="text-align: center;">\n                        <div class="topic-section-header" style="justify-content: center; margin-bottom: var(--spacing-xl);">\n                            <h2 style="font-size: 2rem; font-weight: 800; color: var(--theme-text-primary); margin: 0;">Tags</h2>\n                        </div>\n                        <div id="tagsCloud" class="topic-tags-cloud" style="gap: 1rem;">\n                            ', `
                        </div>
                    </section>
                </div>
            </div>

            <!-- View Toggle Script for Topics -->
            <script>
                document.addEventListener('DOMContentLoaded', () => {
                    // Topic expand functionality - Row-based expansion (matches Topics.html)
                    document.body.addEventListener('click', (e) => {
                        if (e.target.classList.contains('topic-tags__expand')) {
                            const card = e.target.closest('.topic-card');
                            if (!card) return;

                            const grid = card.closest('.topic-grid');
                            const wrapper = card.querySelector('.topic-tags__wrapper');
                            const isExpanded = wrapper.classList.contains('is-expanded');

                            // Row Expansion Logic - find all cards in the same row
                            const cardTop = card.offsetTop;
                            const cardsInRow = Array.from(
                                grid.querySelectorAll('.topic-card:not(.topic-hidden)')
                            ).filter((c) => Math.abs(c.offsetTop - cardTop) < 10);

                            const nextState = !isExpanded;

                            cardsInRow.forEach((c) => {
                                const w = c.querySelector('.topic-tags__wrapper');
                                const b = c.querySelector('.topic-tags__expand');
                                if (w && b) {
                                    if (nextState) {
                                        w.classList.add('is-expanded');
                                        b.textContent = 'Show less';
                                        b.setAttribute('aria-expanded', 'true');
                                    } else {
                                        w.classList.remove('is-expanded');
                                        b.textContent = \`+\${b.dataset.count} more\`;
                                        b.setAttribute('aria-expanded', 'false');
                                    }
                                }
                            });
                        }
                    });

                    const html = document.documentElement;
                    const superGrid = document.getElementById('superCatGrid');
                    const catGrid = document.getElementById('categoryGrid');
                    const tagsCloud = document.getElementById('tagsCloud');
                    const searchInput = document.getElementById('topicSearchInput');
                    const clearBtn = document.getElementById('topicClearSearch');
                    const viewToggle = document.getElementById('topicViewToggle');
                    const themeToggle = document.getElementById('topicThemeToggle');
                    const loadMoreSuper = document.getElementById('loadMoreSuper');
                    const loadMoreCat = document.getElementById('loadMoreCat');

                    // Theme Toggle
                    if (themeToggle) {
                        themeToggle.addEventListener('click', () => {
                            const current = html.getAttribute('data-theme');
                            const newTheme = current === 'dark' ? 'light' : 'dark';
                            html.setAttribute('data-theme', newTheme);
                            localStorage.setItem('topic-theme', newTheme);
                        });

                        // Restore theme
                        const savedTheme = localStorage.getItem('topic-theme') || 'light';
                        html.setAttribute('data-theme', savedTheme);
                    }

                    // Search Functionality
                    if (searchInput && clearBtn) {
                        searchInput.addEventListener('input', (e) => {
                            const query = e.target.value.toLowerCase();
                            const hasQuery = query.length > 0;
                            clearBtn.classList.toggle('visible', hasQuery);

                            // Filter super categories
                            if (superGrid) {
                                superGrid.querySelectorAll('.topic-card').forEach(card => {
                                    const searchText = card.getAttribute('data-search') || '';
                                    card.classList.toggle('topic-hidden', hasQuery && !searchText.includes(query));
                                });
                            }

                            // Filter categories
                            if (catGrid) {
                                catGrid.querySelectorAll('.topic-card').forEach(card => {
                                    const searchText = card.getAttribute('data-search') || '';
                                    card.classList.toggle('topic-hidden', hasQuery && !searchText.includes(query));
                                });
                            }

                            // Filter tags cloud
                            if (tagsCloud) {
                                tagsCloud.querySelectorAll('.topic-tag').forEach(tag => {
                                    const text = tag.textContent.toLowerCase();
                                    tag.style.display = (hasQuery && !text.includes(query)) ? 'none' : 'inline-block';
                                });
                            }
                        });

                        clearBtn.addEventListener('click', () => {
                            searchInput.value = '';
                            searchInput.focus();

                            // Show all cards
                            if (superGrid) superGrid.querySelectorAll('.topic-card').forEach(card => card.classList.remove('topic-hidden'));
                            if (catGrid) catGrid.querySelectorAll('.topic-card').forEach(card => card.classList.remove('topic-hidden'));
                            if (tagsCloud) tagsCloud.querySelectorAll('.topic-tag').forEach(tag => tag.style.display = 'inline-block');

                            clearBtn.classList.remove('visible');
                        });
                    }

                    // View Toggle (Grid/Compact)
                    if (viewToggle && superGrid && catGrid) {
                        viewToggle.addEventListener('click', () => {
                            const isCompact = superGrid.classList.contains('topic-grid--compact');

                            if (isCompact) {
                                superGrid.classList.remove('topic-grid--compact');
                                catGrid.classList.remove('topic-grid--compact');
                                viewToggle.innerHTML = \`<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
                                </svg>\`;
                                localStorage.setItem('topic-view', 'grid');
                            } else {
                                superGrid.classList.add('topic-grid--compact');
                                catGrid.classList.add('topic-grid--compact');
                                viewToggle.innerHTML = \`<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
                                </svg>\`;
                                localStorage.setItem('topic-view', 'compact');
                            }
                        });

                        // Restore view mode
                        const savedView = localStorage.getItem('topic-view') || 'grid';
                        if (savedView === 'compact') {
                            superGrid.classList.add('topic-grid--compact');
                            catGrid.classList.add('topic-grid--compact');
                            viewToggle.innerHTML = \`<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
                            </svg>\`;
                        }
                    }

                    // Load More Functionality
                    if (loadMoreSuper) {
                        loadMoreSuper.addEventListener('click', () => {
                            // Show next 6 hidden super categories
                            const hiddenCards = superGrid.querySelectorAll('.topic-card.topic-hidden');
                            hiddenCards.forEach((card, index) => {
                                if (index < 6) {
                                    card.classList.remove('topic-hidden');
                                }
                            });
                            // Hide button if no more hidden cards
                            const remainingHidden = superGrid.querySelectorAll('.topic-card.topic-hidden');
                            if (remainingHidden.length === 0) {
                                loadMoreSuper.style.display = 'none';
                            }
                        });
                    }

                    if (loadMoreCat) {
                        loadMoreCat.addEventListener('click', () => {
                            // Show next 6 hidden categories
                            const hiddenCards = catGrid.querySelectorAll('.topic-card.topic-hidden');
                            hiddenCards.forEach((card, index) => {
                                if (index < 6) {
                                    card.classList.remove('topic-hidden');
                                }
                            });
                            // Hide button if no more hidden cards
                            const remainingHidden = catGrid.querySelectorAll('.topic-card.topic-hidden');
                            if (remainingHidden.length === 0) {
                                loadMoreCat.style.display = 'none';
                            }
                        });
                    }
                });
            </section>

            <!-- Navigation -->
            <div id="navigation" class="demo-component-showcase mt-8">
                <div class="sample-card">
                    <h3 class="sample-title">Navigation Components</h3>

                    <h4 class="text-font-size-lg font-semibold mb-4">
                        Tabs Navigation
                    </h4>
                    <nav class="navigation navigation--tabs">
                        <ul class="navigation__list">
                            <li class="navigation__item">
                                <a href="#" class="navigation__link navigation__link--active">Tab 1</a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link">Tab 2</a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link">Tab 3</a>
                            </li>
                        </ul>
                    </nav>

                    <h4 class="text-font-size-lg font-semibold mb-4 mt-8">
                        Breadcrumb Navigation
                    </h4>
                    <nav class="navigation navigation--breadcrumb">
                        <ul class="navigation__list">
                            <li class="navigation__item">
                                <a href="#" class="navigation__link">Home</a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link">Components</a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link">Navigation</a>
                            </li>
                        </ul>
                    </nav>

                    <h4 class="text-font-size-lg font-semibold mb-4 mt-8">
                        Pagination
                    </h4>
                    <nav class="navigation navigation--pagination">
                        <ul class="navigation__list">
                            <li class="navigation__item">
                                <a href="#" class="navigation__link navigation__link--disabled">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="15 18 9 12 15 6"></polyline>
                                    </svg>
                                </a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link navigation__link--active" aria-label="Page 1">1</a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link" aria-label="Page 2">2</a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link" aria-label="Page 3">3</a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="9 18 15 12 9 6"></polyline>
                                    </svg>
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>

            <!-- Tags -->
            <div class="demo-component-showcase mt-8">
                <div class="sample-card">
                    <h3 class="sample-title">Tags</h3>

                    <h4 class="text-font-size-lg font-semibold mb-4">
                        Basic Tags
                    </h4>
                    <div class="tags">
                        <span class="tag">Default Tag</span>
                        <span class="tag tag--primary">Primary Tag</span>
                        <span class="tag tag--secondary">Secondary Tag</span>
                        <span class="tag tag--success">Success Tag</span>
                        <span class="tag tag--warning">Warning Tag</span>
                        <span class="tag tag--error">Error Tag</span>
                        <span class="tag tag--info">Info Tag</span>
                    </div>

                    <h4 class="text-font-size-lg font-semibold mb-4 mt-8">
                        Category Tags
                    </h4>
                    <div class="tags">
                        <span class="tag tag--cat">Category</span>
                        <span class="tag tag--tag">Tag</span>
                        <span class="tag tag--author">Author</span>
                        <span class="tag tag--year">Year</span>
                        <span class="tag tag--super-cat">Super Category</span>
                        <span class="tag tag--pop">Popular</span>
                    </div>

                    <h4 class="text-font-size-lg font-semibold mb-4 mt-8">
                        Cute Cat Super Categories
                    </h4>
                    <p class="sample-text mb-4">Soft pastel category buttons with theme-aware colors. Click to toggle active state.</p>
                    <div class="flex flex-wrap gap-3">
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-tech-hue, 210);" aria-pressed="false">
                            Technology
                        </button>
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-design-hue, 280);" aria-pressed="false">
                            Design
                        </button>
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-business-hue, 340);" aria-pressed="false">
                            Business
                        </button>
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-lifestyle-hue, 30);" aria-pressed="false">
                            Lifestyle
                        </button>
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-science-hue, 120);" aria-pressed="false">
                            Science
                        </button>
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-health-hue, 180);" aria-pressed="false">
                            Health
                        </button>
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-education-hue, 260);" aria-pressed="false">
                            Education
                        </button>
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-entertainment-hue, 300);" aria-pressed="false">
                            Entertainment
                        </button>
                    </div>

                    <h4 class="text-font-size-lg font-semibold mb-4 mt-8">
                        Removable Tags
                    </h4>
                    <div class="tags">
                        <span class="tag tag--removable">
                            Removable Tag
                            <button class="tag__remove" aria-label="Remove tag">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </span>
                        <span class="tag tag--removable">
                            Another Tag
                            <button class="tag__remove" aria-label="Remove tag">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </span>
                    </div>
                </div>
            </div>

            <!-- Alerts -->
            <div class="demo-component-showcase mt-8">
                <div class="sample-card">
                    <h3 class="sample-title">Alerts</h3>

                    <div class="alert alert--success">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                        <div>
                            <h4 class="font-semibold">Success</h4>
                            <p>
                                Your changes have been saved successfully.
                            </p>
                        </div>
                    </div>

                    <div class="alert alert--warning">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path
                                d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z">
                            </path>
                            <line x1="12" y1="9" x2="12" y2="13"></line>
                            <line x1="12" y1="17" x2="12.01" y2="17"></line>
                        </svg>
                        <div>
                            <h4 class="font-semibold">Warning</h4>
                            <p>
                                Please review your changes before
                                proceeding.
                            </p>
                        </div>
                    </div>

                    <div class="alert alert--error">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="15" y1="9" x2="9" y2="15"></line>
                            <line x1="9" y1="9" x2="15" y2="15"></line>
                        </svg>
                        <div>
                            <h4 class="font-semibold">Error</h4>
                            <p>
                                There was an error processing your request.
                            </p>
                        </div>
                    </div>

                    <div class="alert alert--info">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="16" x2="12" y2="12"></line>
                            <line x1="12" y1="8" x2="12.01" y2="8"></line>
                        </svg>
                        <div>
                            <h4 class="font-semibold">Information</h4>
                            <p>Here's some useful information for you.</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Progress Bars -->
            <div class="demo-component-showcase mt-8">
                <div class="sample-card">
                    <h3 class="sample-title">Progress Bars</h3>

                    <div class="space-y-4">
                        <div>
                            <div class="flex justify-between mb-2">
                                <span>Default Progress</span>
                                <span>65%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-bar__fill" style="width: 65%"></div>
                            </div>
                        </div>

                        <div>
                            <div class="flex justify-between mb-2">
                                <span>Success Progress</span>
                                <span>80%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-bar__fill progress-bar__fill--success" style="width: 80%"></div>
                            </div>
                        </div>

                        <div>
                            <div class="flex justify-between mb-2">
                                <span>Warning Progress</span>
                                <span>45%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-bar__fill progress-bar__fill--warning" style="width: 45%"></div>
                            </div>
                        </div>

                        <div>
                            <div class="flex justify-between mb-2">
                                <span>Error Progress</span>
                                <span>25%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-bar__fill progress-bar__fill--error" style="width: 25%"></div>
                            </div>
                        </div>

                        <div>
                            <div class="flex justify-between mb-2">
                                <span>Info Progress</span>
                                <span>90%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-bar__fill progress-bar__fill--info" style="width: 90%"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Layout Section -->
        <section id="layout" class="sample-section" aria-labelledby="layout-heading">
            <h2 id="layout-heading" class="sample-title">Layout System</h2>
            <p class="sample-text mb-4">
                Our layout system follows Cube CSS architecture with composition
                patterns, block components, and utility classes working together.
            </p>

            <!-- Surface Component Examples -->
            <div class="sample-card">
                <h3 class="sample-title">Surface Component (Block)</h3>
                <p class="sample-text mb-4">Reusable content wrapper with built-in theming, gradients, and variants.</p>
                <div class="flex flex-col md:flex-row gap-4 flex-wrap">
                    <div class="surface surface--flat flex-1">
                        <h4 class="font-semibold mb-2">Flat Surface</h4>
                        <p class="text-sm theme-text-secondary">Simple bordered surface with solid background.</p>
                    </div>
                    <div class="surface surface--elevated flex-1">
                        <h4 class="font-semibold mb-2">Elevated Surface</h4>
                        <p class="text-sm theme-text-secondary">With gradient and subtle shadow.</p>
                    </div>
                    <div class="surface surface--outlined flex-1">
                        <h4 class="font-semibold mb-2">Outlined Surface</h4>
                        <p class="text-sm theme-text-secondary">Transparent background with border only.</p>
                    </div>
                </div>
            </div>

            <!-- Box Component Examples -->
            <div class="sample-card">
                <h3 class="sample-title">Box Component (Block)</h3>
                <p class="sample-text mb-4">Lightweight content wrapper with padding and border variants.</p>
                <div class="flex flex-wrap gap-4">
                    <div class="box box--bordered" style="flex: 1; min-width: 200px;">
                        <h4 class="font-semibold mb-2">Bordered Box</h4>
                        <p class="text-sm theme-text-secondary">For card-like content sections.</p>
                    </div>
                    <div class="box box--shadow" style="flex: 1; min-width: 200px;">
                        <h4 class="font-semibold mb-2">Shadow Box</h4>
                        <p class="text-sm theme-text-secondary">With elevation for emphasis.</p>
                    </div>
                </div>
            </div>

            <!-- Grid Layout Examples -->
            <div class="sample-card">
                <h3 class="sample-title">Grid Layout (Utility + Composition)</h3>
                <p class="sample-text mb-4">Responsive grids using utility classes with surface items.</p>
                <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div class="surface surface--flat surface--radius-md p-4">
                        <span class="tag tag--cat">Grid Item 1</span>
                        <p class="mt-2 text-sm">Responsive grid with Surface blocks.</p>
                    </div>
                    <div class="surface surface--flat surface--radius-md p-4">
                        <span class="tag tag--cat">Grid Item 2</span>
                        <p class="mt-2 text-sm">Adapts from 1 to 3 columns.</p>
                    </div>
                    <div class="surface surface--flat surface--radius-md p-4">
                        <span class="tag tag--cat">Grid Item 3</span>
                        <p class="mt-2 text-sm">Uses Surface for consistent styling.</p>
                    </div>
                </div>
            </div>

            <!-- Flexbox Layout Examples -->
            <div class="sample-card">
                <h3 class="sample-title">Flexbox Layout (Utility)</h3>
                <p class="sample-text mb-4">Flexible layouts with alignment and gap utilities.</p>
                <div class="flex flex-col md:flex-row justify-between items-center gap-4 p-4 surface surface--flat">
                    <div class="surface surface--filled p-4 text-center" style="flex: 1;">
                        <span class="tag tag--author">Flex Item 1</span>
                        <p class="mt-2 text-sm">With justify-between</p>
                    </div>
                    <div class="surface surface--filled p-4 text-center" style="flex: 1;">
                        <span class="tag tag--author">Flex Item 2</span>
                        <p class="mt-2 text-sm">Responsive flex row</p>
                    </div>
                    <div class="surface surface--filled p-4 text-center" style="flex: 1;">
                        <span class="tag tag--author">Flex Item 3</span>
                        <p class="mt-2 text-sm">Items centered vertically</p>
                    </div>
                </div>
            </div>

            <!-- Spacing Utilities Examples -->
            <div class="sample-card">
                <h3 class="sample-title">Spacing Utilities</h3>
                <p class="sample-text mb-4">Single-purpose spacing classes for precise control.</p>
                <div class="flex flex-col gap-4">
                    <div class="surface surface--flat p-4">
                        <h4 class="font-semibold mb-2">Vertical Spacing (flex-col + gap)</h4>
                        <p class="text-sm theme-text-secondary">Use .flex.flex-col with .gap-* for vertical lists.</p>
                    </div>
                    <div class="surface surface--flat p-4">
                        <h4 class="font-semibold mb-2">Individual Margins</h4>
                        <p class="text-sm theme-text-secondary">Use .mt-*, .mb-*, .ml-*, .mr-* for specific control.</p>
                    </div>
                    <div class="surface surface--flat p-4">
                        <h4 class="font-semibold mb-2">Auto Margins</h4>
                        <p class="text-sm theme-text-secondary">Use .mx-auto for centering, .mt-auto for push to bottom.</p>
                    </div>
                </div>
            </div>

            <!-- Prose Composition Example -->
            <div class="sample-card">
                <h3 class="sample-title">Prose Composition</h3>
                <p class="sample-text mb-4">Typography-optimized content wrapper for long-form text.</p>
                <div class="prose surface surface--flat p-6 max-width-prose">
                    <h4>Why Use Prose?</h4>
                    <p>The prose composition handles typography rhythm, line length constraints, and automatic spacing between elements.</p>
                    <ul>
                        <li>Optimal reading line length (65-75 chars)</li>
                        <li>Automatic heading margins</li>
                        <li>List spacing normalization</li>
                        <li>Quote and code block styling</li>
                    </ul>
                    <p>Combined with Surface for beautiful, readable content sections.</p>
                </div>
            </div>
        </section>

        <!-- Themes Section -->
        <section id="themes" class="sample-section" aria-labelledby="themes-heading">
            <h2 id="themes-heading" class="sample-title">Theme System</h2>
            <p class="sample-text mb-4">
                Our theme system provides multiple color schemes with
                consistent design language.
            </p>

            <div class="sample-card">
                <h3 class="sample-title">Available Themes</h3>
                <p class="sample-text mb-4">
                    Click the theme buttons at the bottom right to switch
                    between themes:
                </p>
                <ul class="flex flex-col gap-2">
                    <li>
                        <strong>Light:</strong> Clean, bright theme with
                        high contrast
                    </li>
                    <li>
                        <strong>Dark:</strong> Dark theme with reduced eye
                        strain
                    </li>
                    <li>
                        <strong>Dracula:</strong> Popular dark theme with
                        purple accents
                    </li>
                    <li>
                        <strong>Peachoff:</strong> Warm, peach-colored theme
                    </li>
                    <li>
                        <strong>Purplegems:</strong> Elegant purple theme
                    </li>
                    <li>
                        <strong>Blue Professional:</strong> Corporate blue
                        theme
                    </li>
                    <li>
                        <strong>Green Forest:</strong> Natural green theme
                    </li>
                    <li>
                        <strong>Accessible:</strong> High contrast theme for
                        accessibility
                    </li>
                </ul>
            </div>

            <div class="sample-card">
                <h3 class="sample-title">Theme Features</h3>
                <div class="demo-grid">
                    <div>
                        <h4 class="text-font-size-lg font-semibold mb-2">
                            Consistent Design
                        </h4>
                        <p>
                            All themes maintain consistent spacing,
                            typography, and component behavior while
                            changing colors and accents.
                        </p>
                    </div>
                    <div>
                        <h4 class="text-font-size-lg font-semibold mb-2">
                            Semantic Colors
                        </h4>
                        <p>
                            Themes provide semantic color variables for
                            success, warning, error, and info states that
                            work across all themes.
                        </p>
                    </div>
                    <div>
                        <h4 class="text-font-size-lg font-semibold mb-2">
                            Category Colors
                        </h4>
                        <p>
                            Each theme includes category-specific colors for
                            content types like categories, tags, authors,
                            and more.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Code Examples Section -->
        <section class="sample-section" aria-labelledby="code-examples-heading">
            <h2 id="code-examples-heading" class="sample-title">Code Examples</h2>
            <p class="sample-text mb-4">
                Our code highlighting system provides syntax highlighting
                for multiple programming languages.
            </p>

            <div class="sample-card">
                <h3 class="sample-title">CSS Example</h3>
                <div class="code-block code-block--multiline">
                    <div class="code-block__header">
                        <div class="code-block__language">
                            <div class="code-block__language-indicator"></div>
                            CSS
                        </div>
                        <div class="code-block__actions">
                            <button class="code-block__copy" aria-label="Copy code" title="Copy code">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                    <!-- eslint-disable -->
                    <pre class="code-block__content"><code class="language-css">/* Example code - SVG in CSS */
                                    &lt;path
                                        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"&gt;
                                    &lt;/path&gt;
                                    &lt;rect x="2" y="9" width="4" height="12"&gt;&lt;/rect&gt;
                                    &lt;circle cx="4" cy="4" r="2"&gt;&lt;/circle&gt;
                                &lt;/svg&gt;</code></pre>
                    <!-- eslint-enable -->
                        </div>
                    </div>
            </section>

            <!-- Theme Switcher buttons removed - maintained for accessibility-menu functionality -->

            <!-- Back to Top Button -->
            <button class="demo-to-top button button--primary" id="toTop" aria-label="Back to top">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polyline points="18 15 12 9 6 15"></polyline>
                </svg>
            </button>

            <script is:inline defer>
              // Cute Cat Soft Button Toggle
              document.querySelectorAll('.super-cat-soft').forEach(btn => {
                btn.addEventListener('click', () => {
                  const pressed = btn.getAttribute('aria-pressed') === 'true';
                  btn.setAttribute('aria-pressed', !pressed ? 'true' : 'false');
                });
              });
            <\/script>

            <!-- Additional Components Section -->
            <section id="additional-components" class="sample-section" aria-labelledby="additional-components-heading">
                <h2 id="additional-components-heading" class="sample-title">Additional Components</h2>
                <p class="sample-text mb-4">These components are available in the blocks directory.</p>

                <!-- Search -->
                <div class="sample-card">
                    <h3 class="sample-title">Search Component</h3>
        <div class="search">
            <form class="search__form" role="search">
                <div class="search__input-wrapper">
                    <svg class="search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <input type="search" class="search__input" placeholder="Search..." aria-label="Search site">
                </div>
            </form>
        </div>
    </div>

    <!-- Sidebar -->
    <div class="sample-card">
        <h3 class="sample-title">Sidebar Component</h3>
        <p class="sample-text mb-4">Flexible sidebar with sections for categories, tags, TOC, author info, and more.</p>
        <div class="flex flex-col lg:flex-row gap-6">
            <!-- Basic Sidebar -->
            <aside class="sidebar" style="max-width: 300px;">
                <!-- Categories Section -->
                <div class="sidebar__section">
                    <div class="sidebar__section-header">
                        <h4 class="sidebar__section-title">Categories</h4>
                    </div>
                    <div class="sidebar__section-content">
                        <ul class="sidebar__categories-list">
                            <li class="sidebar__categories-item">
                                <a href="#" class="sidebar__categories-link">
                                    <span class="sidebar__categories-name">Technology</span>
                                    <span class="sidebar__categories-count">42</span>
                                </a>
                            </li>
                            <li class="sidebar__categories-item">
                                <a href="#" class="sidebar__categories-link sidebar__categories-link--active">
                                    <span class="sidebar__categories-name">Design</span>
                                    <span class="sidebar__categories-count">28</span>
                                </a>
                            </li>
                            <li class="sidebar__categories-item">
                                <a href="#" class="sidebar__categories-link">
                                    <span class="sidebar__categories-name">Business</span>
                                    <span class="sidebar__categories-count">15</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <!-- Tags Section -->
                <div class="sidebar__section">
                    <div class="sidebar__section-header">
                        <h4 class="sidebar__section-title">Tags</h4>
                    </div>
                    <div class="sidebar__section-content">
                        <ul class="sidebar__tags-cloud-list">
                            <li class="sidebar__tags-cloud-item">
                                <a href="#" class="sidebar__tags-cloud-link">JavaScript</a>
                            </li>
                            <li class="sidebar__tags-cloud-item">
                                <a href="#" class="sidebar__tags-cloud-link">CSS</a>
                            </li>
                            <li class="sidebar__tags-cloud-item">
                                <a href="#" class="sidebar__tags-cloud-link">Astro</a>
                            </li>
                            <li class="sidebar__tags-cloud-item">
                                <a href="#" class="sidebar__tags-cloud-link">React</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </aside>

            <!-- Sidebar Features -->
            <div class="flex-1">
                <h4 class="font-semibold mb-4">Available Components</h4>
                <div class="flex flex-col gap-3">
                    <div class="surface surface--flat p-4">
                        <h5 class="font-semibold mb-1">.sidebar--sticky</h5>
                        <p class="text-sm theme-text-secondary">Stays visible while scrolling with custom scrollbar</p>
                    </div>
                    <div class="surface surface--flat p-4">
                        <h5 class="font-semibold mb-1">.sidebar--collapsible</h5>
                        <p class="text-sm theme-text-secondary">Collapses sections on mobile devices</p>
                    </div>
                    <div class="surface surface--flat p-4">
                        <h5 class="font-semibold mb-1">.sidebar__toc</h5>
                        <p class="text-sm theme-text-secondary">Table of contents with nested levels</p>
                    </div>
                    <div class="surface surface--flat p-4">
                        <h5 class="font-semibold mb-1">.sidebar__author</h5>
                        <p class="text-sm theme-text-secondary">Author bio with stats and social links</p>
                    </div>
                    <div class="surface surface--flat p-4">
                        <h5 class="font-semibold mb-1">.sidebar__newsletter</h5>
                        <p class="text-sm theme-text-secondary">Newsletter signup with gradient background</p>
                    </div>
                    <div class="surface surface--flat p-4">
                        <h5 class="font-semibold mb-1">.sidebar__recent-posts</h5>
                        <p class="text-sm theme-text-secondary">Recent posts list with meta information</p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Comments -->
    <div class="sample-card">
        <h3 class="sample-title">Comments Component</h3>
        <div class="comments">
            <div class="comments__header">
                <h4 class="comments__title">Comments</h4>
                <span class="comments__count">2 comments</span>
            </div>
            <article class="comment">
                <div class="comment__avatar">
                    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23555'%3E%3Ccircle cx='12' cy='8' r='4'/%3E%3Cpath d='M4 20c0-4 4-6 8-6s8 2 8 6'/%3E%3C/svg%3E" alt="User">
                </div>
                <div class="comment__content">
                    <div class="comment__header">
                        <span class="comment__author">Sarah Johnson</span>
                        <time class="comment__date">Dec 28, 2024</time>
                    </div>
                    <div class="comment__body">
                        <p>Great article!</p>
                    </div>
                </div>
            </article>
        </div>
    </div>

    <!-- Article -->
    <div class="sample-card">
        <h3 class="sample-title">Article Component</h3>
        <article class="article">
            <header class="article__header">
                <div class="article__meta">
                    <span class="article__category tag tag--cat">Tutorial</span>
                </div>
                <h1 class="article__title">Building Modern Web Applications</h1>
                <p class="article__excerpt">Learn how to create beautiful, responsive web applications using modern CSS.</p>
            </header>
            <div class="article__body">
                <p class="article__paragraph">This is a sample article demonstrating the article component styles.</p>
            </div>
        </article>
    </div>
</section>

</section></main>`], ["\n    \n    ", '<div class="scroll-indicator" id="scrollIndicator" role="progressbar" aria-label="Scroll progress"></div>\n\n    \n    <main class="sample-content">\n        <!-- Announcement Banner -->\n        <div class="demo-announcement">\n            🎉 This is a comprehensive demo of our Cube CSS architecture.\n            <a href="#components">Explore components</a> or\n            <a href="#themes">switch themes</a> to see the full power!\n        </div>\n\n        <!-- Hero Section -->\n        <section class="sample-header">\n            <h1 class="sample-title">Cube CSS Architecture Demo</h1>\n            <p class="sample-subtitle">\n                A comprehensive showcase of our robust, scalable CSS system\n                for tech blogging websites\n            </p>\n        </section>\n\n        <!-- Table of Contents -->\n        <nav class="sample-toc" aria-label="Table of contents">\n            <h2 class="sample-toc__title">Contents</h2>\n            <ul class="sample-toc__list">\n                <li class="sample-toc__item"><a href="#typography" class="sample-toc__link">Typography System</a></li>\n                <li class="sample-toc__item"><a href="#colors" class="sample-toc__link">Color System</a></li>\n                <li class="sample-toc__item"><a href="#components" class="sample-toc__link">Component System</a></li>\n                <li class="sample-toc__item"><a href="#layout" class="sample-toc__link">Layout System</a></li>\n                <li class="sample-toc__item"><a href="#themes" class="sample-toc__link">Theme System</a></li>\n                <li class="sample-toc__item"><a href="#additional-components" class="sample-toc__link">Additional Components</a></li>\n            </ul>\n        </nav>\n\n        <!-- Typography Section -->\n        <section id="typography" class="sample-section" aria-labelledby="typography-heading">\n            <h2 id="typography-heading" class="sample-title">Typography System</h2>\n            <p class="sample-text mb-4">\n                Our typography system provides a consistent visual hierarchy\n                with responsive font sizes and multiple font families.\n            </p>\n\n            <div class="demo-grid">\n                <div class="sample-card">\n                    <h3 class="sample-title">Font Sizes</h3>\n                    <div class="demo-typography-scale">\n                        <p class="text-font-size-xs">\n                            Extra Small Text (0.75rem)\n                        </p>\n                        <p class="text-font-size-sm">\n                            Small Text (0.875rem)\n                        </p>\n                        <p class="text-font-size-base">Base Text (1rem)</p>\n                        <p class="text-font-size-lg">\n                            Large Text (1.125rem)\n                        </p>\n                        <p class="text-font-size-xl">\n                            Extra Large Text (1.25rem)\n                        </p>\n                        <p class="text-font-size-2xl">2XL Text (1.5rem)</p>\n                        <p class="text-font-size-3xl">\n                            3XL Text (1.875rem)\n                        </p>\n                        <p class="text-font-size-4xl">4XL Text (2.25rem)</p>\n                        <p class="text-font-size-5xl">5XL Text (3rem)</p>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Line Heights</h3>\n                    <div class="demo-typography-scale">\n                        <p class="text-line-height-tight">\n                            Tight line height (1.25)\n                        </p>\n                        <p class="text-line-height-snug">\n                            Snug line height (1.375)\n                        </p>\n                        <p class="text-line-height-normal">\n                            Normal line height (1.5)\n                        </p>\n                        <p class="text-line-height-relaxed">\n                            Relaxed line height (1.625)\n                        </p>\n                        <p class="text-line-height-loose">\n                            Loose line height (2)\n                        </p>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Letter Spacing</h3>\n                    <div class="demo-typography-scale">\n                        <p class="text-letter-spacing-tight">\n                            Tight letter spacing (-0.025em)\n                        </p>\n                        <p class="text-letter-spacing-normal">\n                            Normal letter spacing (0)\n                        </p>\n                        <p class="text-letter-spacing-wide">\n                            Wide letter spacing (0.025em)\n                        </p>\n                    </div>\n                </div>\n            </div>\n\n            <div class="sample-card">\n                <h3 class="sample-title">Font Families</h3>\n                <div class="demo-typography-scale">\n                    <p class="font-sans">\n                        Sans Font (Inter) - The quick brown fox jumps over\n                        the lazy dog\n                    </p>\n                    <p class="font-secondary">\n                        Secondary Font (Poppins) - The quick brown fox jumps\n                        over the lazy dog\n                    </p>\n                    <p class="font-display">\n                        Display Font (Sora) - The quick brown fox jumps over\n                        the lazy dog\n                    </p>\n                    <p class="font-mono">\n                        Mono Font (JetBrains Mono) - The quick brown fox\n                        jumps over the lazy dog\n                    </p>\n                    <p class="font-technical">\n                        Technical Font (Roboto Flex) - The quick brown fox\n                        jumps over the lazy dog\n                    </p>\n                </div>\n            </div>\n        </section>\n\n        <!-- Colors Section -->\n        <section id="colors" class="sample-section" aria-labelledby="colors-heading">\n            <h2 id="colors-heading" class="sample-title">Color System</h2>\n            <p class="sample-text mb-4">\n                Our color system provides a comprehensive palette with theme\n                variants and semantic color categories.\n            </p>\n\n            <div class="sample-card">\n                <h3 class="sample-title">Theme Colors</h3>\n                <div class="demo-color-grid" style="content-visibility: auto; contain-intrinsic-size: 120px;">\n                    <div class="demo-color-swatch theme-color-primary-bg" style="color: var(--theme-color-on-primary)">\n                        Primary\n                    </div>\n                    <div class="demo-color-swatch theme-color-secondary-bg" style="color: var(--theme-color-on-secondary)">\n                        Secondary\n                    </div>\n                    <div class="demo-color-swatch theme-color-accent-bg" style="color: var(--theme-color-on-accent)">\n                        Accent\n                    </div>\n                    <div class="demo-color-swatch theme-color-success-bg" style="color: var(--theme-color-on-success)">\n                        Success\n                    </div>\n                    <div class="demo-color-swatch theme-color-warning-bg" style="color: var(--theme-color-on-warning)">\n                        Warning\n                    </div>\n                    <div class="demo-color-swatch theme-color-error-bg" style="color: var(--theme-color-on-error)">\n                        Error\n                    </div>\n                    <div class="demo-color-swatch theme-color-info-bg" style="color: var(--theme-color-on-info)">\n                        Info\n                    </div>\n                </div>\n            </div>\n\n            <div class="sample-card">\n                <h3 class="sample-title">Background Colors</h3>\n                <div class="demo-color-grid demo-color-grid--bordered" style="content-visibility: auto; contain-intrinsic-size: 120px;">\n                    <div class="demo-color-swatch theme-bg-primary">\n                        Primary\n                    </div>\n                    <div class="demo-color-swatch theme-bg-surface">\n                        Surface\n                    </div>\n                    <div class="demo-color-swatch theme-bg-surface-secondary">\n                        Surface Secondary\n                    </div>\n                    <div class="demo-color-swatch theme-bg-surface-tertiary">\n                        Surface Tertiary\n                    </div>\n                </div>\n            </div>\n\n            <div class="sample-card">\n                <h3 class="sample-title">Text Colors</h3>\n                <div class="demo-color-grid demo-color-grid--bordered" style="content-visibility: auto; contain-intrinsic-size: 120px;">\n                    <div class="demo-color-swatch theme-bg-primary">\n                        Primary Text\n                    </div>\n                    <div class="demo-color-swatch theme-bg-primary" style="color: var(--theme-text-secondary)">\n                        Secondary Text\n                    </div>\n                    <div class="demo-color-swatch theme-bg-primary" style="color: var(--theme-text-muted)">\n                        Muted Text\n                    </div>\n                    <div class="demo-color-swatch theme-bg-surface-tertiary">\n                        Inverse Text (on Surface)\n                    </div>\n                </div>\n            </div>\n\n            <div class="sample-card">\n                <h3 class="sample-title">Category Colors</h3>\n                <div class="demo-color-grid">\n                    <div class="demo-color-swatch demo-color-swatch--cat">\n                        Category\n                    </div>\n                    <div class="demo-color-swatch demo-color-swatch--tag">\n                        Tag\n                    </div>\n                    <div class="demo-color-swatch demo-color-swatch--author">\n                        Author\n                    </div>\n                    <div class="demo-color-swatch demo-color-swatch--year">\n                        Year\n                    </div>\n                    <div class="demo-color-swatch demo-color-swatch--super-cat">\n                        Super Category\n                    </div>\n                    <div class="demo-color-swatch demo-color-swatch--pop">\n                        Popular\n                    </div>\n                </div>\n            </div>\n        </section>\n\n        <!-- Components Section -->\n        <section id="components" class="sample-section" aria-labelledby="components-heading">\n            <h2 id="components-heading" class="sample-title">Component System</h2>\n            <p class="sample-text mb-4">\n                Our component system provides reusable UI elements with\n                multiple variants and states.\n            </p>\n\n            <!-- Buttons -->\n            <div id="buttons" class="demo-component-showcase">\n                <div class="sample-card">\n                    <h3 class="sample-title">Buttons</h3>\n                    <div class="flex flex-wrap gap-4 justify-center">\n                        <button class="button">Default Button</button>\n                        <button class="button button--primary">\n                            Primary Button\n                        </button>\n                        <button class="button button--secondary">\n                            Secondary Button\n                        </button>\n                        <button class="button button--success">\n                            Success Button\n                        </button>\n                        <button class="button button--warning">\n                            Warning Button\n                        </button>\n                        <button class="button button--error">\n                            Error Button\n                        </button>\n                        <button class="button button--info">\n                            Info Button\n                        </button>\n                    </div>\n\n                    <div class="flex flex-wrap gap-4 mt-6 justify-center">\n                        <button class="button" disabled>\n                            Disabled Button\n                        </button>\n                        <button class="button button--primary" disabled>\n                            Disabled Primary\n                        </button>\n                    </div>\n                </div>\n\n                <!-- Advanced Button Variants -->\n                <div class="sample-card">\n                    <h3 class="sample-title">Outline Buttons</h3>\n                    <div class="flex flex-wrap gap-4 justify-center">\n                        <button class="button button--outline">Outline</button>\n                        <button class="button button--outline-secondary">Secondary</button>\n                        <button class="button button--outline-success">Success</button>\n                        <button class="button button--outline-error">Error</button>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Glass Buttons</h3>\n                    <div class="flex flex-wrap gap-4 justify-center">\n                        <button class="button button--glass">Glass Primary</button>\n                        <button class="button button--glass-success">Glass Success</button>\n                        <button class="button button--glass-error">Glass Error</button>\n                        <button class="button button--glass-warning">Glass Warning</button>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Ghost Buttons</h3>\n                    <div class="flex flex-wrap gap-4 justify-center">\n                        <button class="button button--ghost">Ghost Primary</button>\n                        <button class="button button--ghost-success">Ghost Success</button>\n                        <button class="button button--ghost-error">Ghost Error</button>\n                        <button class="button button--ghost-warning">Ghost Warning</button>\n                        <button class="button button--link">Link Style</button>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Loading States</h3>\n                    <div class="flex flex-wrap gap-4 justify-center">\n                        <button class="button button--primary">Normal</button>\n                        <button class="button button--primary" disabled>Disabled</button>\n                        <button class="button button--primary button--loading" aria-label="Loading" style="min-width: 140px;"><span class="button__spinner"></span><span class="button__text">Loading</span></button>\n                        <button class="button button--success button--loading-dots" aria-label="Loading" style="min-width: 140px;"><span class="loading-dot"></span>Processing</button>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Icon Buttons</h3>\n                    <div class="flex flex-wrap gap-4 items-center justify-center">\n                        <button class="button button--primary button--icon button--xs" title="Like" aria-label="Like">\n                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>\n                        </button>\n                        <button class="button button--primary button--icon button--sm" title="Share" aria-label="Share">\n                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>\n                        </button>\n                        <button class="button button--primary button--icon" title="Bookmark" aria-label="Bookmark">\n                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>\n                        </button>\n                        <button class="button button--outline button--icon" title="Settings" aria-label="Settings">\n                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>\n                        </button>\n                        <button class="button button--glass button--icon button--lg" title="Search" aria-label="Search">\n                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>\n                        </button>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Button Sizes</h3>\n                    <div class="flex flex-wrap gap-4 items-center justify-center">\n                        <button class="button button--primary button--xs">Extra Small</button>\n                        <button class="button button--primary button--sm">Small</button>\n                        <button class="button button--primary">Default</button>\n                        <button class="button button--primary button--lg">Large</button>\n                        <button class="button button--primary button--xl">Extra Large</button>\n                    </div>\n                </div>\n\n                <div class="sample-card">\n                    <h3 class="sample-title">Full Width Button</h3>\n                    <div style="max-width: 400px; margin: 0 auto;">\n                        <button class="button button--primary button--full button--lg">Subscribe to Newsletter</button>\n                    </div>\n                </div>\n\n                <!-- Blog Actions -->\n                <div class="sample-card">\n                    <h3 class="sample-title">Blog Actions</h3>\n                    <div class="flex flex-wrap gap-4 justify-center">\n                        <button class="button button--primary" aria-label="Like this post">\n                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>\n                            Like\n                        </button>\n                        <button class="button button--outline" aria-label="Comment">\n                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>\n                            Comment\n                        </button>\n                        <button class="button button--glass" aria-label="Share">\n                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>\n                            Share\n                        </button>\n                        <button class="button button--ghost" aria-label="Save">\n                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>\n                            Save\n                        </button>\n                    </div>\n                </div>\n\n                <!-- Advanced Pagination System -->\n                <div class="sample-card">\n                    <h3 class="sample-title">Advanced Pagination</h3>\n                    <div class="pagination-container" style="background: var(--theme-bg-surface); border-radius: var(--radius-xl); padding: 1.5rem;">\n                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 1rem;">\n                            <div style="color: var(--theme-text-secondary); font-size: 0.875rem;">\n                                <strong>Results:</strong> 201-300 of 2,847 items\n                            </div>\n                        </div>\n                        <div class="flex flex-wrap gap-2 justify-center items-center" role="navigation" aria-label="Pagination">\n                            <button class="button button--outline button--sm" title="First page" aria-label="First page">\n                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="11 17 6 12 11 7"></polyline><polyline points="18 17 13 12 18 7"></polyline></svg>\n                            </button>\n                            <button class="button button--outline button--sm" title="Previous" aria-label="Previous">\n                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg>\n                            </button>\n                            <button class="button button--outline button--sm">1</button>\n                            <button class="button button--outline button--sm">2</button>\n                            <button class="button button--outline button--sm">3</button>\n                            <button class="button button--primary button--sm" aria-current="page">4</button>\n                            <button class="button button--outline button--sm">5</button>\n                            <span style="padding: 0.5rem; color: var(--theme-text-muted);">...</span>\n                            <button class="button button--outline button--sm">57</button>\n                            <button class="button button--outline button--sm" title="Next" aria-label="Next">\n                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>\n                            </button>\n                            <button class="button button--outline button--sm" title="Last page" aria-label="Last page">\n                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="13 17 18 12 13 7"></polyline><polyline points="6 17 11 12 6 7"></polyline></svg>\n                            </button>\n                        </div>\n                        <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--theme-border-primary); display: flex; justify-content: space-between; align-items: center; font-size: 0.875rem; color: var(--theme-text-muted);">\n                            <div>Page <strong>4</strong> of <strong>57</strong></div>\n                            <div style="display: flex; align-items: center; gap: 0.5rem;">\n                                <span>Progress:</span>\n                                <div class="progress-bar" style="width: 150px;">\n                                    <div class="progress-bar__fill" style="width: 7%;"></div>\n                                </div>\n                                <span>7%</span>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n            </div>\n\n            <!-- Cards -->\n            <div id="cards" class="demo-component-showcase mt-8">\n                <div class="sample-card">\n                    <h3 class="sample-title">Cards</h3>\n\n                    <!-- View Switcher Controls -->\n                    <nav class="cmp-controls" aria-label="View Options" style="margin-bottom: 1.5rem;">\n                        <button class="blk-view-btn active" data-view="grid" aria-pressed="true">\n                            <svg viewBox="0 0 24 24"><path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"></path></svg>\n                            Grid\n                        </button>\n                        <button class="blk-view-btn" data-view="list" aria-pressed="false">\n                            <svg viewBox="0 0 24 24"><path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z"></path></svg>\n                            List\n                        </button>\n                        <button class="blk-view-btn" data-view="gridcompact" aria-pressed="false">\n                            <svg viewBox="0 0 24 24"><path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z"></path></svg>\n                            Compact\n                        </button>\n                        <button class="blk-view-btn" data-view="magazine" aria-pressed="false">\n                            <svg viewBox="0 0 24 24"><path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z"></path></svg>\n                            Magazine\n                        </button>\n                    </nav>\n\n                    <!-- Card Grid -->\n                    <!-- Card Grid -->\n                    <section class="cmp-grid cmp-grid--grid" id="postcardsGrid" aria-live="polite">\n                        ', `
                    </section>
                </div>
            </div>

            <!-- View Switcher Script -->
            <script>
                document.addEventListener('DOMContentLoaded', () => {
                    const grid = document.getElementById('postcardsGrid');
                    if (!grid) return;
                    const viewBtns = document.querySelectorAll('.blk-view-btn');

                    viewBtns.forEach((btn) => {
                        btn.addEventListener('click', () => {
                            const viewMode = btn.dataset.view;
                            viewBtns.forEach((b) => {
                                b.classList.remove('active');
                                b.setAttribute('aria-pressed', 'false');
                            });
                            btn.classList.add('active');
                            btn.setAttribute('aria-pressed', 'true');
                            grid.classList.remove('cmp-grid--grid', 'cmp-grid--list', 'cmp-grid--gridcompact', 'cmp-grid--magazine');
                            grid.classList.add(\\\`cmp-grid--\\\${viewMode}\\\`);
                        });
                    });
                });
            <\/script>

            <!-- Forms -->
            <div id="forms" class="demo-component-showcase mt-8">
                <div class="sample-card">
                    <h3 class="sample-title">Form Elements</h3>
                    <form class="space-y-4">
                        <div class="form-group">
                            <label class="form-label" for="name">Name</label>
                            <input type="text" id="name" class="input" placeholder="Enter your name">
                        </div>

                        <div class="form-group">
                            <label class="form-label" for="email">Email</label>
                            <input type="email" id="email" class="input" placeholder="Enter your email">
                        </div>

                        <div class="form-group">
                            <label class="form-label" for="message">Message</label>
                            <textarea id="message" class="input" rows="4" placeholder="Enter your message"></textarea>
                        </div>

                        <div class="form-group">
                            <label class="form-label" for="select">Select Option</label>
                            <select id="select" class="input">
                                <option>Option 1</option>
                                <option>Option 2</option>
                                <option>Option 3</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <div class="flex items-center gap-3">
                                <input type="checkbox" id="checkbox" class="sample-checkbox">
                                <label for="checkbox">I agree to the terms and
                                    conditions</label>
                            </div>
                        </div>

                        <div class="form-group">
                            <div class="flex items-center gap-3">
                                <input type="radio" id="radio1" name="radio" class="sample-radio">
                                <label for="radio1">Option 1</label>
                            </div>
                            <div class="flex items-center gap-3">
                                <input type="radio" id="radio2" name="radio" class="sample-radio">
                                <label for="radio2">Option 2</label>
                            </div>
                        </div>

                        <div class="form-group">
                            <button type="submit" class="button button--primary">
                                Submit
                            </button>
                            <button type="reset" class="button button--secondary">
                                Reset
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <!-- Topics / DevStacks -->
            <div id="topics" class="demo-component-showcase mt-8">
                <div class="sample-card" style="position: relative;">
                    <h3 class="sample-title">Topic Cards</h3>
                    <p class="sample-text mb-4">
                        A flexible topic card system with expandable tags,
                        themed colors, and responsive layouts.
                    </p>

                    <!-- Theme Toggle -->
                    <button id="topicThemeToggle" class="topic-theme-toggle" aria-label="Toggle Theme">
                        <svg class="icon-sun" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                        </svg>
                        <svg class="icon-moon" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                        </svg>
                    </button>

                    <!-- Search -->
                    <div class="topic-search">
                        <input type="text" id="topicSearchInput" class="topic-search__input" placeholder="Search for stacks, categories, or tags..." autocomplete="off">
                        <svg class="topic-search__icon" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                        <button id="topicViewToggle" class="topic-search__toggle" aria-label="Toggle View Mode">
                            <svg class="view-icon-grid" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
                            </svg>
                        </button>
                        <button id="topicClearSearch" class="topic-search__clear" aria-label="Clear Search">
                            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>

                    <!-- Super Categories Section -->
                    <section style="margin-top: var(--spacing-xl);">
                        <div class="topic-section-header">
                            <div class="topic-section-icon">🚀</div>
                            <div style="display: flex; flex-direction: column; align-items: flex-start;">
                                <h2 style="font-size: 2rem; font-weight: 800; letter-spacing: -0.01em; color: var(--theme-text-primary); margin: 0;">Super Categories</h2>
                                <p style="color: var(--theme-text-muted); font-weight: 500; margin: var(--spacing-xs) 0 0 0;">Core frameworks and development tools.</p>
                            </div>
                        </div>

                        <div id="superCatGrid" class="topic-grid">
                            `, '\n                        </div>\n\n                        <div class="topic-cluster" style="display: flex; flex-wrap: wrap; justify-content: center; align-items: center; margin-top: var(--spacing-lg);">\n                            <button class="topic-btn" id="loadMoreSuper">Show More Super Categories</button>\n                        </div>\n                    </section>\n\n                    <!-- Categories Section -->\n                    <section style="margin-top: var(--spacing-xl);">\n                        <div class="topic-section-header">\n                            <div class="topic-section-icon" style="background: linear-gradient(135deg, #8B5CF6, #06B6D4);">📂</div>\n                            <div style="display: flex; flex-direction: column; align-items: flex-start;">\n                                <h2 style="font-size: 2rem; font-weight: 800; letter-spacing: -0.01em; color: var(--theme-text-primary); margin: 0;">Categories</h2>\n                                <p style="color: var(--theme-text-muted); font-weight: 500; margin: var(--spacing-xs) 0 0 0;">Deep dives by specific topics.</p>\n                            </div>\n                        </div>\n\n                        <div id="categoryGrid" class="topic-grid">\n                            ', '\n                        </div>\n\n                        <div class="topic-cluster" style="display: flex; flex-wrap: wrap; justify-content: center; align-items: center; margin-top: var(--spacing-lg);">\n                            <button class="topic-btn" id="loadMoreCat">Show More Categories</button>\n                        </div>\n                    </section>\n\n                    <!-- Tags Cloud -->\n                    <section style="text-align: center;">\n                        <div class="topic-section-header" style="justify-content: center; margin-bottom: var(--spacing-xl);">\n                            <h2 style="font-size: 2rem; font-weight: 800; color: var(--theme-text-primary); margin: 0;">Tags</h2>\n                        </div>\n                        <div id="tagsCloud" class="topic-tags-cloud" style="gap: 1rem;">\n                            ', `
                        </div>
                    </section>
                </div>
            </div>

            <!-- View Toggle Script for Topics -->
            <script>
                document.addEventListener('DOMContentLoaded', () => {
                    // Topic expand functionality - Row-based expansion (matches Topics.html)
                    document.body.addEventListener('click', (e) => {
                        if (e.target.classList.contains('topic-tags__expand')) {
                            const card = e.target.closest('.topic-card');
                            if (!card) return;

                            const grid = card.closest('.topic-grid');
                            const wrapper = card.querySelector('.topic-tags__wrapper');
                            const isExpanded = wrapper.classList.contains('is-expanded');

                            // Row Expansion Logic - find all cards in the same row
                            const cardTop = card.offsetTop;
                            const cardsInRow = Array.from(
                                grid.querySelectorAll('.topic-card:not(.topic-hidden)')
                            ).filter((c) => Math.abs(c.offsetTop - cardTop) < 10);

                            const nextState = !isExpanded;

                            cardsInRow.forEach((c) => {
                                const w = c.querySelector('.topic-tags__wrapper');
                                const b = c.querySelector('.topic-tags__expand');
                                if (w && b) {
                                    if (nextState) {
                                        w.classList.add('is-expanded');
                                        b.textContent = 'Show less';
                                        b.setAttribute('aria-expanded', 'true');
                                    } else {
                                        w.classList.remove('is-expanded');
                                        b.textContent = \\\`+\\\${b.dataset.count} more\\\`;
                                        b.setAttribute('aria-expanded', 'false');
                                    }
                                }
                            });
                        }
                    });

                    const html = document.documentElement;
                    const superGrid = document.getElementById('superCatGrid');
                    const catGrid = document.getElementById('categoryGrid');
                    const tagsCloud = document.getElementById('tagsCloud');
                    const searchInput = document.getElementById('topicSearchInput');
                    const clearBtn = document.getElementById('topicClearSearch');
                    const viewToggle = document.getElementById('topicViewToggle');
                    const themeToggle = document.getElementById('topicThemeToggle');
                    const loadMoreSuper = document.getElementById('loadMoreSuper');
                    const loadMoreCat = document.getElementById('loadMoreCat');

                    // Theme Toggle
                    if (themeToggle) {
                        themeToggle.addEventListener('click', () => {
                            const current = html.getAttribute('data-theme');
                            const newTheme = current === 'dark' ? 'light' : 'dark';
                            html.setAttribute('data-theme', newTheme);
                            localStorage.setItem('topic-theme', newTheme);
                        });

                        // Restore theme
                        const savedTheme = localStorage.getItem('topic-theme') || 'light';
                        html.setAttribute('data-theme', savedTheme);
                    }

                    // Search Functionality
                    if (searchInput && clearBtn) {
                        searchInput.addEventListener('input', (e) => {
                            const query = e.target.value.toLowerCase();
                            const hasQuery = query.length > 0;
                            clearBtn.classList.toggle('visible', hasQuery);

                            // Filter super categories
                            if (superGrid) {
                                superGrid.querySelectorAll('.topic-card').forEach(card => {
                                    const searchText = card.getAttribute('data-search') || '';
                                    card.classList.toggle('topic-hidden', hasQuery && !searchText.includes(query));
                                });
                            }

                            // Filter categories
                            if (catGrid) {
                                catGrid.querySelectorAll('.topic-card').forEach(card => {
                                    const searchText = card.getAttribute('data-search') || '';
                                    card.classList.toggle('topic-hidden', hasQuery && !searchText.includes(query));
                                });
                            }

                            // Filter tags cloud
                            if (tagsCloud) {
                                tagsCloud.querySelectorAll('.topic-tag').forEach(tag => {
                                    const text = tag.textContent.toLowerCase();
                                    tag.style.display = (hasQuery && !text.includes(query)) ? 'none' : 'inline-block';
                                });
                            }
                        });

                        clearBtn.addEventListener('click', () => {
                            searchInput.value = '';
                            searchInput.focus();

                            // Show all cards
                            if (superGrid) superGrid.querySelectorAll('.topic-card').forEach(card => card.classList.remove('topic-hidden'));
                            if (catGrid) catGrid.querySelectorAll('.topic-card').forEach(card => card.classList.remove('topic-hidden'));
                            if (tagsCloud) tagsCloud.querySelectorAll('.topic-tag').forEach(tag => tag.style.display = 'inline-block');

                            clearBtn.classList.remove('visible');
                        });
                    }

                    // View Toggle (Grid/Compact)
                    if (viewToggle && superGrid && catGrid) {
                        viewToggle.addEventListener('click', () => {
                            const isCompact = superGrid.classList.contains('topic-grid--compact');

                            if (isCompact) {
                                superGrid.classList.remove('topic-grid--compact');
                                catGrid.classList.remove('topic-grid--compact');
                                viewToggle.innerHTML = \\\`<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
                                </svg>\\\`;
                                localStorage.setItem('topic-view', 'grid');
                            } else {
                                superGrid.classList.add('topic-grid--compact');
                                catGrid.classList.add('topic-grid--compact');
                                viewToggle.innerHTML = \\\`<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
                                </svg>\\\`;
                                localStorage.setItem('topic-view', 'compact');
                            }
                        });

                        // Restore view mode
                        const savedView = localStorage.getItem('topic-view') || 'grid';
                        if (savedView === 'compact') {
                            superGrid.classList.add('topic-grid--compact');
                            catGrid.classList.add('topic-grid--compact');
                            viewToggle.innerHTML = \\\`<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
                            </svg>\\\`;
                        }
                    }

                    // Load More Functionality
                    if (loadMoreSuper) {
                        loadMoreSuper.addEventListener('click', () => {
                            // Show next 6 hidden super categories
                            const hiddenCards = superGrid.querySelectorAll('.topic-card.topic-hidden');
                            hiddenCards.forEach((card, index) => {
                                if (index < 6) {
                                    card.classList.remove('topic-hidden');
                                }
                            });
                            // Hide button if no more hidden cards
                            const remainingHidden = superGrid.querySelectorAll('.topic-card.topic-hidden');
                            if (remainingHidden.length === 0) {
                                loadMoreSuper.style.display = 'none';
                            }
                        });
                    }

                    if (loadMoreCat) {
                        loadMoreCat.addEventListener('click', () => {
                            // Show next 6 hidden categories
                            const hiddenCards = catGrid.querySelectorAll('.topic-card.topic-hidden');
                            hiddenCards.forEach((card, index) => {
                                if (index < 6) {
                                    card.classList.remove('topic-hidden');
                                }
                            });
                            // Hide button if no more hidden cards
                            const remainingHidden = catGrid.querySelectorAll('.topic-card.topic-hidden');
                            if (remainingHidden.length === 0) {
                                loadMoreCat.style.display = 'none';
                            }
                        });
                    }
                });
            </section>

            <!-- Navigation -->
            <div id="navigation" class="demo-component-showcase mt-8">
                <div class="sample-card">
                    <h3 class="sample-title">Navigation Components</h3>

                    <h4 class="text-font-size-lg font-semibold mb-4">
                        Tabs Navigation
                    </h4>
                    <nav class="navigation navigation--tabs">
                        <ul class="navigation__list">
                            <li class="navigation__item">
                                <a href="#" class="navigation__link navigation__link--active">Tab 1</a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link">Tab 2</a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link">Tab 3</a>
                            </li>
                        </ul>
                    </nav>

                    <h4 class="text-font-size-lg font-semibold mb-4 mt-8">
                        Breadcrumb Navigation
                    </h4>
                    <nav class="navigation navigation--breadcrumb">
                        <ul class="navigation__list">
                            <li class="navigation__item">
                                <a href="#" class="navigation__link">Home</a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link">Components</a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link">Navigation</a>
                            </li>
                        </ul>
                    </nav>

                    <h4 class="text-font-size-lg font-semibold mb-4 mt-8">
                        Pagination
                    </h4>
                    <nav class="navigation navigation--pagination">
                        <ul class="navigation__list">
                            <li class="navigation__item">
                                <a href="#" class="navigation__link navigation__link--disabled">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="15 18 9 12 15 6"></polyline>
                                    </svg>
                                </a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link navigation__link--active" aria-label="Page 1">1</a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link" aria-label="Page 2">2</a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link" aria-label="Page 3">3</a>
                            </li>
                            <li class="navigation__item">
                                <a href="#" class="navigation__link">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="9 18 15 12 9 6"></polyline>
                                    </svg>
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>

            <!-- Tags -->
            <div class="demo-component-showcase mt-8">
                <div class="sample-card">
                    <h3 class="sample-title">Tags</h3>

                    <h4 class="text-font-size-lg font-semibold mb-4">
                        Basic Tags
                    </h4>
                    <div class="tags">
                        <span class="tag">Default Tag</span>
                        <span class="tag tag--primary">Primary Tag</span>
                        <span class="tag tag--secondary">Secondary Tag</span>
                        <span class="tag tag--success">Success Tag</span>
                        <span class="tag tag--warning">Warning Tag</span>
                        <span class="tag tag--error">Error Tag</span>
                        <span class="tag tag--info">Info Tag</span>
                    </div>

                    <h4 class="text-font-size-lg font-semibold mb-4 mt-8">
                        Category Tags
                    </h4>
                    <div class="tags">
                        <span class="tag tag--cat">Category</span>
                        <span class="tag tag--tag">Tag</span>
                        <span class="tag tag--author">Author</span>
                        <span class="tag tag--year">Year</span>
                        <span class="tag tag--super-cat">Super Category</span>
                        <span class="tag tag--pop">Popular</span>
                    </div>

                    <h4 class="text-font-size-lg font-semibold mb-4 mt-8">
                        Cute Cat Super Categories
                    </h4>
                    <p class="sample-text mb-4">Soft pastel category buttons with theme-aware colors. Click to toggle active state.</p>
                    <div class="flex flex-wrap gap-3">
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-tech-hue, 210);" aria-pressed="false">
                            Technology
                        </button>
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-design-hue, 280);" aria-pressed="false">
                            Design
                        </button>
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-business-hue, 340);" aria-pressed="false">
                            Business
                        </button>
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-lifestyle-hue, 30);" aria-pressed="false">
                            Lifestyle
                        </button>
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-science-hue, 120);" aria-pressed="false">
                            Science
                        </button>
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-health-hue, 180);" aria-pressed="false">
                            Health
                        </button>
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-education-hue, 260);" aria-pressed="false">
                            Education
                        </button>
                        <button class="super-cat-soft" style="--super-cat-hue: var(--cat-entertainment-hue, 300);" aria-pressed="false">
                            Entertainment
                        </button>
                    </div>

                    <h4 class="text-font-size-lg font-semibold mb-4 mt-8">
                        Removable Tags
                    </h4>
                    <div class="tags">
                        <span class="tag tag--removable">
                            Removable Tag
                            <button class="tag__remove" aria-label="Remove tag">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </span>
                        <span class="tag tag--removable">
                            Another Tag
                            <button class="tag__remove" aria-label="Remove tag">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </span>
                    </div>
                </div>
            </div>

            <!-- Alerts -->
            <div class="demo-component-showcase mt-8">
                <div class="sample-card">
                    <h3 class="sample-title">Alerts</h3>

                    <div class="alert alert--success">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                        <div>
                            <h4 class="font-semibold">Success</h4>
                            <p>
                                Your changes have been saved successfully.
                            </p>
                        </div>
                    </div>

                    <div class="alert alert--warning">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path
                                d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z">
                            </path>
                            <line x1="12" y1="9" x2="12" y2="13"></line>
                            <line x1="12" y1="17" x2="12.01" y2="17"></line>
                        </svg>
                        <div>
                            <h4 class="font-semibold">Warning</h4>
                            <p>
                                Please review your changes before
                                proceeding.
                            </p>
                        </div>
                    </div>

                    <div class="alert alert--error">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="15" y1="9" x2="9" y2="15"></line>
                            <line x1="9" y1="9" x2="15" y2="15"></line>
                        </svg>
                        <div>
                            <h4 class="font-semibold">Error</h4>
                            <p>
                                There was an error processing your request.
                            </p>
                        </div>
                    </div>

                    <div class="alert alert--info">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="16" x2="12" y2="12"></line>
                            <line x1="12" y1="8" x2="12.01" y2="8"></line>
                        </svg>
                        <div>
                            <h4 class="font-semibold">Information</h4>
                            <p>Here's some useful information for you.</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Progress Bars -->
            <div class="demo-component-showcase mt-8">
                <div class="sample-card">
                    <h3 class="sample-title">Progress Bars</h3>

                    <div class="space-y-4">
                        <div>
                            <div class="flex justify-between mb-2">
                                <span>Default Progress</span>
                                <span>65%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-bar__fill" style="width: 65%"></div>
                            </div>
                        </div>

                        <div>
                            <div class="flex justify-between mb-2">
                                <span>Success Progress</span>
                                <span>80%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-bar__fill progress-bar__fill--success" style="width: 80%"></div>
                            </div>
                        </div>

                        <div>
                            <div class="flex justify-between mb-2">
                                <span>Warning Progress</span>
                                <span>45%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-bar__fill progress-bar__fill--warning" style="width: 45%"></div>
                            </div>
                        </div>

                        <div>
                            <div class="flex justify-between mb-2">
                                <span>Error Progress</span>
                                <span>25%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-bar__fill progress-bar__fill--error" style="width: 25%"></div>
                            </div>
                        </div>

                        <div>
                            <div class="flex justify-between mb-2">
                                <span>Info Progress</span>
                                <span>90%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-bar__fill progress-bar__fill--info" style="width: 90%"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Layout Section -->
        <section id="layout" class="sample-section" aria-labelledby="layout-heading">
            <h2 id="layout-heading" class="sample-title">Layout System</h2>
            <p class="sample-text mb-4">
                Our layout system follows Cube CSS architecture with composition
                patterns, block components, and utility classes working together.
            </p>

            <!-- Surface Component Examples -->
            <div class="sample-card">
                <h3 class="sample-title">Surface Component (Block)</h3>
                <p class="sample-text mb-4">Reusable content wrapper with built-in theming, gradients, and variants.</p>
                <div class="flex flex-col md:flex-row gap-4 flex-wrap">
                    <div class="surface surface--flat flex-1">
                        <h4 class="font-semibold mb-2">Flat Surface</h4>
                        <p class="text-sm theme-text-secondary">Simple bordered surface with solid background.</p>
                    </div>
                    <div class="surface surface--elevated flex-1">
                        <h4 class="font-semibold mb-2">Elevated Surface</h4>
                        <p class="text-sm theme-text-secondary">With gradient and subtle shadow.</p>
                    </div>
                    <div class="surface surface--outlined flex-1">
                        <h4 class="font-semibold mb-2">Outlined Surface</h4>
                        <p class="text-sm theme-text-secondary">Transparent background with border only.</p>
                    </div>
                </div>
            </div>

            <!-- Box Component Examples -->
            <div class="sample-card">
                <h3 class="sample-title">Box Component (Block)</h3>
                <p class="sample-text mb-4">Lightweight content wrapper with padding and border variants.</p>
                <div class="flex flex-wrap gap-4">
                    <div class="box box--bordered" style="flex: 1; min-width: 200px;">
                        <h4 class="font-semibold mb-2">Bordered Box</h4>
                        <p class="text-sm theme-text-secondary">For card-like content sections.</p>
                    </div>
                    <div class="box box--shadow" style="flex: 1; min-width: 200px;">
                        <h4 class="font-semibold mb-2">Shadow Box</h4>
                        <p class="text-sm theme-text-secondary">With elevation for emphasis.</p>
                    </div>
                </div>
            </div>

            <!-- Grid Layout Examples -->
            <div class="sample-card">
                <h3 class="sample-title">Grid Layout (Utility + Composition)</h3>
                <p class="sample-text mb-4">Responsive grids using utility classes with surface items.</p>
                <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div class="surface surface--flat surface--radius-md p-4">
                        <span class="tag tag--cat">Grid Item 1</span>
                        <p class="mt-2 text-sm">Responsive grid with Surface blocks.</p>
                    </div>
                    <div class="surface surface--flat surface--radius-md p-4">
                        <span class="tag tag--cat">Grid Item 2</span>
                        <p class="mt-2 text-sm">Adapts from 1 to 3 columns.</p>
                    </div>
                    <div class="surface surface--flat surface--radius-md p-4">
                        <span class="tag tag--cat">Grid Item 3</span>
                        <p class="mt-2 text-sm">Uses Surface for consistent styling.</p>
                    </div>
                </div>
            </div>

            <!-- Flexbox Layout Examples -->
            <div class="sample-card">
                <h3 class="sample-title">Flexbox Layout (Utility)</h3>
                <p class="sample-text mb-4">Flexible layouts with alignment and gap utilities.</p>
                <div class="flex flex-col md:flex-row justify-between items-center gap-4 p-4 surface surface--flat">
                    <div class="surface surface--filled p-4 text-center" style="flex: 1;">
                        <span class="tag tag--author">Flex Item 1</span>
                        <p class="mt-2 text-sm">With justify-between</p>
                    </div>
                    <div class="surface surface--filled p-4 text-center" style="flex: 1;">
                        <span class="tag tag--author">Flex Item 2</span>
                        <p class="mt-2 text-sm">Responsive flex row</p>
                    </div>
                    <div class="surface surface--filled p-4 text-center" style="flex: 1;">
                        <span class="tag tag--author">Flex Item 3</span>
                        <p class="mt-2 text-sm">Items centered vertically</p>
                    </div>
                </div>
            </div>

            <!-- Spacing Utilities Examples -->
            <div class="sample-card">
                <h3 class="sample-title">Spacing Utilities</h3>
                <p class="sample-text mb-4">Single-purpose spacing classes for precise control.</p>
                <div class="flex flex-col gap-4">
                    <div class="surface surface--flat p-4">
                        <h4 class="font-semibold mb-2">Vertical Spacing (flex-col + gap)</h4>
                        <p class="text-sm theme-text-secondary">Use .flex.flex-col with .gap-* for vertical lists.</p>
                    </div>
                    <div class="surface surface--flat p-4">
                        <h4 class="font-semibold mb-2">Individual Margins</h4>
                        <p class="text-sm theme-text-secondary">Use .mt-*, .mb-*, .ml-*, .mr-* for specific control.</p>
                    </div>
                    <div class="surface surface--flat p-4">
                        <h4 class="font-semibold mb-2">Auto Margins</h4>
                        <p class="text-sm theme-text-secondary">Use .mx-auto for centering, .mt-auto for push to bottom.</p>
                    </div>
                </div>
            </div>

            <!-- Prose Composition Example -->
            <div class="sample-card">
                <h3 class="sample-title">Prose Composition</h3>
                <p class="sample-text mb-4">Typography-optimized content wrapper for long-form text.</p>
                <div class="prose surface surface--flat p-6 max-width-prose">
                    <h4>Why Use Prose?</h4>
                    <p>The prose composition handles typography rhythm, line length constraints, and automatic spacing between elements.</p>
                    <ul>
                        <li>Optimal reading line length (65-75 chars)</li>
                        <li>Automatic heading margins</li>
                        <li>List spacing normalization</li>
                        <li>Quote and code block styling</li>
                    </ul>
                    <p>Combined with Surface for beautiful, readable content sections.</p>
                </div>
            </div>
        </section>

        <!-- Themes Section -->
        <section id="themes" class="sample-section" aria-labelledby="themes-heading">
            <h2 id="themes-heading" class="sample-title">Theme System</h2>
            <p class="sample-text mb-4">
                Our theme system provides multiple color schemes with
                consistent design language.
            </p>

            <div class="sample-card">
                <h3 class="sample-title">Available Themes</h3>
                <p class="sample-text mb-4">
                    Click the theme buttons at the bottom right to switch
                    between themes:
                </p>
                <ul class="flex flex-col gap-2">
                    <li>
                        <strong>Light:</strong> Clean, bright theme with
                        high contrast
                    </li>
                    <li>
                        <strong>Dark:</strong> Dark theme with reduced eye
                        strain
                    </li>
                    <li>
                        <strong>Dracula:</strong> Popular dark theme with
                        purple accents
                    </li>
                    <li>
                        <strong>Peachoff:</strong> Warm, peach-colored theme
                    </li>
                    <li>
                        <strong>Purplegems:</strong> Elegant purple theme
                    </li>
                    <li>
                        <strong>Blue Professional:</strong> Corporate blue
                        theme
                    </li>
                    <li>
                        <strong>Green Forest:</strong> Natural green theme
                    </li>
                    <li>
                        <strong>Accessible:</strong> High contrast theme for
                        accessibility
                    </li>
                </ul>
            </div>

            <div class="sample-card">
                <h3 class="sample-title">Theme Features</h3>
                <div class="demo-grid">
                    <div>
                        <h4 class="text-font-size-lg font-semibold mb-2">
                            Consistent Design
                        </h4>
                        <p>
                            All themes maintain consistent spacing,
                            typography, and component behavior while
                            changing colors and accents.
                        </p>
                    </div>
                    <div>
                        <h4 class="text-font-size-lg font-semibold mb-2">
                            Semantic Colors
                        </h4>
                        <p>
                            Themes provide semantic color variables for
                            success, warning, error, and info states that
                            work across all themes.
                        </p>
                    </div>
                    <div>
                        <h4 class="text-font-size-lg font-semibold mb-2">
                            Category Colors
                        </h4>
                        <p>
                            Each theme includes category-specific colors for
                            content types like categories, tags, authors,
                            and more.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Code Examples Section -->
        <section class="sample-section" aria-labelledby="code-examples-heading">
            <h2 id="code-examples-heading" class="sample-title">Code Examples</h2>
            <p class="sample-text mb-4">
                Our code highlighting system provides syntax highlighting
                for multiple programming languages.
            </p>

            <div class="sample-card">
                <h3 class="sample-title">CSS Example</h3>
                <div class="code-block code-block--multiline">
                    <div class="code-block__header">
                        <div class="code-block__language">
                            <div class="code-block__language-indicator"></div>
                            CSS
                        </div>
                        <div class="code-block__actions">
                            <button class="code-block__copy" aria-label="Copy code" title="Copy code">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                    <!-- eslint-disable -->
                    <pre class="code-block__content"><code class="language-css">/* Example code - SVG in CSS */
                                    &lt;path
                                        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"&gt;
                                    &lt;/path&gt;
                                    &lt;rect x="2" y="9" width="4" height="12"&gt;&lt;/rect&gt;
                                    &lt;circle cx="4" cy="4" r="2"&gt;&lt;/circle&gt;
                                &lt;/svg&gt;</code></pre>
                    <!-- eslint-enable -->
                        </div>
                    </div>
            </section>

            <!-- Theme Switcher buttons removed - maintained for accessibility-menu functionality -->

            <!-- Back to Top Button -->
            <button class="demo-to-top button button--primary" id="toTop" aria-label="Back to top">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polyline points="18 15 12 9 6 15"></polyline>
                </svg>
            </button>

            <script is:inline defer>
              // Cute Cat Soft Button Toggle
              document.querySelectorAll('.super-cat-soft').forEach(btn => {
                btn.addEventListener('click', () => {
                  const pressed = btn.getAttribute('aria-pressed') === 'true';
                  btn.setAttribute('aria-pressed', !pressed ? 'true' : 'false');
                });
              });
            <\/script>

            <!-- Additional Components Section -->
            <section id="additional-components" class="sample-section" aria-labelledby="additional-components-heading">
                <h2 id="additional-components-heading" class="sample-title">Additional Components</h2>
                <p class="sample-text mb-4">These components are available in the blocks directory.</p>

                <!-- Search -->
                <div class="sample-card">
                    <h3 class="sample-title">Search Component</h3>
        <div class="search">
            <form class="search__form" role="search">
                <div class="search__input-wrapper">
                    <svg class="search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <input type="search" class="search__input" placeholder="Search..." aria-label="Search site">
                </div>
            </form>
        </div>
    </div>

    <!-- Sidebar -->
    <div class="sample-card">
        <h3 class="sample-title">Sidebar Component</h3>
        <p class="sample-text mb-4">Flexible sidebar with sections for categories, tags, TOC, author info, and more.</p>
        <div class="flex flex-col lg:flex-row gap-6">
            <!-- Basic Sidebar -->
            <aside class="sidebar" style="max-width: 300px;">
                <!-- Categories Section -->
                <div class="sidebar__section">
                    <div class="sidebar__section-header">
                        <h4 class="sidebar__section-title">Categories</h4>
                    </div>
                    <div class="sidebar__section-content">
                        <ul class="sidebar__categories-list">
                            <li class="sidebar__categories-item">
                                <a href="#" class="sidebar__categories-link">
                                    <span class="sidebar__categories-name">Technology</span>
                                    <span class="sidebar__categories-count">42</span>
                                </a>
                            </li>
                            <li class="sidebar__categories-item">
                                <a href="#" class="sidebar__categories-link sidebar__categories-link--active">
                                    <span class="sidebar__categories-name">Design</span>
                                    <span class="sidebar__categories-count">28</span>
                                </a>
                            </li>
                            <li class="sidebar__categories-item">
                                <a href="#" class="sidebar__categories-link">
                                    <span class="sidebar__categories-name">Business</span>
                                    <span class="sidebar__categories-count">15</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <!-- Tags Section -->
                <div class="sidebar__section">
                    <div class="sidebar__section-header">
                        <h4 class="sidebar__section-title">Tags</h4>
                    </div>
                    <div class="sidebar__section-content">
                        <ul class="sidebar__tags-cloud-list">
                            <li class="sidebar__tags-cloud-item">
                                <a href="#" class="sidebar__tags-cloud-link">JavaScript</a>
                            </li>
                            <li class="sidebar__tags-cloud-item">
                                <a href="#" class="sidebar__tags-cloud-link">CSS</a>
                            </li>
                            <li class="sidebar__tags-cloud-item">
                                <a href="#" class="sidebar__tags-cloud-link">Astro</a>
                            </li>
                            <li class="sidebar__tags-cloud-item">
                                <a href="#" class="sidebar__tags-cloud-link">React</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </aside>

            <!-- Sidebar Features -->
            <div class="flex-1">
                <h4 class="font-semibold mb-4">Available Components</h4>
                <div class="flex flex-col gap-3">
                    <div class="surface surface--flat p-4">
                        <h5 class="font-semibold mb-1">.sidebar--sticky</h5>
                        <p class="text-sm theme-text-secondary">Stays visible while scrolling with custom scrollbar</p>
                    </div>
                    <div class="surface surface--flat p-4">
                        <h5 class="font-semibold mb-1">.sidebar--collapsible</h5>
                        <p class="text-sm theme-text-secondary">Collapses sections on mobile devices</p>
                    </div>
                    <div class="surface surface--flat p-4">
                        <h5 class="font-semibold mb-1">.sidebar__toc</h5>
                        <p class="text-sm theme-text-secondary">Table of contents with nested levels</p>
                    </div>
                    <div class="surface surface--flat p-4">
                        <h5 class="font-semibold mb-1">.sidebar__author</h5>
                        <p class="text-sm theme-text-secondary">Author bio with stats and social links</p>
                    </div>
                    <div class="surface surface--flat p-4">
                        <h5 class="font-semibold mb-1">.sidebar__newsletter</h5>
                        <p class="text-sm theme-text-secondary">Newsletter signup with gradient background</p>
                    </div>
                    <div class="surface surface--flat p-4">
                        <h5 class="font-semibold mb-1">.sidebar__recent-posts</h5>
                        <p class="text-sm theme-text-secondary">Recent posts list with meta information</p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Comments -->
    <div class="sample-card">
        <h3 class="sample-title">Comments Component</h3>
        <div class="comments">
            <div class="comments__header">
                <h4 class="comments__title">Comments</h4>
                <span class="comments__count">2 comments</span>
            </div>
            <article class="comment">
                <div class="comment__avatar">
                    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23555'%3E%3Ccircle cx='12' cy='8' r='4'/%3E%3Cpath d='M4 20c0-4 4-6 8-6s8 2 8 6'/%3E%3C/svg%3E" alt="User">
                </div>
                <div class="comment__content">
                    <div class="comment__header">
                        <span class="comment__author">Sarah Johnson</span>
                        <time class="comment__date">Dec 28, 2024</time>
                    </div>
                    <div class="comment__body">
                        <p>Great article!</p>
                    </div>
                </div>
            </article>
        </div>
    </div>

    <!-- Article -->
    <div class="sample-card">
        <h3 class="sample-title">Article Component</h3>
        <article class="article">
            <header class="article__header">
                <div class="article__meta">
                    <span class="article__category tag tag--cat">Tutorial</span>
                </div>
                <h1 class="article__title">Building Modern Web Applications</h1>
                <p class="article__excerpt">Learn how to create beautiful, responsive web applications using modern CSS.</p>
            </header>
            <div class="article__body">
                <p class="article__paragraph">This is a sample article demonstrating the article component styles.</p>
            </div>
        </article>
    </div>
</section>

</section></main>`])), maybeRenderHead(), postsData.map((post, index) => {
    const ratingData = getRating(post.priority);
    const hue1 = generateHue(post.category);
    const hue2 = (hue1 + 40) % 360;
    return renderTemplate`<article class="blk-card"${addAttribute(`animation-delay: ${index * 0.05}s`, "style")}>
                                    <a href="#" class="blk-badge blk-badge--left"${addAttribute(`--hue-1: ${hue1}; --hue-2: ${hue2}`, "style")}>
                                        <span class="blk-badge__dot"></span><span>${post.category}</span>
                                    </a>
                                    <a href="#" class="blk-badge blk-badge--right"${addAttribute(`--hue-1: ${hue1}; --hue-2: ${hue2}`, "style")}>
                                        <span>${post.superCategoryIcon}</span><span>${post.superCategory}</span>
                                    </a>

                                    <div class="blk-card__media">
                                        <a href="#" aria-hidden="true" tabindex="-1">
                                            <img${addAttribute(post.image, "src")} alt="" class="blk-card__img" loading="lazy" onerror="this.onerror=null;this.src='/images/404/404.webp'">
                                        </a>
                                    </div>

                                    <div class="blk-card__body">
                                        <h3 class="blk-card__title"><a href="#">${post.title}</a></h3>

                                        <div class="blk-card__meta">
                                            <div class="blk-card__author">
                                                <img${addAttribute(post.authorAvatar, "src")}${addAttribute(post.author, "alt")} class="blk-card__avatar" loading="lazy">
                                                <div>
                                                    <a href="#" class="blk-card__author-name">${post.author}</a>
                                                    <div class="u-text-sm u-text-muted">${formatDate(post.date)}</div>
                                                </div>
                                            </div>
                                            <div class="blk-card__rating-wrapper">
                                                <div class="blk-card__stars"${addAttribute(`${ratingData.score} / 5`, "title")}>
                                                    <span>★★★★★</span>
                                                    <span class="blk-card__stars-fill"${addAttribute(`--fill-pct: ${ratingData.fillPct}%`, "style")}>★★★★★</span>
                                                </div>
                                            </div>
                                        </div>

                                        <p class="blk-card__desc u-line-clamp-2">${post.description}</p>

                                        <div class="blk-card__tags-container u-mt-auto">
                                            ${post.tags.map((tag) => renderTemplate`<a href="#" class="blk-tag"${addAttribute(`--tag-hue: ${generateHue(tag, 100)}`, "style")}>#${tag}</a>`)}
                                        </div>

                                        <a href="#" class="blk-btn">Read More</a>
                                    </div>
                                </article>`;
  }), superCategories.map((item, index) => renderTemplate`<article${addAttribute(`topic-card topic-animate-in ${index >= 6 ? "topic-hidden" : ""}`, "class")}${addAttribute(`--theme-color: ${item.color}; --theme-color-rgb: ${item.colorRgb};`, "style")}${addAttribute(item.tags.join(" ").toLowerCase(), "data-search")}${addAttribute(item.title.toLowerCase(), "data-topics")}>
                                    <div class="topic-card__media">
                                        <img class="topic-card__img"${addAttribute(`https://picsum.photos/seed/${item.title.replace(/\s/g, "_")}/800/600`, "src")}${addAttribute(item.title, "alt")} loading="lazy">
                                        <div class="topic-badge">
                                            <span class="topic-badge__dot"></span>
                                            <span>${item.articles} Articles</span>
                                        </div>
                                    </div>

                                    <div class="topic-card__content">
                                        <div class="topic-card__title-row">
                                            <span class="topic-card__icon">${item.icon}</span>
                                            <h5 class="topic-card__title">${item.title}</h5>
                                        </div>
                                        <p class="topic-card__desc">${item.description}</p>

                                        <div class="topic-tags">
                                            <div class="topic-tags__wrapper">
                                                <div class="topic-tags__list">
                                                    ${item.tags.slice(0, 5).map((tag) => renderTemplate`<a href="#" class="topic-tag">${tag}</a>`)}
                                                </div>
                                            </div>
                                            <button class="topic-tags__expand"${addAttribute(item.tags.length - 5, "data-count")}>
                                                +${item.tags.length - 5} more
                                            </button>
                                        </div>
                                    </div>
                                </article>`), categories.map((item, index) => renderTemplate`<article${addAttribute(`topic-card ${index >= 6 ? "topic-hidden" : ""}`, "class")}${addAttribute(`--theme-color: ${item.color}; --theme-color-rgb: ${item.colorRgb};`, "style")}${addAttribute(item.tags.join(" ").toLowerCase(), "data-search")}${addAttribute(item.title.toLowerCase(), "data-topics")}>
                                    <div class="topic-card__media">
                                        <img class="topic-card__img"${addAttribute(`https://picsum.photos/seed/${item.title}/800/600`, "src")}${addAttribute(item.title, "alt")} loading="lazy">
                                        <div class="topic-badge">
                                            <span class="topic-badge__dot"></span>
                                            <span>${item.articles} Articles</span>
                                        </div>
                                    </div>

                                    <div class="topic-card__content">
                                        <h5 class="topic-card__title" style="text-align: center; margin-bottom: var(--spacing-md);">${item.title}</h5>

                                        <div class="topic-tags">
                                            <div class="topic-tags__wrapper">
                                                <div class="topic-tags__list" style="justify-content: center;">
                                                    ${item.tags.slice(0, 5).map((tag) => renderTemplate`<a href="#" class="topic-tag">${tag}</a>`)}
                                                </div>
                                            </div>
                                            <button class="topic-tags__expand"${addAttribute(item.tags.length - 5, "data-count")}>
                                                +${item.tags.length - 5} more
                                            </button>
                                        </div>
                                    </div>
                                </article>`), tagsCloud.map((tag, index) => {
    const colors = ["#3B82F6", "#F97316", "#10B981", "#8B5CF6", "#6366F1", "#F59E0B", "#EF4444", "#EC4899"];
    const color = colors[index % colors.length];
    const rgb = color.replace("#", "").match(/.{2}/g)?.map((x) => parseInt(x, 16)).join(", ") ?? "";
    return renderTemplate`<a href="#" class="topic-tag"${addAttribute(`--theme-color: ${color}; --theme-color-rgb: ${rgb}; display: inline-block;`, "style")}>${tag}</a>`;
  })) })}`;
}, "/home/krafi/web/krafi-site/src/pages/tools.astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/tools.astro";
const $$url = "/tools";
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$Tools,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
