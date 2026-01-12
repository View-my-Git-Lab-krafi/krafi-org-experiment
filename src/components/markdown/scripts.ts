// Shared script handlers for markdown components
// This module is loaded once and handles all component interactions

(function () {
  "use strict";

  // Track all images on the page for navigation
  const allImages: HTMLImageElement[] = [];

  // Initialize collapsible handlers
  function initCollapsibles() {
    document
      .querySelectorAll('[data-collapsible="true"]')
      .forEach((details) => {
        const summary = details.querySelector("summary") as HTMLElement;
        if (!summary) return;

        summary.addEventListener("click", (e) => {
          if ((details as HTMLDetailsElement).open) {
            e.preventDefault();
            (details as HTMLDetailsElement).removeAttribute("open");
          }
        });
      });
  }

  // Collect all lightbox-enabled images
  function collectImages() {
    allImages.length = 0;
    document.querySelectorAll("[data-lightbox-trigger] img").forEach((img) => {
      if (img instanceof HTMLImageElement) {
        allImages.push(img);
      }
    });
  }

  // Navigate to previous/next image
  function navigateImage(direction: "prev" | "next") {
    const activeModal = document.querySelector(
      ".cmp-lightbox:not(.cmp-lightbox--closing)",
    ) as HTMLElement;
    if (!activeModal) return;

    const currentImg = activeModal.querySelector(
      ".cmp-lightbox__image",
    ) as HTMLImageElement;
    if (!currentImg) return;

    const currentSrc = currentImg.src;
    let currentIndex = allImages.findIndex(
      (img) => img.dataset.fullSrc === currentSrc || img.src === currentSrc,
    );

    if (currentIndex === -1) return;

    const newIndex =
      direction === "prev"
        ? (currentIndex - 1 + allImages.length) % allImages.length
        : (currentIndex + 1) % allImages.length;

    const newImg = allImages[newIndex];
    if (newImg) {
      const newSrc = newImg.dataset.fullSrc || newImg.src;
      const newAlt = newImg.alt || "";

      currentImg.src = newSrc;
      currentImg.alt = newAlt;

      const caption = activeModal.querySelector(".cmp-lightbox__caption");
      if (caption) {
        caption.textContent = newAlt;
      }
    }
  }

  // Initialize lightbox for all images
  function initLightbox() {
    collectImages();

    const openLightbox = (img: HTMLImageElement) => {
      const src = img.dataset.fullSrc || img.src;
      const alt = img.alt || "";

      const modal = document.createElement("div");
      modal.className = "cmp-lightbox cmp-lightbox--open";
      modal.innerHTML = `
        <div class="cmp-lightbox__overlay"></div>
        <div class="cmp-lightbox__content">
          <button class="cmp-lightbox__close" aria-label="Close">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
          <button class="cmp-lightbox__copy" aria-label="Copy image URL" title="Copy image URL">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
              <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
            </svg>
          </button>
          <button class="cmp-lightbox__nav cmp-lightbox__nav--prev" aria-label="Previous image">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
          <img src="${src}" alt="${alt}" class="cmp-lightbox__image" />
          ${alt ? `<p class="cmp-lightbox__caption">${alt}</p>` : ""}
          <button class="cmp-lightbox__nav cmp-lightbox__nav--next" aria-label="Next image">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>
      `;

      document.body.appendChild(modal);
      document.body.style.overflow = "hidden";

      // Update nav button visibility
      const prevBtn = modal.querySelector(".cmp-lightbox__nav--prev");
      const nextBtn = modal.querySelector(".cmp-lightbox__nav--next");
      if (allImages.length <= 1) {
        prevBtn?.remove();
        nextBtn?.remove();
      }

      const close = () => {
        modal.classList.add("cmp-lightbox--closing");
        setTimeout(() => {
          modal.remove();
          document.body.style.overflow = "";
        }, 200);
      };

      // Close handlers
      modal
        .querySelector(".cmp-lightbox__close")
        ?.addEventListener("click", close);
      modal
        .querySelector(".cmp-lightbox__overlay")
        ?.addEventListener("click", close);

      // Copy URL handler
      modal
        .querySelector(".cmp-lightbox__copy")
        ?.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(src);
            const btn = modal.querySelector(".cmp-lightbox__copy");
            if (btn) {
              btn.setAttribute("aria-label", "Copied!");
              btn.classList.add("cmp-lightbox__copy--copied");
              setTimeout(() => {
                btn.setAttribute("aria-label", "Copy image URL");
                btn.classList.remove("cmp-lightbox__copy--copied");
              }, 2000);
            }
          } catch (err) {
            console.error("Failed to copy:", err);
          }
        });

      // Navigation handlers
      modal
        .querySelector(".cmp-lightbox__nav--prev")
        ?.addEventListener("click", () => navigateImage("prev"));
      modal
        .querySelector(".cmp-lightbox__nav--next")
        ?.addEventListener("click", () => navigateImage("next"));

      // Keyboard navigation
      const handleKeydown = (e: KeyboardEvent) => {
        switch (e.key) {
          case "Escape":
            close();
            document.removeEventListener("keydown", handleKeydown);
            break;
          case "ArrowLeft":
            if (allImages.length > 1) navigateImage("prev");
            break;
          case "ArrowRight":
            if (allImages.length > 1) navigateImage("next");
            break;
          case "Tab":
            // Trap focus within modal
            const focusableElements = modal.querySelectorAll(
              'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
            );
            const firstElement = focusableElements[0] as HTMLElement;
            const lastElement = focusableElements[
              focusableElements.length - 1
            ] as HTMLElement;

            if (e.shiftKey && document.activeElement === firstElement) {
              e.preventDefault();
              lastElement?.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
              e.preventDefault();
              firstElement?.focus();
            }
            break;
        }
      };

      document.addEventListener("keydown", handleKeydown);

      // Touch/swipe support
      initTouchGestures(modal, {
        onSwipeLeft: () => allImages.length > 1 && navigateImage("next"),
        onSwipeRight: () => allImages.length > 1 && navigateImage("prev"),
      });
    };

    document.querySelectorAll("[data-lightbox-trigger]").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        const img = trigger.querySelector("img") as HTMLImageElement;
        if (img) openLightbox(img);
      });
    });
  }

  // Touch gesture handler
  function initTouchGestures(
    element: Element,
    handlers: { onSwipeLeft?: () => void; onSwipeRight?: () => void },
  ) {
    let touchStartX = 0;
    let touchEndX = 0;
    const minSwipeDistance = 50;

    const handleTouchStart = function (e: Event) {
      const touchEvent = e as TouchEvent;
      touchStartX = touchEvent.changedTouches[0].screenX;
    };

    const handleTouchEnd = function (e: Event) {
      const touchEvent = e as TouchEvent;
      touchEndX = touchEvent.changedTouches[0].screenX;
      handleSwipe();
    };

    element.addEventListener("touchstart", handleTouchStart, { passive: true });
    element.addEventListener("touchend", handleTouchEnd, { passive: true });

    function handleSwipe() {
      const distance = touchEndX - touchStartX;

      if (Math.abs(distance) > minSwipeDistance) {
        if (distance > 0) {
          handlers.onSwipeRight?.();
        } else {
          handlers.onSwipeLeft?.();
        }
      }
    }
  }

  // Initialize video facade pattern
  function initVideoFacades() {
    document.querySelectorAll(".cmp-video-facade").forEach((facade) => {
      const button = facade.querySelector(
        ".cmp-video__play",
      ) as HTMLButtonElement;
      const iframe = facade.querySelector("iframe") as HTMLIFrameElement;

      if (!button || !iframe) return;

      button.addEventListener("click", () => {
        const src = iframe.dataset.src;
        if (src) {
          iframe.src = src;
          button.remove();
          facade.classList.add("cmp-video-facade--playing");
        }
      });
    });
  }

  // Handle image errors with fallback (CSS :has() handles visibility in components)
  // This removes inline onerror handlers for cleaner separation
  function initImageErrorHandling() {
    document.querySelectorAll("img[onerror]").forEach((img) => {
      img.removeAttribute("onerror");
      img.addEventListener("error", function (this: HTMLImageElement) {
        this.style.display = "none";
        // CSS :has() in components will show the fallback
      });
    });
  }

  // Preload critical images
  function preloadCriticalImages() {
    document.querySelectorAll("[data-preload]").forEach((el) => {
      const src = el.getAttribute("data-preload");
      if (src) {
        const link = document.createElement("link");
        link.rel = "preload";
        link.as = "image";
        link.href = src;
        document.head.appendChild(link);
      }
    });
  }

  // Initialize all handlers when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initCollapsibles();
      initLightbox();
      initVideoFacades();
      initImageErrorHandling();
      preloadCriticalImages();
    });
  } else {
    initCollapsibles();
    initLightbox();
    initVideoFacades();
    initImageErrorHandling();
    preloadCriticalImages();
  }

  // Re-collect images when new content is added (e.g., after navigation)
  const observer = new MutationObserver(() => {
    collectImages();
  });

  observer.observe(document.body, { childList: true, subtree: true });
})();
