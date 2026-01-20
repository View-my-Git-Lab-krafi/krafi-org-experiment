/**
 * Mobile Navigation Module
 *
 * Handles mobile menu toggle, open/close behavior, focus management,
 * active link highlighting, and accessibility features for responsive navigation.
 *
 * @author Krafi Development Team
 * @version 2.0.0
 * @created 2025-12-28
 * @lastModified 2025-01-20
 *
 * Dependencies:
 * - ../utils/dom: DOM manipulation utilities (setState, getState)
 */

import { setState, getState } from "../utils/dom.js";

/**
 * MobileNavigation manages the mobile hamburger menu functionality.
 * It handles opening, closing, focus management, active states, and accessibility.
 */
export class MobileNavigation {
  // DOM Elements
  private toggle: HTMLElement | null = null;
  private nav: HTMLElement | null = null;
  private overlay: HTMLElement | null = null;
  private header: HTMLElement | null = null;
  private toggleIcon: HTMLElement | null = null;
  private navLinks: NodeListOf<HTMLAnchorElement> | null = null;

  // State
  private lastFocusedElement: HTMLElement | null = null;
  private focusableElements: HTMLElement[] = [];
  private scrollTimeout: ReturnType<typeof setTimeout> | null = null;
  private lastScrollY = 0;

  // Bound event handlers
  private escapeHandler = (e: KeyboardEvent): void => {
    if (e.key === "Escape" && getState(this.nav) === "open") {
      this.closeNav();
    }
  };

  /**
   * Initializes the mobile navigation.
   */
  init(): void {
    this.cacheElements();

    if (!this.toggle || !this.nav || !this.overlay) {
      return;
    }

    this.setupEventListeners();
    this.handleActiveStates();
  }

  /**
   * Caches references to DOM elements.
   */
  private cacheElements(): void {
    this.toggle = document.getElementById("mobileToggle");
    this.nav = document.getElementById("mobileMenu");
    this.overlay = document.getElementById("mobileOverlay");
    this.header = document.getElementById("siteHeader");
    this.toggleIcon = this.toggle?.querySelector(
      ".mobile-toggle__icon--open",
    ) as HTMLElement | null;
    this.navLinks = document.querySelectorAll(".nav-link, .mobile-nav__link");
  }

