/**
 * Cookie Consent Manager - TypeScript Implementation
 * Enhanced cookie consent functionality with proper typing
 */

// Type definitions for cookie consent functionality
export interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  consentGiven: boolean;
  consentDate: string;
  version: string;
}

export interface CookieConsentOptions {
  version?: string;
  debug?: boolean;
  delay?: number;
  expireDays?: number;
}

// Window interface extension - types are defined in src/types/global.d.ts
// No need to redeclare here

/**
 * Enhanced Cookie Consent Manager Class
 */
export class CookieConsentManager {
  // DOM element references
  private noticeElement: HTMLElement | null;
  private modalElement: HTMLElement | null;
  private policyModal: HTMLElement | null;
  private backdrop: HTMLElement | null;

  // State management
  private isConsentGiven: boolean;
  private preferences: CookiePreferences | null;
  private options: CookieConsentOptions;
  private focusTrapActive: boolean = false;
  private lastFocusedElement: HTMLElement | null = null;

  /**
   * Constructor with options
   */
  constructor(options: CookieConsentOptions = {}) {
    this.options = {
      version: "2.0",
      debug: false,
      delay: 1000,
      expireDays: 365,
      ...options,
    };

    // DOM element references
    this.noticeElement = document.getElementById("cookie-notice");
    this.modalElement = document.getElementById("cookie-modal");
    this.policyModal = document.getElementById("policy-modal");
    this.backdrop = document.getElementById("cookie-backdrop");

    // State management
    this.isConsentGiven = this.checkExistingConsent();
    this.preferences = this.loadPreferences();

    this.log("CookieConsentManager initialized", {
      hasConsent: this.isConsentGiven,
      preferences: this.preferences,
    });

    this.init();
  }

  /**
   * Initialize the cookie consent manager
   */
  private init(): void {
    // Show notice if no consent has been given
    if (!this.isConsentGiven) {
      this.scheduleNotice();
    }

    // Bind event listeners
    this.bindEventListeners();

    // Apply saved preferences
    this.applyPreferences();
  }

  /**
   * Schedule showing the notice with delay
   */
  private scheduleNotice(): void {
    setTimeout(() => {
      if (!this.isConsentGiven) {
        this.showNotice();
      }
    }, this.options.delay);
  }

  /**
   * Check if consent already exists
   */
  private checkExistingConsent(): boolean {
    try {
      return localStorage.getItem("cookieConsent") !== null;
    } catch (error) {
      this.log("Failed to check existing consent", error);
      return false;
    }
  }

  /**
   * Bind all event listeners
   */
  private bindEventListeners(): void {
    // Notice buttons
    this.bindNoticeButtons();

    // Modal controls
    this.bindModalControls();

    // Policy modal
    this.bindPolicyModal();

    // Keyboard navigation
    this.bindKeyboardNavigation();

    // Backdrop clicks
    this.bindBackdropClicks();

    // Window focus - reshow if needed
    this.bindWindowEvents();
  }

  /**
   * Bind notice button event listeners
   */
  private bindNoticeButtons(): void {
    const acceptButton = document.getElementById(
      "accept-cookies",
    ) as HTMLButtonElement | null;
    const rejectButton = document.getElementById(
      "reject-cookies",
    ) as HTMLButtonElement | null;
    const customizeButton = document.getElementById(
      "customize-cookies",
    ) as HTMLButtonElement | null;
    const closeButton = document.querySelector(
      ".cookie-close",
    ) as HTMLButtonElement | null;

    acceptButton?.addEventListener("click", () => this.acceptAll());
    rejectButton?.addEventListener("click", () => this.rejectAll());
    customizeButton?.addEventListener("click", () => this.showCustomize());
    closeButton?.addEventListener("click", () => this.dismissNotice());
  }

  /**
   * Bind modal control event listeners
   */
  private bindModalControls(): void {
    const closeModalButton = document.getElementById(
      "close-cookie-modal",
    ) as HTMLButtonElement | null;
    const savePreferencesButton = document.getElementById(
      "save-cookie-preferences",
    ) as HTMLButtonElement | null;
    const acceptAllButton = document.getElementById(
      "accept-all-cookies",
    ) as HTMLButtonElement | null;

    closeModalButton?.addEventListener("click", () => this.hideModal());
    savePreferencesButton?.addEventListener("click", () =>
      this.savePreferences(),
    );
    acceptAllButton?.addEventListener("click", () => this.acceptAll());
  }

  /**
   * Bind policy modal event listeners
   */
  private bindPolicyModal(): void {
    const policyLink = document.querySelector(
      "#cookie-notice a",
    ) as HTMLAnchorElement | null;
    const closePolicyButton = document.getElementById(
      "close-policy-modal",
    ) as HTMLButtonElement | null;

    policyLink?.addEventListener("click", (e: Event) => {
      e.preventDefault();
      this.showPolicy();
    });
    closePolicyButton?.addEventListener("click", () => this.hidePolicyModal());
  }

