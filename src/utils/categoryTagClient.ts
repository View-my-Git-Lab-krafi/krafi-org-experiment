/**
 * Client-side utilities for Category & Tag interactions
 * Handles search, animations, and user interactions
 */

import type {
  SuperCategoryItem,
  CategoryItem,
  TagItem,
  SearchResult,
  AnimationConfig
} from "../types/categoryTag.js";

export interface ClientState {
  searchQuery: string;
  isSearching: boolean;
  showResults: boolean;
  visibleSections: {
    superCategories: boolean;
    categories: boolean;
    tags: boolean;
  };
}

export interface EventHandlers {
  onSearch?: (query: string, results: SearchResult) => void;
  onSectionVisibilityChange?: (sections: ClientState["visibleSections"]) => void;
  onCardClick?: (item: SuperCategoryItem | CategoryItem | TagItem) => void;
}

export class CategoryTagClient {
  private state: ClientState;
  private eventHandlers: EventHandlers;
  private animationConfig: AnimationConfig;
  private searchTimeout: number | null = null;
  private observer: IntersectionObserver | null = null;
  private animationIntervals: (number | NodeJS.Timeout)[] = [];

  constructor(
    eventHandlers: EventHandlers = {},
    animationConfig: AnimationConfig
  ) {
    this.eventHandlers = eventHandlers;
    this.animationConfig = animationConfig;
    this.state = {
      searchQuery: "",
      isSearching: false,
      showResults: false,
      visibleSections: {
        superCategories: true,
        categories: true,
        tags: true
      }
    };
  }

  /**
   * Initialize client-side functionality
   */
  initialize(): void {
    this.setupSearch();
    this.setupAnimations();
    this.setupAccessibility();
    this.setupEventListeners();
  }

