/**
 * Professional Navigation JavaScript
 * Handles mobile menu, active states, and navigation interactions
 */

class ProfessionalNavigation {
  constructor() {
    this.navbar = document.getElementById('professional-navbar');
    this.mobileToggle = document.getElementById('mobile-menu-toggle');
    this.mobileMenu = document.getElementById('mobile-menu');
    this.mobileOverlay = document.getElementById('mobile-menu-overlay');
    this.mobileClose = document.getElementById('mobile-menu-close');
    this.mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    this.navLinks = document.querySelectorAll('.nav-link');
    
    this.isMobileMenuOpen = false;
    this.lastScrollY = window.scrollY;
    this.isScrolling = false;
    
    this.init();
  }
  
  init() {
    if (!this.navbar) return;
    
    this.setupEventListeners();
    this.handleActiveStates();
    this.setupScrollBehavior();
    this.setupKeyboardNavigation();
    
    console.log('🎯 Professional Navigation initialized');
  }
  
  setupEventListeners() {
    // Mobile menu toggle
    if (this.mobileToggle) {
      this.mobileToggle.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleMobileMenu();
      });
    }
    
    // Mobile close button
    if (this.mobileClose) {
      this.mobileClose.addEventListener('click', (e) => {
        e.preventDefault();
        this.closeMobileMenu();
      });
    }
    
    // Mobile overlay click
    if (this.mobileOverlay) {
      this.mobileOverlay.addEventListener('click', (e) => {
        if (e.target === this.mobileOverlay) {
          this.closeMobileMenu();
        }
      });
    }
    
    // Mobile navigation links
    this.mobileNavLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        // Add click animation
        link.style.transform = 'scale(0.98)';
        setTimeout(() => {
          link.style.transform = '';
        }, 150);
        
        // Close menu after a short delay for UX
        setTimeout(() => {
          this.closeMobileMenu();
        }, 200);
      });
    });
    
    // Desktop navigation links
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        this.setActiveLink(link);
      });
    });
    
    // Escape key to close mobile menu
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isMobileMenuOpen) {
        this.closeMobileMenu();
      }
    });
    
    // Window resize handler
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && this.isMobileMenuOpen) {
        this.closeMobileMenu();
      }
    });
    
    // Prevent body scroll when mobile menu is open
    document.addEventListener('touchmove', (e) => {
      if (this.isMobileMenuOpen && !e.target.closest('.mobile-menu')) {
        e.preventDefault();
      }
    }, { passive: false });
  }
  
  toggleMobileMenu() {
    if (this.isMobileMenuOpen) {
      this.closeMobileMenu();
    } else {
      this.openMobileMenu();
    }
  }
  
  openMobileMenu() {
    if (this.isMobileMenuOpen) return;
    
    this.isMobileMenuOpen = true;
    
    // Update toggle button state
    if (this.mobileToggle) {
      this.mobileToggle.setAttribute('aria-expanded', 'true');
    }
    
    // Show overlay and menu
    if (this.mobileOverlay) {
      this.mobileOverlay.classList.add('active');
    }
    
    // Prevent body scroll
    document.body.classList.add('menu-open');
    
    // Focus management
    setTimeout(() => {
      if (this.mobileClose) {
        this.mobileClose.focus();
      }
    }, 300);
    
    // Add event listener for escape key
    document.addEventListener('keydown', this.escapeHandler);
    
    console.log('📱 Mobile menu opened');
  }
  
  closeMobileMenu() {
    if (!this.isMobileMenuOpen) return;
    
    this.isMobileMenuOpen = false;
    
    // Update toggle button state
    if (this.mobileToggle) {
      this.mobileToggle.setAttribute('aria-expanded', 'false');
    }
    
    // Hide overlay and menu
    if (this.mobileOverlay) {
      this.mobileOverlay.classList.remove('active');
    }
    
    // Restore body scroll
    document.body.classList.remove('menu-open');
    
    // Return focus to toggle button
    if (this.mobileToggle) {
      this.mobileToggle.focus();
    }
    
    // Remove escape key listener
    document.removeEventListener('keydown', this.escapeHandler);
    
    console.log('📱 Mobile menu closed');
  }
  
  escapeHandler = (e) => {
    if (e.key === 'Escape') {
      this.closeMobileMenu();
    }
  };
  
  handleActiveStates() {
    // Set active link based on current page
    const currentPath = window.location.pathname;
    
    this.navLinks.forEach(link => {
      const linkPath = new URL(link.href).pathname;
      
      if (linkPath === currentPath || 
          (currentPath !== '/' && linkPath !== '/' && currentPath.startsWith(linkPath))) {
        this.setActiveLink(link);
      }
    });
  }
  
  setActiveLink(activeLink) {
    // Remove active class from all links
    [...this.navLinks, ...this.mobileNavLinks].forEach(link => {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    });
    
    // Add active class to current link
    if (activeLink) {
      activeLink.classList.add('active');
      activeLink.setAttribute('aria-current', 'page');
    }
  }
  
  setupScrollBehavior() {
    let scrollTimeout;
    
    const handleScroll = () => {
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
      
      scrollTimeout = setTimeout(() => {
        this.handleScrollEnd();
      }, 150);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
  }
  
  handleScrollEnd() {
    const currentScrollY = window.scrollY;
    
    // Add scrolled class for styling
    if (currentScrollY > 10) {
      this.navbar.classList.add('scrolled');
    } else {
      this.navbar.classList.remove('scrolled');
    }
    
    this.lastScrollY = currentScrollY;
  }
  
  setupKeyboardNavigation() {
    // Enhanced keyboard navigation for mobile menu
    if (this.mobileMenu) {
      const focusableElements = this.mobileMenu.querySelectorAll(
        'a, button, [tabindex]:not([tabindex="-1"])'
      );
      
      this.mobileMenu.addEventListener('keydown', (e) => {
        const focusable = Array.from(focusableElements);
        const currentIndex = focusable.indexOf(document.activeElement);
        
        switch (e.key) {
          case 'Tab':
            this.handleTabNavigation(e, focusable, currentIndex);
            break;
          case 'ArrowDown':
          case 'ArrowUp':
            e.preventDefault();
            this.handleArrowNavigation(e, focusable, currentIndex);
            break;
          case 'Home':
            e.preventDefault();
            focusable[0]?.focus();
            break;
          case 'End':
            e.preventDefault();
            focusable[focusable.length - 1]?.focus();
            break;
        }
      });
    }
  }
  
  handleTabNavigation(e, focusable, currentIndex) {
    const firstIndex = 0;
    const lastIndex = focusable.length - 1;
    
    if (e.shiftKey) {
      // Shift + Tab (backwards)
      if (currentIndex <= firstIndex) {
        e.preventDefault();
        focusable[lastIndex]?.focus();
      }
    } else {
      // Tab (forwards)
      if (currentIndex >= lastIndex) {
        e.preventDefault();
        focusable[firstIndex]?.focus();
      }
    }
  }
  
  handleArrowNavigation(e, focusable, currentIndex) {
    const isDown = e.key === 'ArrowDown';
    let nextIndex;
    
    if (isDown) {
      nextIndex = (currentIndex + 1) % focusable.length;
    } else {
      nextIndex = currentIndex <= 0 ? focusable.length - 1 : currentIndex - 1;
    }
    
    focusable[nextIndex]?.focus();
  }
  
  // Public API methods
  getCurrentActiveLink() {
    return this.navbar?.querySelector('.nav-link.active, .mobile-nav-link.active');
  }
  
  navigateTo(path) {
    window.location.href = path;
  }
  
  refreshActiveStates() {
    this.handleActiveStates();
  }
  
  destroy() {
    // Clean up event listeners
    document.removeEventListener('keydown', this.escapeHandler);
    
    // Close mobile menu if open
    if (this.isMobileMenuOpen) {
      this.closeMobileMenu();
    }
    
    console.log('🧹 Professional Navigation destroyed');
  }
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Only initialize if the professional nav exists
  if (document.getElementById('professional-navbar')) {
    window.professionalNav = new ProfessionalNavigation();
  }
});

// Export for manual initialization if needed
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ProfessionalNavigation;
}