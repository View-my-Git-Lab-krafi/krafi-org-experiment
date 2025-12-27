/**
 * ButtonSystem - Advanced button interaction module
 * Provides mouse tracking, ripple effects, and enhanced interactions
 */
class ButtonSystem {
  constructor(options = {}) {
    this.options = {
      enableMouseTracking: true,
      enableRipple: true,
      enableLoadingReset: true,
      loadingResetDelay: 3000,
      ...options
    };
    
    this.initialized = false;
  }
  
  /**
   * Initialize all button interactions
   */
  init() {
    if (this.initialized) return;
    
    if (this.options.enableMouseTracking) {
      this.setupMouseTracking();
    }
    
    if (this.options.enableRipple) {
      this.setupRippleEffect();
    }
    
    if (this.options.enableLoadingReset) {
      this.setupLoadingSimulation();
    }
    
    this.setupPagination();
    this.setupSuperCategories();
    
    this.initialized = true;
  }
  
  /**
   * Mouse tracking for button glow effect
   * Updates CSS custom properties for radial gradient position
   */
  setupMouseTracking() {
    document.querySelectorAll('.button').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        btn.style.setProperty('--mouse-x', x + '%');
        btn.style.setProperty('--mouse-y', y + '%');
      });
    });
  }
  
  /**
   * Ripple effect on button click
   * Creates expanding circle animation from click point
   */
  setupRippleEffect() {
    document.querySelectorAll('.button').forEach(button => {
      button.addEventListener('click', function(e) {
        // Skip ripple for loading buttons
        if (this.classList.contains('button--loading') || 
            this.classList.contains('button--loading-dots')) {
          return;
        }
        
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        this.appendChild(ripple);
        
        setTimeout(() => {
          ripple.remove();
        }, 600);
      });
    });
  }
  
  /**
   * Pagination interaction handlers
   */
  setupPagination() {
    // Page number buttons
    document.querySelectorAll('.pagination .button').forEach(button => {
      button.addEventListener('click', function() {
        // Skip navigation buttons (they don't have numbers)
        if (isNaN(this.textContent.trim())) return;
        
        const pagination = this.closest('.pagination');
        if (pagination && !this.disabled) {
          pagination.querySelectorAll('.button').forEach(btn => {
            btn.classList.remove('active');
            btn.removeAttribute('aria-current');
          });
          this.classList.add('active');
          this.setAttribute('aria-current', 'page');
        }
      });
    });
    
    // Page size selector
    const pageSizeSelector = document.getElementById('page-size');
    if (pageSizeSelector) {
      pageSizeSelector.addEventListener('change', function(e) {
        this.dispatchEvent(new CustomEvent('page-size-changed', { 
          detail: { size: e.target.value } 
        }));
      });
    }
    
    // Jump to page
    const jumpButton = document.querySelector('.jump-to-page button');
    if (jumpButton) {
      jumpButton.addEventListener('click', function() {
        const pageInput = document.getElementById('jump-page');
        if (!pageInput) return;
        
        const page = parseInt(pageInput.value);
        const maxPage = parseInt(pageInput.max);
        
        if (page >= 1 && page <= maxPage) {
          const pagination = document.querySelector('.pagination');
          if (pagination) {
            pagination.querySelectorAll('.button').forEach(btn => {
              btn.classList.remove('active');
              btn.removeAttribute('aria-current');
              if (btn.textContent.trim() === page.toString()) {
                btn.classList.add('active');
                btn.setAttribute('aria-current', 'page');
              }
            });
          }
        }
      });
    }
  }
  
  /**
   * Auto-reset loading states after delay
   */
  setupLoadingSimulation() {
    document.querySelectorAll('.button--loading, .button--loading-dots').forEach(button => {
      setTimeout(() => {
        button.classList.remove('button--loading', 'button--loading-dots');
      }, this.options.loadingResetDelay);
    });
  }
  
  /**
   * Super category filter button interactions
   */
  setupSuperCategories() {
    const superCategoryButtons = document.querySelectorAll('.super-category-filter-btn');
    
    superCategoryButtons.forEach(button => {
      button.addEventListener('click', function() {
        if (this.classList.contains('disabled')) return;
        
        this.classList.toggle('active');
        this.setAttribute('aria-pressed', this.classList.contains('active'));
      });
    });
    
    // Demo controls
    this.setupDemoControls(superCategoryButtons);
  }
  
  /**
   * Setup demo control buttons for super categories
   */
  setupDemoControls(buttons) {
    const resetBtn = document.getElementById('reset-filters');
    const randomBtn = document.getElementById('random-activate');
    const disableBtn = document.getElementById('disable-random');
    const activateAllBtn = document.getElementById('activate-all');
    
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        buttons.forEach(button => {
          button.classList.remove('active', 'disabled');
          button.setAttribute('aria-pressed', 'false');
        });
      });
    }
    
    if (randomBtn) {
      randomBtn.addEventListener('click', () => {
        buttons.forEach(button => {
          if (Math.random() > 0.5) {
            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');
          } else {
            button.classList.remove('active');
            button.setAttribute('aria-pressed', 'false');
          }
        });
      });
    }
    
    if (disableBtn) {
      disableBtn.addEventListener('click', () => {
        buttons.forEach(button => button.classList.remove('disabled'));
        const randomIndex = Math.floor(Math.random() * buttons.length);
        buttons[randomIndex].classList.add('disabled');
      });
    }
    
    if (activateAllBtn) {
      activateAllBtn.addEventListener('click', () => {
        buttons.forEach(button => {
          if (!button.classList.contains('disabled')) {
            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');
          }
        });
      });
    }
  }
  
  /**
   * Set loading state on a button
   * @param {HTMLElement} button - Button element
   * @param {boolean} loading - Loading state
   * @param {string} type - 'spinner' or 'dots'
   */
  setLoading(button, loading = true, type = 'spinner') {
    if (loading) {
      button.classList.add(type === 'dots' ? 'button--loading-dots' : 'button--loading');
    } else {
      button.classList.remove('button--loading', 'button--loading-dots');
    }
  }
  
  /**
   * Programmatically trigger ripple effect
   * @param {HTMLElement} button - Button element
   * @param {number} x - X position (default: center)
   * @param {number} y - Y position (default: center)
   */
  triggerRipple(button, x = null, y = null) {
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    
    const posX = x !== null ? x - size / 2 : rect.width / 2 - size / 2;
    const posY = y !== null ? y - size / 2 : rect.height / 2 - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = posX + 'px';
    ripple.style.top = posY + 'px';
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  }
}

// Auto-initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  window.buttonSystem = new ButtonSystem();
  window.buttonSystem.init();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ButtonSystem;
}