  /**
   * Setup search functionality with debouncing
   */
  private setupSearch(): void {
    const searchInput = document.getElementById('searchInput') as HTMLInputElement;
    const clearButton = document.getElementById('clearSearch') as HTMLButtonElement;
    const searchResults = document.getElementById('searchResults') as HTMLElement;
    const searchResultsText = document.getElementById('searchResultsText') as HTMLElement;

    if (!searchInput || !clearButton || !searchResults || !searchResultsText) {
      console.warn('Search elements not found');
      return;
    }

    // Debounced search
    searchInput.addEventListener('input', (e) => {
      const query = (e.target as HTMLInputElement).value;
      this.handleSearch(query);
    });

    // Clear search
    clearButton.addEventListener('click', () => {
      searchInput.value = '';
      this.handleSearch('');
      searchInput.focus();
    });

    // Keyboard shortcuts
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        clearButton.click();
      }
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !searchInput.matches(':focus')) {
        e.preventDefault();
        searchInput.focus();
      }
    });
  }

  /**
   * Handle search with debouncing and caching
   */
  private handleSearch(query: string): void {
    // Clear previous timeout
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }

    // Debounce search
    this.searchTimeout = window.setTimeout(() => {
      this.performSearch(query);
    }, this.animationConfig.entranceDuration);
  }

  /**
   * Perform actual search operation
   */
  private performSearch(query: string): void {
    this.state.searchQuery = query;
    this.state.isSearching = query.length > 0;

    const allCards = document.querySelectorAll('.tech-stack-card, .category-card, .tag-card');
    let visibleCounts = { superCategories: 0, categories: 0, tags: 0 };

    // Filter cards based on search
    allCards.forEach(card => {
      const cardElement = card as HTMLElement;
      const name = cardElement.dataset.name || '';
      const isVisible = name.toLowerCase().includes(query.toLowerCase());

      if (isVisible) {
        cardElement.style.display = '';
        cardElement.style.animationPlayState = 'running';
        
        // Count visible cards by type
        if (cardElement.classList.contains('tech-stack-card')) {
          visibleCounts.superCategories++;
        } else if (cardElement.classList.contains('category-card')) {
          visibleCounts.categories++;
        } else if (cardElement.classList.contains('tag-card')) {
          visibleCounts.tags++;
        }
      } else {
        cardElement.style.display = 'none';
        cardElement.classList.remove('virus-scan');
      }
    });

    // Update section visibility
    const sections = {
      superCategories: visibleCounts.superCategories > 0,
      categories: visibleCounts.categories > 0,
      tags: visibleCounts.tags > 0
    };

    this.updateSectionVisibility(sections);

    // Update search results display
    this.updateSearchResults(query, visibleCounts);

    // Call event handler
    if (this.eventHandlers.onSearch) {
      this.eventHandlers.onSearch(query, {
        superCategories: visibleCounts.superCategories,
        categories: visibleCounts.categories,
        tags: visibleCounts.tags,
        total: visibleCounts.superCategories + visibleCounts.categories + visibleCounts.tags
      });
    }
  }

  /**
   * Update section visibility
   */
  private updateSectionVisibility(sections: ClientState["visibleSections"]): void {
    const superCategorySection = document.querySelector('section:nth-of-type(2)') as HTMLElement;
    const categorySection = document.querySelector('section:nth-of-type(3)') as HTMLElement;
    const tagSection = document.querySelector('section:last-of-type') as HTMLElement;

    if (superCategorySection) {
      superCategorySection.style.display = sections.superCategories ? '' : 'none';
    }
    if (categorySection) {
      categorySection.style.display = sections.categories ? '' : 'none';
    }
    if (tagSection) {
      tagSection.style.display = sections.tags ? '' : 'none';
    }

    this.state.visibleSections = sections;

    if (this.eventHandlers.onSectionVisibilityChange) {
      this.eventHandlers.onSectionVisibilityChange(sections);
    }
  }

  /**
   * Update search results display
   */
  private updateSearchResults(
    query: string,
    counts: { superCategories: number; categories: number; tags: number }
  ): void {
    const searchResults = document.getElementById('searchResults') as HTMLElement;
    const searchResultsText = document.getElementById('searchResultsText') as HTMLElement;
    const clearButton = document.getElementById('clearSearch') as HTMLButtonElement;

    if (!searchResults || !searchResultsText || !clearButton) return;

    const total = counts.superCategories + counts.categories + counts.tags;

    if (query.length > 0) {
      searchResults.style.display = '';
      searchResultsText.textContent = `Found ${total} result${total !== 1 ? 's' : ''} for "${query}"`;
      
      // Add glow effect based on results
      searchResults.style.boxShadow = total > 0 
        ? '0 0 30px rgba(var(--primary), 0.3)' 
        : '0 0 20px rgba(var(--muted-foreground), 0.2)';

      // Scroll to first visible card
      this.scrollToFirstResult();
    } else {
      searchResults.style.display = 'none';
      this.updateSectionVisibility({
        superCategories: true,
        categories: true,
        tags: true
      });
    }

    // Update clear button visibility
    clearButton.style.display = query.length > 0 ? '' : 'none';
    clearButton.style.opacity = query.length > 0 ? '1' : '0';
  }

  /**
   * Scroll to first visible search result
   */
  private scrollToFirstResult(): void {
    const firstVisibleCard = document.querySelector(
      '.tech-stack-card[style*="display: block"], .category-card[style*="display: block"], .tag-card[style*="display: block"]'
    ) as HTMLElement;

    if (firstVisibleCard) {
      setTimeout(() => {
        firstVisibleCard.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center' 
        });
      }, 300);
    }
  }

  /**
   * Setup animations with intersection observer
   */
  private setupAnimations(): void {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, { 
      threshold: 0.1, 
      rootMargin: '0px 0px -50px 0px' 
    });

    // Observe all cards
    const allCards = document.querySelectorAll('.tech-stack-card, .category-card, .tag-card');
    allCards.forEach(card => {
      this.observer!.observe(card);
    });

    // Setup virus scan animations
    this.setupVirusScanAnimations();
  }

  /**
   * Setup virus scan animations
   */
  private setupVirusScanAnimations(): void {
    const cardTypes = [
      {
        selector: '.tech-stack-card',
        cards: document.querySelectorAll('.tech-stack-card') as NodeListOf<HTMLElement>,
        delay: this.animationConfig.staggerDelay,
        interval: 5000
      },
      {
        selector: '.category-card',
        cards: document.querySelectorAll('.category-card') as NodeListOf<HTMLElement>,
        delay: this.animationConfig.staggerDelay * 0.8,
        interval: 4000
      },
      {
        selector: '.tag-card',
        cards: document.querySelectorAll('.tag-card') as NodeListOf<HTMLElement>,
        delay: this.animationConfig.staggerDelay * 0.6,
        interval: 3000
      }
    ];

    // Initialize animation delays
    cardTypes.forEach(({ cards, delay }) => {
      cards.forEach((card, index) => {
        card.style.setProperty('--animation-delay', `${index * delay}ms`);
      });
    });

    // Start animations after page load
    setTimeout(() => {
      this.startVirusScanAnimations(cardTypes);
    }, 3000);
  }

  /**
   * Start virus scan animations
   */
  private startVirusScanAnimations(cardTypes: any[]): void {
    cardTypes.forEach(({ cards, interval }) => {
      let index = 0;
      
      const animate = () => {
        // Clear previous scans
        cards.forEach((card: HTMLElement) => card.classList.remove('virus-scan'));
        
        // Apply scan to current card
        const card = cards[index];
        if (card) {
          card.classList.add('virus-scan');
        }
        
        // Move to next card
        index = (index + 1) % cards.length;
      };

      // Start immediately and set interval
      animate();
      const animationInterval = setInterval(animate, interval);
      this.animationIntervals.push(animationInterval);
    });
  }

  /**
   * Setup accessibility features
   */
  private setupAccessibility(): void {
    // Add ARIA labels and descriptions
    this.addAccessibilityAttributes();

    // Setup keyboard navigation
    this.setupKeyboardNavigation();

    // Handle reduced motion preference
    this.handleReducedMotion();
  }

  /**
   * Add accessibility attributes
   */
  private addAccessibilityAttributes(): void {
    const searchInput = document.getElementById('searchInput') as HTMLInputElement;
    if (searchInput) {
      searchInput.setAttribute('aria-describedby', 'search-help');
      searchInput.setAttribute('role', 'searchbox');
    }

    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
      section.setAttribute('aria-label', `Section ${index + 1}`);
    });

    const cards = document.querySelectorAll('.tech-stack-card, .category-card, .tag-card');
    cards.forEach(card => {
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
    });
  }

  /**
   * Setup keyboard navigation
   */
  private setupKeyboardNavigation(): void {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const focusedElement = document.activeElement;
        if (focusedElement?.classList.contains('tech-stack-card') || 
            focusedElement?.classList.contains('category-card') ||
            focusedElement?.classList.contains('tag-card')) {
          e.preventDefault();
          // Trigger click
          (focusedElement as HTMLElement).click();
        }
      }
    });
  }

  /**
   * Handle reduced motion preference
   */
  private handleReducedMotion(): void {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        // Disable animations
        document.body.classList.add('reduce-motion');
        this.clearAnimations();
      } else {
        // Enable animations
        document.body.classList.remove('reduce-motion');
        this.setupAnimations();
      }
    };

    prefersReducedMotion.addEventListener('change', handleMotionChange);
    
    // Initial check
    if (prefersReducedMotion.matches) {
      document.body.classList.add('reduce-motion');
    }
  }

  /**
   * Setup additional event listeners
   */
  private setupEventListeners(): void {
    // Card click handlers
    const cards = document.querySelectorAll('.tech-stack-card, .category-card, .tag-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        if (this.eventHandlers.onCardClick) {
          // Extract data and call handler
          // This would need to be implemented based on the actual card structure
        }
      });
    });

    // Memory cleanup
    window.addEventListener('beforeunload', () => {
      this.cleanup();
    });
  }

  /**
   * Clear all animations
   */
  private clearAnimations(): void {
    this.animationIntervals.forEach(interval => {
      if (typeof interval === 'number') {
        clearInterval(interval);
      } else {
        clearInterval(interval as NodeJS.Timeout);
      }
    });
    this.animationIntervals = [];
  }

  /**
   * Cleanup resources
   */
  cleanup(): void {
    this.clearAnimations();
    
    if (this.observer) {
      this.observer.disconnect();
    }
    
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
  }

  /**
   * Get current state
   */
  getState(): ClientState {
    return { ...this.state };
  }

  /**
   * Update state
   */
  updateState(updates: Partial<ClientState>): void {
    this.state = { ...this.state, ...updates };
  }
}