  /**
   * Bind keyboard navigation
   */
  private bindKeyboardNavigation(): void {
    document.addEventListener("keydown", (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          this.hideModal();
          this.hidePolicyModal();
          this.dismissNotice();
          break;
        case "Tab":
          this.handleTabNavigation(e);
          break;
      }
    });
  }

  /**
   * Handle tab navigation for focus trapping
   */
  private handleTabNavigation(e: KeyboardEvent): void {
    if (!this.focusTrapActive) return;

    const activeModal = this.getActiveModal();
    if (!activeModal) return;

    const focusableElements = activeModal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ) as NodeListOf<HTMLElement>;

    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }

  /**
   * Bind backdrop click events
   */
  private bindBackdropClicks(): void {
    [this.modalElement, this.policyModal, this.backdrop].forEach((element) => {
      element?.addEventListener("click", (e: MouseEvent) => {
        if (e.target === element) {
          this.hideModal();
          this.hidePolicyModal();
        }
      });
    });
  }

  /**
   * Bind window events
   */
  private bindWindowEvents(): void {
    window.addEventListener("focus", () => {
      // Reshow notice if consent expired or was cleared
      if (!this.isConsentGiven) {
        this.scheduleNotice();
      }
    });
  }

  /**
   * Get currently active modal
   */
  private getActiveModal(): HTMLElement | null {
    if (this.modalElement && !this.modalElement.hidden) {
      return this.modalElement;
    }
    if (this.policyModal && !this.policyModal.hidden) {
      return this.policyModal;
    }
    return null;
  }

  /**
   * Show cookie notice banner
   */
  showNotice(): void {
    if (this.noticeElement) {
      this.noticeElement.hidden = false;

      // Store last focused element
      this.lastFocusedElement = document.activeElement as HTMLElement;

      // Trigger CSS animation
      requestAnimationFrame(() => {
        if (this.noticeElement) {
          this.noticeElement.style.transform = "translateY(0)";
          this.noticeElement.style.opacity = "1";
        }
      });

      this.log("Cookie notice shown");
    }
  }

  /**
   * Dismiss cookie notice banner
   */
  dismissNotice(): void {
    if (this.noticeElement) {
      this.noticeElement.style.transform = "translateY(100%)";
      this.noticeElement.style.opacity = "0";

      setTimeout(() => {
        if (this.noticeElement) {
          this.noticeElement.hidden = true;
        }
      }, 300);

      this.log("Cookie notice dismissed");
    }
  }

  /**
   * Show customize modal
   */
  showCustomize(): void {
    this.showModal(this.modalElement);

    // Focus on first interactive element
    setTimeout(() => {
      const analyticsCheckbox = document.getElementById(
        "analytics-cookies",
      ) as HTMLInputElement | null;
      analyticsCheckbox?.focus();
    }, 100);

    this.log("Customize modal shown");
  }

  /**
   * Show policy modal
   */
  showPolicy(): void {
    this.showModal(this.policyModal);
    this.log("Policy modal shown");
  }

  /**
   * Show modal with backdrop
   */
  private showModal(modalElement: HTMLElement | null): void {
    if (modalElement && this.backdrop) {
      // Store last focused element
      this.lastFocusedElement = document.activeElement as HTMLElement;

      modalElement.hidden = false;
      this.backdrop.hidden = false;
      document.body.style.overflow = "hidden";

      // Enable focus trap
      this.focusTrapActive = true;

      // Focus trap
      this.trapFocus(modalElement);
    }
  }

  /**
   * Hide modal
   */
  hideModal(): void {
    if (this.modalElement && this.backdrop) {
      this.hideModalElement(this.modalElement);
    }
  }

  /**
   * Hide policy modal
   */
  hidePolicyModal(): void {
    if (this.policyModal && this.backdrop) {
      this.hideModalElement(this.policyModal);
    }
  }

  /**
   * Hide modal element and manage focus
   */
  private hideModalElement(modalElement: HTMLElement): void {
    modalElement.hidden = true;

    // Disable focus trap
    this.focusTrapActive = false;

    // Restore focus to last focused element
    if (this.lastFocusedElement) {
      this.lastFocusedElement.focus();
      this.lastFocusedElement = null;
    }

    // Hide backdrop if no other modals are visible
    const anyVisible = [...document.querySelectorAll(".cookie-modal")].some(
      (modal) => !(modal as HTMLElement).hidden,
    );

    if (!anyVisible && this.backdrop) {
      this.backdrop.hidden = true;
      document.body.style.overflow = "";
    }

    this.log("Modal hidden");
  }

  /**
   * Trap focus within modal
   */
  private trapFocus(modalElement: HTMLElement): void {
    const focusableElements = modalElement.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ) as NodeListOf<HTMLElement>;

    if (focusableElements.length === 0) return;

    // Set initial focus
    const firstElement = focusableElements[0];
    firstElement?.focus();
  }

  /**
   * Accept all cookies
   */
  acceptAll(): void {
    const preferences: CookiePreferences = {
      essential: true,
      analytics: true,
      marketing: true,
      consentGiven: true,
      consentDate: new Date().toISOString(),
      version: this.options.version || "2.0",
    };

    this.saveConsent(preferences);
    this.dismissNotice();
    this.hideModal();

    this.log("All cookies accepted");
  }

  /**
   * Reject all non-essential cookies
   */
  rejectAll(): void {
    const preferences: CookiePreferences = {
      essential: true, // Always true
      analytics: false,
      marketing: false,
      consentGiven: true,
      consentDate: new Date().toISOString(),
      version: this.options.version || "2.0",
    };

    this.saveConsent(preferences);
    this.dismissNotice();
    this.hideModal();

    this.log("Non-essential cookies rejected");
  }

  /**
   * Save custom preferences
   */
  savePreferences(): void {
    const analyticsCheckbox = document.getElementById(
      "analytics-cookies",
    ) as HTMLInputElement | null;
    const marketingCheckbox = document.getElementById(
      "marketing-cookies",
    ) as HTMLInputElement | null;

    const preferences: CookiePreferences = {
      essential: true, // Always true
      analytics: analyticsCheckbox?.checked || false,
      marketing: marketingCheckbox?.checked || false,
      consentGiven: true,
      consentDate: new Date().toISOString(),
      version: this.options.version || "2.0",
    };

    this.saveConsent(preferences);
    this.dismissNotice();
    this.hideModal();

    this.log("Custom preferences saved", preferences);
  }

  /**
   * Save consent to localStorage
   */
  private saveConsent(preferences: CookiePreferences): void {
    try {
      localStorage.setItem("cookieConsent", JSON.stringify(preferences));
      this.isConsentGiven = true;
      this.preferences = preferences;

      // Apply preferences
      this.applyPreferences();

      // Dispatch custom event for other scripts
      window.dispatchEvent(
        new CustomEvent("cookieConsentChanged", {
          detail: preferences,
        }),
      );

      this.log("Consent saved successfully", preferences);
    } catch (error) {
      this.log("Failed to save consent", error);
    }
  }

  /**
   * Load preferences from localStorage
   */
  private loadPreferences(): CookiePreferences | null {
    try {
      const stored = localStorage.getItem("cookieConsent");
      if (!stored) return null;

      const parsed = JSON.parse(stored) as CookiePreferences;

      // Validate the structure
      if (
        parsed &&
        typeof parsed.essential === "boolean" &&
        typeof parsed.analytics === "boolean" &&
        typeof parsed.marketing === "boolean"
      ) {
        return parsed;
      }
      return null;
    } catch (error) {
      this.log("Failed to load preferences", error);
      return null;
    }
  }

  /**
   * Apply saved preferences
   */
  private applyPreferences(): void {
    if (!this.preferences) return;

    // Apply analytics preference
    if (this.preferences.analytics) {
      this.enableAnalytics();
    } else {
      this.disableAnalytics();
    }

    // Apply marketing preference
    if (this.preferences.marketing) {
      this.enableMarketing();
    } else {
      this.disableMarketing();
    }

    this.log("Preferences applied", this.preferences);
  }

  /**
   * Enable analytics tracking
   */
  private enableAnalytics(): void {
    if (typeof window.gtag !== "undefined") {
      window.gtag("consent", "update", {
        analytics_storage: "granted",
      });
    }
    this.log("Analytics enabled");
  }

  /**
   * Disable analytics tracking
   */
  private disableAnalytics(): void {
    if (typeof window.gtag !== "undefined") {
      window.gtag("consent", "update", {
        analytics_storage: "denied",
      });
    }
    this.log("Analytics disabled");
  }

  /**
   * Enable marketing tracking
   */
  private enableMarketing(): void {
    if (typeof window.fbq !== "undefined") {
      window.fbq("consent", "grant");
    }
    this.log("Marketing enabled");
  }

  /**
   * Disable marketing tracking
   */
  private disableMarketing(): void {
    if (typeof window.fbq !== "undefined") {
      window.fbq("consent", "revoke");
    }
    this.log("Marketing disabled");
  }

  /**
   * Public API methods
   */
  getPreferences(): CookiePreferences | null {
    return this.preferences;
  }

  hasConsent(type: "essential" | "analytics" | "marketing"): boolean {
    if (!this.preferences) return false;
    if (type === "essential") return true; // Essential cookies are always allowed
    return this.preferences[type] || false;
  }

  resetConsent(): void {
    try {
      localStorage.removeItem("cookieConsent");
      this.isConsentGiven = false;
      this.preferences = null;
      this.showNotice();
      this.log("Consent reset");
    } catch (error) {
      this.log("Failed to reset consent", error);
    }
  }

  /**
   * Debug logging
   */
  private log(message: string, data?: any): void {
    if (this.options.debug) {
      console.log(`[CookieConsent] ${message}`, data);
    }
  }
}

/**
 * Initialize cookie consent when DOM is ready
 */
export function initializeCookieConsent() {
  if ((window as any).cookieConsent) {
    console.log("[CookieConsent] Already initialized");
    return;
  }

  try {
    (window as any).cookieConsent = new CookieConsentManager({
      debug: false, // Set to true for debugging
      delay: 1000,
      version: "2.0",
    });

    console.log("[CookieConsent] Initialized successfully");
  } catch (error) {
    console.error("[CookieConsent] Initialization failed:", error);
  }
}

// Note: CookieConsentManager is already exported as a named export above
