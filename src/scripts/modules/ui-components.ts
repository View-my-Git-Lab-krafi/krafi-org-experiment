/**
 * UI Components Module
 *
 * Handles various UI component functionality including code block copy,
 * form handling, and interactive button systems with mouse tracking
 * and ripple effects.
 *
 * @author Krafi Development Team
 * @version 1.0.0
 * @created 2025-12-28
 * @lastModified 2025-12-28
 * @copyright © 2025 Krafi. All rights reserved.
 *
 * Dependencies:
 * - navigator.clipboard API for clipboard operations
 *
 * @example
 * ```typescript
 * import { CodeBlockCopy, FormHandler, ButtonSystem } from '../modules/ui-components.ts';
 *
 * const codeBlock = new CodeBlockCopy();
 * codeBlock.init();
 *
 * const formHandler = new FormHandler();
 * formHandler.init();
 * ```
 */

/**
 * CodeBlockCopy handles the copy-to-clipboard functionality for code blocks.
 * It finds code elements within code blocks and provides one-click copying
 * with visual feedback on success.
 *
 * @example
 * ```typescript
 * const copier = new CodeBlockCopy();
 * copier.init();
 * ```
 */
export class CodeBlockCopy {
  /** NodeList of all copy buttons found on the page */
  private copyButtons: NodeListOf<Element> | null = null;

  /**
   * Initializes the code block copy functionality.
   * Finds all copy buttons and attaches click event listeners.
   * Does nothing if no copy buttons are found.
   *
   * @returns {void}
   */
  init(): void {
    this.copyButtons = document.querySelectorAll(".code-block__copy");

    if (!this.copyButtons || this.copyButtons.length === 0) {
      return;
    }

    this.copyButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const codeBlock = (e.currentTarget as HTMLElement).closest(
          ".code-block",
        );
        if (codeBlock) {
          const code = (codeBlock as HTMLElement).querySelector("code");
          if (code) {
            navigator.clipboard.writeText(code.textContent || "").then(() => {
              this.showCopiedFeedback(e.currentTarget as HTMLElement);
            });
          }
        }
      });
    });
  }

  /**
   * Shows visual feedback that the content was copied.
   * Temporarily changes the button text to "Copied!" and reverts after 2 seconds.
   *
   * @param {HTMLElement} button - The button element to update
   * @returns {void}
   * @private
   */
  private showCopiedFeedback(button: HTMLElement): void {
    const originalContent = button.innerHTML;
    button.textContent = "Copied!";
    setTimeout(() => {
      button.innerHTML = originalContent;
    }, 2000);
  }
}

/**
 * FormHandler manages form submission handling across the application.
 * It intercepts form submissions, prevents default behavior, and
 * logs form data to the console for development purposes.
 *
 * @example
 * ```typescript
 * const handler = new FormHandler();
 * handler.init();
 * ```
 */
export class FormHandler {
  /** NodeList of all form elements found on the page */
  private forms: NodeListOf<HTMLFormElement> | null = null;

  /**
   * Initializes form handling for all forms on the page.
   * Attaches submit event listeners that prevent default submission
   * and log form data.
   *
   * @returns {void}
   */
  init(): void {
    this.forms = document.querySelectorAll("form");

    if (!this.forms || this.forms.length === 0) {
      return;
    }

    this.forms.forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
      });
    });
  }
}

/**
 * ButtonSystem provides enhanced button interactions including
 * mouse tracking for hover effects and ripple effects on click.
 *
 * The mouse tracking feature is automatically disabled on touch devices
 * to prevent conflicts with touch interactions.
 *
 * @example
 * ```typescript
 * const buttons = new ButtonSystem();
 * buttons.init();
 * ```
 */
export class ButtonSystem {
  /** Configuration options for the button system */
  private options: { enableMouseTracking: boolean; enableRipple: boolean };

  /** Flag to prevent double initialization */
  private initialized = false;

  /**
   * Creates a new ButtonSystem instance with default options.
   *
   * @param {Object} [options={}] - Optional configuration
   * @param {boolean} [options.enableMouseTracking=true] - Enable mouse position tracking
   * @param {boolean} [options.enableRipple=true] - Enable click ripple effect
   */
  constructor() {
    this.options = {
      enableMouseTracking: true,
      enableRipple: true,
    };
  }

  /**
   * Initializes the button system with configured options.
   * Sets up mouse tracking on desktop and ripple effects.
   *
   * @returns {void}
   */
  init(): void {
    if (this.initialized) return;

    // Only enable mouse tracking on desktop (no touch)
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (this.options.enableMouseTracking && !isTouch) {
      this.setupMouseTracking();
    }

    if (this.options.enableRipple) {
      this.setupRippleEffect();
    }

    this.initialized = true;
  }

  /**
   * Sets up mouse tracking for buttons.
   * Stores mouse position as CSS custom properties for use in styling.
   *
   * @returns {void}
   * @private
   */
  private setupMouseTracking(): void {
    document.querySelectorAll(".button").forEach((btn) => {
      (btn as HTMLElement).addEventListener("mousemove", (e: Event) => {
        const mouseEvent = e as MouseEvent;
        const rect = (btn as HTMLElement).getBoundingClientRect();
        const x = ((mouseEvent.clientX - rect.left) / rect.width) * 100;
        const y = ((mouseEvent.clientY - rect.top) / rect.height) * 100;
        (btn as HTMLElement).style.setProperty("--mouse-x", x + "%");
        (btn as HTMLElement).style.setProperty("--mouse-y", y + "%");
      });
    });
  }