  /**
   * Sets up all event listeners.
   */
  private setupEventListeners(): void {
    // Toggle button
    this.toggle?.addEventListener("click", (e: MouseEvent) => {
      e.preventDefault();
      this.toggleNav();
    });

    // Overlay click
    this.overlay?.addEventListener("click", () => this.closeNav());

    // Escape key
    document.addEventListener("keydown", this.escapeHandler);

    // Resize handler - close menu on desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024 && getState(this.nav) === "open") {
        this.closeNav();
      }
    });

    // Link clicks - close menu and add animation
    this.nav?.querySelectorAll("a").forEach((link) => {
      link.addEventListener(
        "click",
        (e: MouseEvent) => {
          // Add click animation
          const target = e.currentTarget as HTMLElement;
          target.style.transform = "scale(0.98)";
          setTimeout(() => {
            target.style.transform = "";
          }, 150);

          this.closeNav();
        },
        { once: true },
      );
    });

    // Touch scroll prevention
    document.addEventListener(
      "touchmove",
      (e: TouchEvent) => {
        const target = e.target as Element | null;
        if (
          getState(this.nav) === "open" &&
          target &&
          !target.closest(".mobile-nav")
        ) {
          e.preventDefault();
        }
      },
      { passive: false },
    );

    // Scroll behavior
    window.addEventListener("scroll", this.handleScroll, { passive: true });
  }

  /**
   * Handles scroll events with debouncing.
   */
  private handleScroll = (): void => {
    if (this.scrollTimeout) {
      clearTimeout(this.scrollTimeout);
    }

    this.scrollTimeout = setTimeout(() => {
      this.handleScrollEnd();
    }, 150);
  };

  /**
   * Handles scroll end - applies scrolled state to header.
   */
  private handleScrollEnd(): void {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 10) {
      this.header?.classList.add("scrolled");
    } else {
      this.header?.classList.remove("scrolled");
    }

    this.lastScrollY = currentScrollY;
  }

  /**
   * Sets up enhanced keyboard navigation for the mobile menu.
   */
  private setupKeyboardNavigation(): void {
    if (!this.nav) return;

    this.nav.addEventListener("keydown", (e: KeyboardEvent) => {
      const focusable = this.focusableElements;
      const currentIndex = focusable.indexOf(
        document.activeElement as HTMLElement,
      );

      switch (e.key) {
        case "Tab":
          this.handleTabNavigation(e, focusable, currentIndex);
          break;
        case "ArrowDown":
        case "ArrowUp":
          e.preventDefault();
          this.handleArrowNavigation(e, focusable, currentIndex);
          break;
        case "Home":
          e.preventDefault();
          focusable[0]?.focus();
          break;
        case "End":
          e.preventDefault();
          focusable[focusable.length - 1]?.focus();
          break;
      }
    });
  }

  /**
   * Handles Tab navigation with trap behavior.
   */
  private handleTabNavigation(
    e: KeyboardEvent,
    focusable: HTMLElement[],
    currentIndex: number,
  ): void {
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

  /**
   * Handles Arrow key navigation.
   */
  private handleArrowNavigation(
    e: KeyboardEvent,
    focusable: HTMLElement[],
    currentIndex: number,
  ): void {
    const isDown = e.key === "ArrowDown";
    let nextIndex: number;

    if (isDown) {
      nextIndex = (currentIndex + 1) % focusable.length;
    } else {
      nextIndex = currentIndex <= 0 ? focusable.length - 1 : currentIndex - 1;
    }

    focusable[nextIndex]?.focus();
  }

  /**
   * Updates the list of focusable elements.
   */
  private updateFocusableElements(): void {
    if (!this.nav) return;

    const selector =
      'a, button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    this.focusableElements = Array.from(
      this.nav.querySelectorAll<HTMLElement>(selector),
    );
  }

  /**
   * Highlights the active navigation link based on current URL.
   */
  private handleActiveStates(): void {
    if (!this.navLinks) return;

    const currentPath = window.location.pathname;

    this.navLinks.forEach((link: HTMLAnchorElement) => {
      const linkPath = new URL(link.href).pathname;

      if (
        linkPath === currentPath ||
        (currentPath !== "/" &&
          linkPath !== "/" &&
          currentPath.startsWith(linkPath))
      ) {
        this.setActiveLink(link);
      }
    });
  }

  /**
   * Sets the active link and removes active state from others.
   */
  private setActiveLink(activeLink: HTMLAnchorElement | null): void {
    if (!this.navLinks) return;

    this.navLinks.forEach((link) => {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    });

    if (activeLink) {
      activeLink.classList.add("active");
      activeLink.setAttribute("aria-current", "page");
    }
  }

  /**
   * Toggles the mobile navigation.
   */
  toggleNav(): void {
    if (getState(this.nav) === "open") {
      this.closeNav();
    } else {
      this.openNav();
    }
  }

  /**
   * Opens the mobile navigation menu.
   */
  openNav(): void {
    if (!this.nav || !this.overlay || !this.toggle) return;

    this.lastFocusedElement = document.activeElement as HTMLElement;

    // Set states
    setState(this.nav, "open");
    setState(this.overlay, "active");
    if (this.header) setState(this.header, "nav-open");

    // Update ARIA
    this.toggle.setAttribute("aria-expanded", "true");
    if (this.toggleIcon) setState(this.toggleIcon, "active");

    // Lock body scroll
    document.body.classList.add("menu-open");

    // Update focusable elements and focus first
    this.updateFocusableElements();
    this.setupKeyboardNavigation();

    setTimeout(() => {
      this.focusableElements[0]?.focus();
    }, 100);
  }

  /**
   * Closes the mobile navigation menu.
   */
  closeNav(): void {
    if (!this.nav || !this.overlay || !this.toggle) return;

    // Clear states
    setState(this.nav, null);
    setState(this.overlay, null);
    if (this.header) setState(this.header, null);

    // Update ARIA
    this.toggle.setAttribute("aria-expanded", "false");
    if (this.toggleIcon) setState(this.toggleIcon, null);

    // Restore body scroll
    document.body.classList.remove("menu-open");

    // Restore focus
    this.lastFocusedElement?.focus();
  }

  // ===== Public API =====

  /**
   * Gets the currently active navigation link.
   */
  getActiveLink(): HTMLAnchorElement | null {
    if (!this.navLinks) return null;
    return (
      Array.from(this.navLinks).find((link) =>
        link.classList.contains("active"),
      ) ?? null
    );
  }

  /**
   * Refreshes active link states (useful after navigation).
   */
  refreshActiveStates(): void {
    this.handleActiveStates();
  }

  /**
   * Navigates to a specific path.
   */
  navigateTo(path: string): void {
    window.location.href = path;
  }

  /**
   * Destroys the instance and cleans up event listeners.
   */
  destroy(): void {
    document.removeEventListener("keydown", this.escapeHandler);
    window.removeEventListener("resize", () => {
      if (window.innerWidth >= 1024 && getState(this.nav) === "open") {
        this.closeNav();
      }
    });
    window.removeEventListener("scroll", this.handleScroll);

    if (getState(this.nav) === "open") {
      this.closeNav();
    }
  }
}
