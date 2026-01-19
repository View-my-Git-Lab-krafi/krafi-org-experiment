// Shared script handlers for markdown components
// This module is loaded once and handles all component interactions

(function () {
  "use strict";

  // Track all images on the page for navigation
  const allImages: HTMLImageElement[] = [];

  // Zoom state
  let zoomLevel = 1;
  const zoomStep = 0.25;
  const maxZoom = 4;
  const minZoom = 0.5;
  let panX = 0;
  let panY = 0;
  let isDragging = false;
  let lastTouchX = 0;
  let lastTouchY = 0;
  let initialPinchDistance = 0;
  let initialZoom = 1;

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

    // Reset zoom when navigating
    zoomLevel = 1;
    panX = 0;
    panY = 0;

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
      updateImageTransform(currentImg);

      const caption = activeModal.querySelector(".cmp-lightbox__caption");
      if (caption) {
        caption.textContent = newAlt;
      }
    }
  }

  // Update image transform for zoom/pan
  function updateImageTransform(img: HTMLElement) {
    img.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomLevel})`;
    img.style.transformOrigin = "center center";
  }

  // Reset zoom and pan
  function resetZoom(img: HTMLElement) {
    zoomLevel = 1;
    panX = 0;
    panY = 0;
    updateImageTransform(img);
  }

  // Download image
  async function downloadImage(src: string, filename: string) {
    try {
      const response = await fetch(src);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename || "image.jpg";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to download image:", err);
      // Fallback: open in new tab
      window.open(src, "_blank");
    }
  }

  // Initialize lightbox for all images
  function initLightbox() {
    collectImages();

    const openLightbox = (img: HTMLImageElement) => {
      const src = img.dataset.fullSrc || img.src;
      const alt = img.alt || "";
      const filename = src.split("/").pop() || "image";

      // Reset zoom state
      zoomLevel = 1;
      panX = 0;
      panY = 0;
      isDragging = false;

      const modal = document.createElement("div");
      modal.className = "cmp-lightbox cmp-lightbox--open";
      modal.innerHTML = `
        <div class="cmp-lightbox__overlay"></div>
        <div class="cmp-lightbox__content">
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
        <div class="cmp-lightbox__controls">
          <button class="cmp-lightbox__zoom-out" aria-label="Zoom out (- key)" title="Zoom out">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              <line x1="8" y1="11" x2="14" y2="11"/>
            </svg>
          </button>
          <button class="cmp-lightbox__zoom-reset" aria-label="Reset zoom (0 key)" title="Reset zoom">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </button>
          <button class="cmp-lightbox__zoom-in" aria-label="Zoom in (+ key)" title="Zoom in">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              <line x1="11" y1="8" x2="11" y2="14"/>
              <line x1="8" y1="11" x2="14" y2="11"/>
            </svg>
          </button>
          <div class="cmp-lightbox__divider"></div>
          <button class="cmp-lightbox__copy" aria-label="Copy image URL" title="Copy image URL">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
              <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
            </svg>
          </button>
          <button class="cmp-lightbox__download" aria-label="Download image" title="Download">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
          </button>
          <div class="cmp-lightbox__divider"></div>
          <button class="cmp-lightbox__close" aria-label="Close (Esc)">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
      `;

      document.body.appendChild(modal);
      document.body.style.overflow = "hidden";

      const lightboxImage = modal.querySelector(
        ".cmp-lightbox__image",
      ) as HTMLElement;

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

      // Download handler
      modal
        .querySelector(".cmp-lightbox__download")
        ?.addEventListener("click", () => {
          downloadImage(src, filename);
        });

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

      // Zoom handlers
      modal
        .querySelector(".cmp-lightbox__zoom-in")
        ?.addEventListener("click", () => {
          zoomLevel = Math.min(zoomLevel + zoomStep, maxZoom);
          updateImageTransform(lightboxImage);
        });

      modal
        .querySelector(".cmp-lightbox__zoom-out")
        ?.addEventListener("click", () => {
          zoomLevel = Math.max(zoomLevel - zoomStep, minZoom);
          if (zoomLevel <= 1) {
            panX = 0;
            panY = 0;
          }
          updateImageTransform(lightboxImage);
        });

      modal
        .querySelector(".cmp-lightbox__zoom-reset")
        ?.addEventListener("click", () => {
          resetZoom(lightboxImage);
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
          case "+":
          case "=":
            if (e.ctrlKey || e.metaKey) {
              e.preventDefault();
              zoomLevel = Math.min(zoomLevel + zoomStep, maxZoom);
              updateImageTransform(lightboxImage);
            }
            break;
          case "-":
            if (e.ctrlKey || e.metaKey) {
              e.preventDefault();
              zoomLevel = Math.max(zoomLevel - zoomStep, minZoom);
              updateImageTransform(lightboxImage);
            }
            break;
          case "0":
            if (e.ctrlKey || e.metaKey) {
              e.preventDefault();
              resetZoom(lightboxImage);
            }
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

      // Mouse drag for panning (desktop)
      lightboxImage.addEventListener("mousedown", (e) => {
        if (zoomLevel > 1) {
          isDragging = true;
          lastTouchX = e.clientX;
          lastTouchY = e.clientY;
          lightboxImage.style.cursor = "grabbing";
          lightboxImage.classList.add("cmp-lightbox__image--dragging");
          e.preventDefault();
        }
      });

      document.addEventListener("mousemove", (e) => {
        if (isDragging && zoomLevel > 1) {
          const dx = e.clientX - lastTouchX;
          const dy = e.clientY - lastTouchY;
          panX += dx;
          panY += dy;
          lastTouchX = e.clientX;
          lastTouchY = e.clientY;
          updateImageTransform(lightboxImage);
        }
      });

      document.addEventListener("mouseup", () => {
        if (isDragging) {
          isDragging = false;
          if (zoomLevel <= 1) {
            lightboxImage.style.cursor = "zoom-in";
          } else {
            lightboxImage.style.cursor = "grab";
          }
        }
      });

      // Touch/swipe support with zoom gestures
      initTouchGestures(modal, lightboxImage, {
        onSwipeLeft: () => allImages.length > 1 && navigateImage("next"),
        onSwipeRight: () => allImages.length > 1 && navigateImage("prev"),
        onZoomIn: () => {
          zoomLevel = Math.min(zoomLevel + zoomStep, maxZoom);
          updateImageTransform(lightboxImage);
        },
        onZoomOut: () => {
          zoomLevel = Math.max(zoomLevel - zoomStep, minZoom);
          if (zoomLevel <= 1) {
            panX = 0;
            panY = 0;
          }
          updateImageTransform(lightboxImage);
        },
        onZoomReset: () => resetZoom(lightboxImage),
        onDoubleTap: () => {
          if (zoomLevel > 1) {
            resetZoom(lightboxImage);
          } else {
            zoomLevel = 2;
            updateImageTransform(lightboxImage);
          }
        },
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

  // Get pinch distance
  function getPinchDistance(touches: TouchList): number {
    return Math.hypot(
      touches[0].clientX - touches[1].clientX,
      touches[0].clientY - touches[1].clientY,
    );
  }

  // Touch gesture handler with zoom support
  function initTouchGestures(
    modal: Element,
    lightboxImage: HTMLElement,
    handlers: {
      onSwipeLeft?: () => void;
      onSwipeRight?: () => void;
      onZoomIn?: () => void;
      onZoomOut?: () => void;
      onZoomReset?: () => void;
      onDoubleTap?: () => void;
    },
  ) {
    let touchStartX = 0;
    let touchEndX = 0;
    let lastTap = 0;
    const minSwipeDistance = 50;

    // Track touch start for double-tap and pinch
    modal.addEventListener(
      "touchstart",
      (e) => {
        const touchEvent = e as TouchEvent;

        if (touchEvent.touches.length === 1) {
          // Single touch for swipe and double-tap
          touchStartX = touchEvent.touches[0].clientX;
          touchEndX = touchStartX;

          // Double tap detection
          const currentTime = new Date().getTime();
          const tapLength = currentTime - lastTap;
          if (tapLength < 300 && tapLength > 0) {
            handlers.onDoubleTap?.();
            e.preventDefault();
          }
          lastTap = currentTime;
        } else if (touchEvent.touches.length === 2) {
          // Pinch start
          initialPinchDistance = getPinchDistance(touchEvent.touches);
          initialZoom = zoomLevel;
          e.preventDefault();
        }
      },
      { passive: true },
    );

    modal.addEventListener(
      "touchmove",
      (e) => {
        const touchEvent = e as TouchEvent;

        if (touchEvent.touches.length === 2 && initialPinchDistance > 0) {
          // Pinch zoom
          const currentDistance = getPinchDistance(touchEvent.touches);
          const scale = currentDistance / initialPinchDistance;
          zoomLevel = Math.max(minZoom, Math.min(initialZoom * scale, maxZoom));
          updateImageTransform(lightboxImage);
          e.preventDefault();
        }
      },
      { passive: false },
    );

    modal.addEventListener(
      "touchend",
      (e) => {
        const touchEvent = e as TouchEvent;

        if (touchEvent.touches.length === 0) {
          // Touch ended - check for swipe
          if (Math.abs(touchEndX - touchStartX) > minSwipeDistance) {
            if (touchEndX > touchStartX) {
              handlers.onSwipeRight?.();
            } else {
              handlers.onSwipeLeft?.();
            }
          }
          initialPinchDistance = 0;
        } else if (touchEvent.touches.length === 1) {
          // Update end position for single-finger swipe
          touchEndX = touchEvent.touches[0].clientX;
        }
      },
      { passive: true },
    );

    // Wheel zoom (mouse)
    modal.addEventListener(
      "wheel",
      (e) => {
        const wheelEvent = e as WheelEvent;
        if (wheelEvent.ctrlKey || wheelEvent.metaKey) {
          e.preventDefault();
          const delta = wheelEvent.deltaY > 0 ? -zoomStep : zoomStep;
          zoomLevel = Math.max(minZoom, Math.min(zoomLevel + delta, maxZoom));
          if (zoomLevel <= 1) {
            panX = 0;
            panY = 0;
          }
          updateImageTransform(lightboxImage);
        }
      },
      { passive: false },
    );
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
  function initImageErrorHandling() {
    document.querySelectorAll("img[onerror]").forEach((img) => {
      img.removeAttribute("onerror");
      img.addEventListener("error", function (this: HTMLImageElement) {
        this.style.display = "none";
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

  // Re-collect images when new content is added
  const observer = new MutationObserver(() => {
    collectImages();
  });

  observer.observe(document.body, { childList: true, subtree: true });
})();