  /**
   * Sets up ripple effect on button clicks.
   * Creates a visual ripple that emanates from the click position.
   * Does not apply to loading buttons.
   *
   * @returns {void}
   * @private
   */
  private setupRippleEffect(): void {
    document.querySelectorAll(".button").forEach((button) => {
      (button as HTMLElement).addEventListener("click", (e: Event) => {
        const target = e.currentTarget as HTMLElement;
        // Skip ripple on loading buttons
        if (
          target.classList.contains("button--loading") ||
          target.classList.contains("button--loading-dots")
        ) {
          return;
        }

        const mouseEvent = e as MouseEvent;
        const ripple = document.createElement("span");
        ripple.classList.add("ripple");

        const rect = target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = mouseEvent.clientX - rect.left - size / 2;
        const y = mouseEvent.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + "px";
        ripple.style.left = x + "px";
        ripple.style.top = y + "px";

        target.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
      });
    });
  }
}

/**
 * DescriptionToggle handles "Show more"/"Show less" functionality
 * for card description sections with line clamping.
 *
 * @example
 * ```typescript
 * const descToggle = new DescriptionToggle();
 * descToggle.init();
 * ```
 */
export class DescriptionToggle {
  /** All description section elements */
  private sections: NodeListOf<Element> | null = null;

  /** Flag to prevent double initialization */
  private initialized = false;

  /**
   * Initializes the description toggle functionality.
   * Sets up click handlers for all show-more buttons.
   *
   * @returns {void}
   */
  init(): void {
    if (this.initialized) return;

    this.sections = document.querySelectorAll(".blk-card__description-section");

    if (!this.sections || this.sections.length === 0) {
      return;
    }

    this.sections.forEach((section) => {
      const desc = section.querySelector(".blk-card__desc") as HTMLElement;
      const overlay = section.querySelector(".blk-card__description-overlay");
      const showMoreBtn = section.querySelector(
        ".blk-card__show-more",
      ) as HTMLButtonElement;

      if (!desc || !overlay || !showMoreBtn) return;

      // Check if description needs truncation (wait for layout)
      const checkTruncation = () => {
        const styles = window.getComputedStyle(desc);
        const lineHeight = parseFloat(styles.lineHeight) || 16;
        const maxHeight = lineHeight * 5;
        const actualHeight = desc.scrollHeight;

        // Hide overlay if content doesn't overflow 5 lines
        if (actualHeight <= maxHeight) {
          overlay.classList.add("hidden");
          showMoreBtn.style.display = "none";
        } else {
          overlay.classList.remove("hidden");
          showMoreBtn.style.display = "";
        }
      };

      // Check truncation after a short delay to ensure layout is complete
      setTimeout(checkTruncation, 100);

      // Toggle click handler
      showMoreBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();

        const isExpanded = desc.classList.contains("expanded");

        if (isExpanded) {
          desc.classList.remove("expanded");
          showMoreBtn.textContent = "Show more";
          overlay.classList.remove("hidden");
        } else {
          desc.classList.add("expanded");
          showMoreBtn.textContent = "Show less";
          overlay.classList.add("hidden");
        }
      });
    });

    this.initialized = true;
  }
}

/**
 * TagsToggle handles "Show more"/"Show less" functionality
 * for card tags sections with 3-line limit.
 *
 * @example
 * ```typescript
 * const tagsToggle = new TagsToggle();
 * tagsToggle.init();
 * ```
 */
export class TagsToggle {
  /** All tags container elements */
  private containers: NodeListOf<Element> | null = null;

  /** Flag to prevent double initialization */
  private initialized = false;

  /**
   * Initializes the tags toggle functionality.
   * Sets up click handlers for all show-more-tags buttons.
   *
   * @returns {void}
   */
  init(): void {
    if (this.initialized) return;

    this.containers = document.querySelectorAll(".blk-card__tags-container");

    if (!this.containers || this.containers.length === 0) {
      return;
    }

    this.containers.forEach((container) => {
      const showMoreBtn = container.querySelector(
        ".blk-card__show-more-tags",
      ) as HTMLButtonElement;

      if (!showMoreBtn) return;

      // Get the max height from CSS
      const styles = window.getComputedStyle(container);
      const maxHeight = parseFloat(styles.maxHeight);
      const scrollHeight = container.scrollHeight;

      // Hide button if tags fit within 3 lines
      if (scrollHeight <= maxHeight + 10) {
        showMoreBtn.classList.add("hidden");
        return;
      }

      // Toggle click handler
      showMoreBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();

        const isExpanded = container.classList.contains("expanded");
        const hiddenCount = showMoreBtn.getAttribute("data-hidden-count");

        if (isExpanded) {
          container.classList.remove("expanded");
          showMoreBtn.querySelector(".blk-card__show-more-text")!.textContent =
            `+${hiddenCount} more`;
        } else {
          container.classList.add("expanded");
          showMoreBtn.querySelector(".blk-card__show-more-text")!.textContent =
            "Show less";
        }
      });
    });

    this.initialized = true;
  }
}
