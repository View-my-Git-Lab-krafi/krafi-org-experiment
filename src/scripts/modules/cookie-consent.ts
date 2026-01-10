// Cookie Consent Manager
// Handles user consent for cookies and privacy preferences

export function initCookieConsent(): void {
  try {
    const banner = document.getElementById("cookieBanner");

    if (!banner) {
      return;
    }

    // Elements
    const acceptBtn = document.getElementById("cookieAccept");
    const rejectBtn = document.getElementById("cookieReject");
    const settingsBtn = document.getElementById("cookieSettings");

    // Preferences Panel Elements
    const closePrefsBtn = document.getElementById("closeCookiePrefs");
    const savePrefsBtn = document.getElementById("saveCookiePrefs");
    const functionalCheckbox = document.getElementById(
      "prefFunctional",
    ) as HTMLInputElement | null;

    // Helper to hide banner with animation
    const hideBanner = () => {
      // Collapse preferences first
      banner.setAttribute("data-preferences", "false");

      // Wait for animation then hide completely
      setTimeout(() => {
        banner.classList.remove("is-active");
      }, 300);
    };

    // Helper to show banner
    const showBanner = () => {
      banner.classList.add("is-active");
    };

    // Check if consent already given
    const consent = localStorage.getItem("cookieConsent");

    if (consent) {
      // Ensure it's hidden explicitly
      banner.classList.remove("is-active");
      banner.setAttribute("data-preferences", "false");
    } else {
      // Delay showing so it's not LCP element
      setTimeout(() => {
        showBanner();
      }, 1500);
    }

    // Action: Accept all cookies
    acceptBtn?.addEventListener("click", () => {
      localStorage.setItem("cookieConsent", "all");
      hideBanner();
    });

    // Action: Reject non-essential cookies
    rejectBtn?.addEventListener("click", () => {
      localStorage.setItem("cookieConsent", "essential");

      // Clear functional cookies/storage
      localStorage.removeItem("theme");
      localStorage.removeItem("fontFamily");
      localStorage.removeItem("fontStyle");

      hideBanner();
    });

    // Action: Open Preferences - expands banner upwards
    settingsBtn?.addEventListener("click", () => {
      // Ensure banner is visible first (in case consent was already given)
      banner.classList.add("is-active");

      // Use requestAnimationFrame to defer DOM read and avoid forced reflow
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          // Expand banner upwards to show preferences
          banner.setAttribute("data-preferences", "true");
        });
      });
    });

    // Action: Close Preferences (collapses banner)
    closePrefsBtn?.addEventListener("click", () => {
      // Collapse the banner
      banner.setAttribute("data-preferences", "false");

      // Hide banner after animation completes
      setTimeout(() => {
        banner.classList.remove("is-active");
      }, 300);
    });

    // Action: Save Preferences
    savePrefsBtn?.addEventListener("click", () => {
      const isFunctionalAllowed = functionalCheckbox?.checked ?? false;

      localStorage.setItem(
        "cookieConsent",
        isFunctionalAllowed ? "functional" : "essential",
      );

      if (!isFunctionalAllowed) {
        localStorage.removeItem("theme");
        localStorage.removeItem("fontFamily");
        localStorage.removeItem("fontStyle");
      }

      // Close panel and hide banner
      banner.setAttribute("data-preferences", "false");
      hideBanner();
    });
  } catch (e) {
    console.error("CookieConsent: Critical error", e);
  }
}
