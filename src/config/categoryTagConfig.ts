/**
 * Category & Tag Configuration
 * Centralized configuration for the category and tag system
 */

import type { CategoryTagConfig } from "../types/categoryTag.js";

export const categoryTagConfig: CategoryTagConfig = {
  sections: {
    superCategory: {
      enabled: true,
      title: "Technology Stacks",
      description: "Browse content by major technology categories",
      icon: "🌐"
    },
    category: {
      title: "Categories",
      description: "Explore content organized by categories",
      icon: "📁"
    },
    tag: {
      title: "Popular Tags",
      description: "Find content by specific topics and technologies",
      icon: "🏷️"
    }
  },

  images: {
    superCategories: {
      exact: {
        'ai-ml': '/images/super-categories/light/ai-ml.webp',
        'automation': '/images/super-categories/light/automation.webp',
        'blockchain': '/images/super-categories/light/blockchain.webp',
        'data-apis': '/images/super-categories/light/data-apis.webp',
        'devops': '/images/super-categories/light/devops.webp',
        'gaming': '/images/super-categories/light/gaming.webp',
        'system-admin': '/images/super-categories/light/system-admin.webp',
        'web': '/images/super-categories/light/web.webp'
      },
      partial: {
        'ai': 'ai-ml',
        'ml': 'ai-ml',
        'machine-learning': 'ai-ml',
        'automation': 'automation',
        'automation-tools': 'automation',
        'blockchain': 'blockchain',
        'crypto': 'blockchain',
        'data': 'data-apis',
        'apis': 'data-apis',
        'devops': 'devops',
        'infrastructure': 'devops',
        'gaming': 'gaming',
        'games': 'gaming',
        'system': 'system-admin',
        'admin': 'system-admin',
        'web': 'web',
        'website': 'web',
        'frontend': 'web',
        'backend': 'web'
      },
      variations: {
        'ai_ml': 'ai-ml',
        'system_admin': 'system-admin',
        'data_apis': 'data-apis'
      },
      fallback: '/images/super-categories/light/default.webp'
    },

    categories: {
      exact: {
        'ai-machine-learning': '/images/categories/light/ai-machine-learning.webp',
        'cloud': '/images/categories/light/cloud.webp',
        'database': '/images/categories/light/database.webp',
        'devops': '/images/categories/light/devops.webp',
        'gaming': '/images/categories/light/gaming.webp',
        'javascript': '/images/categories/light/javascript.webp',
        'linux': '/images/categories/light/linux.webp',
        'mobile': '/images/categories/light/mobile.webp',
        'python': '/images/categories/light/python.webp',
        'security': '/images/categories/light/security.webp',
        'software': '/images/categories/light/software.webp',
        'technology': '/images/categories/light/technology.webp',
        'web': '/images/categories/light/web.webp'
      },
      partial: {
        'ai': 'ai-machine-learning',
        'ml': 'ai-machine-learning',
        'machine-learning': 'ai-machine-learning',
        'tech': 'technology',
        'js': 'javascript',
        'coding': 'software',
        'dev': 'software',
        'development': 'software',
        'ops': 'devops',
        'operations': 'devops',
        'mobile-app': 'mobile',
        'apps': 'mobile',
        'cyber': 'security',
        'safety': 'security',
        'data': 'database',
        'storage': 'database',
        'cloud-computing': 'cloud',
        'servers': 'cloud'
      },
      variations: {
        'ai': 'ai-machine-learning',
        'ml': 'ai-machine-learning',
        'machine-learning': 'ai-machine-learning',
        'tech': 'technology',
        'js': 'javascript',
        'coding': 'software',
        'dev': 'software',
        'development': 'software',
        'ops': 'devops',
        'operations': 'devops',
        'mobile-app': 'mobile',
        'apps': 'mobile',
        'cyber': 'security',
        'safety': 'security',
        'data': 'database',
        'storage': 'database',
        'cloud-computing': 'cloud',
        'servers': 'cloud'
      },
      fallback: '/images/categories/light/default.webp'
    },

    tags: {
      // Tags don't use images - they use text-only styling
      exact: {},
      partial: {},
      variations: {},
      fallback: ''
    }
  },

  animations: {
    entranceDuration: 600,
    staggerDelay: 100,
    hoverScale: 1.05,
    transitionDuration: 300
  },

  accessibility: {
    reducedMotion: false,
    highContrast: false,
    keyboardNavigation: true
  },

  responsive: {
    breakpoints: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px"
    },
    cardSizes: {
      superCategory: { width: 200, height: 150 },
      category: { width: 160, height: 120 },
      tag: { width: 120, height: 90 }
    }
  },

  performance: {
    searchDebounce: 200,
    animationDelay: 50,
    maxCards: 500,
    enableCaching: true
  }
};

export default categoryTagConfig;