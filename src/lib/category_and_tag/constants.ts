/**
 * Constants for Categories & Tags Page
 * Centralized configuration and constants for better maintainability
 */

export const PAGE_CONFIG = {
  // Page metadata
  title: "Categories & Tags - krafi.info",
  description:
    "Explore our comprehensive content taxonomy organized by technology stacks, categories, and tags",

  // UI Configuration
  ui: {
    superCategory: { enabled: true, title: "Technology Stacks", icon: "🌐" },
    category: { title: "Categories", icon: "📁" },
    tag: { title: "Popular Tags", icon: "🏷️" },
  },

  // Display limits for "more" button functionality
  initialDisplayLimits: {
    technologyStacks: 6, // Show 6 technology stacks initially
    categories: 8, // Show 8 categories initially
  },

  // Animation settings
  animation: {
    staggerDelay: 50, // Stagger animation delay for multiple items (ms)
    fadeDuration: 300, // Fade animation duration (ms)
  },

  // Grid layout breakpoints
  gridBreakpoints: {
    technologyStacks:
      "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    categories:
      "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5",
  },

  // CSS classes for dynamic styling
  cssClasses: {
    hidden: {
      techStacks: "tech-stack-hidden",
      categories: "category-hidden",
    },
    cards: {
      techStack: "tech-stack-card",
      category: "category-card",
    },
  },

  // Accessibility settings
  accessibility: {
    techStacksButtonId: "toggleTechStacks",
    categoriesButtonId: "toggleCategories",
    techStacksGridId: "techStacksGrid",
    categoriesGridId: "categoriesGrid",
  },
};

// Fallback super categories data
export const FALLBACK_SUPER_CATEGORIES = [
  {
    id: "ai-ml",
    name: "AI & Machine Learning",
    icon: "🤖",
    color: "#3B82F6",
    description: "AI and ML tutorials",
    tags: ["AI", "Machine Learning", "Python"],
    subcategories: ["Neural Networks", "LLM Training", "AI Integration"],
  },
  {
    id: "automation",
    name: "Automation",
    icon: "⚙️",
    color: "#10B981",
    description: "Automation scripts and tools",
    tags: ["Bash", "Python", "CLI"],
    subcategories: [
      "Desktop Automation",
      "System Scripts",
      "Productivity Tools",
    ],
  },
  {
    id: "blockchain",
    name: "Blockchain",
    icon: "⛓️",
    color: "#8B5CF6",
    description: "Blockchain development",
    tags: ["Blockchain", "Ethereum", "Smart Contracts"],
    subcategories: ["Smart Contracts", "DeFi", "Web3 Applications"],
  },
  {
    id: "data-apis",
    name: "Data & APIs",
    icon: "📊",
    color: "#F59E0B",
    description: "Database and API design",
    tags: ["Database", "API", "REST"],
    subcategories: ["Database Design", "API Development", "Data Management"],
  },
  {
    id: "devops",
    name: "DevOps",
    icon: "🚀",
    color: "#EF4444",
    description: "DevOps and deployment",
    tags: ["Docker", "Kubernetes", "AWS"],
    subcategories: ["Containerization", "Cloud Services", "CI/CD Pipelines"],
  },
  {
    id: "gaming",
    name: "Gaming",
    icon: "🎮",
    color: "#06B6D4",
    description: "Game development",
    tags: ["Game Development", "Python", "Pygame"],
    subcategories: ["Desktop Games", "Web Games", "Interactive Apps"],
  },
  {
    id: "system-admin",
    name: "System Administration",
    icon: "🛠️",
    color: "#6B7280",
    description: "System administration",
    tags: ["Git", "Linux", "System Administration"],
    subcategories: [
      "Version Control",
      "System Administration",
      "Programming Patterns",
    ],
  },
  {
    id: "web",
    name: "Web Development",
    icon: "🌐",
    color: "#F97316",
    description: "Web development tutorials",
    tags: ["JavaScript", "React", "TypeScript"],
    subcategories: ["Frontend", "Backend", "Full-Stack"],
  },
];

export const TAG_EXPAND_THRESHOLD = 4;

// Category slug mapping for consistent URL generation
export const CATEGORY_SLUG_MAP = new Map([
  ["AI & Machine Learning", "ai-machine-learning"],
  ["AI/ML", "aiml"],
  ["Machine Learning", "machine-learning"],
  ["Web Development", "web-development"],
  ["api", "api"],
  ["database", "database"],
  ["programming", "programming"],
  ["software", "software"],
  ["tips", "tips"],
  ["tutorials", "tutorials"],
  ["technology", "technology"],
  ["linux", "linux"],
  ["blockchain", "blockchain"],
  ["python", "python"],
  ["backend", "backend"],
  ["architecture", "architecture"],
  ["cloud", "cloud"],
  ["devops", "devops"],
  ["frontend", "frontend"],
  ["javascript", "javascript"],
  ["web", "web"],
  ["open-source", "open-source"],
  ["tools", "tools"],
  ["gaming", "gaming"],
]);
