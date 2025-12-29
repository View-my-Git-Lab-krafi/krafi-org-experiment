// Cookie Consent Manager
// Handles user consent for cookies and privacy preferences

export function initCookieConsent(): void {
    const banner = document.getElementById("cookieBanner");
    const acceptBtn = document.getElementById("cookieAccept");
    const rejectBtn = document.getElementById("cookieReject");

    if (!banner || !acceptBtn || !rejectBtn) return;

    // Check if consent already given
    const consent = localStorage.getItem("cookieConsent");
    if (consent) {
        banner.style.display = "none";
        return;
    }

    // Delay showing so it's not LCP element
    setTimeout(() => banner.setAttribute("data-visible", "true"), 1000);

    // Accept all cookies
    acceptBtn.addEventListener("click", () => {
        localStorage.setItem("cookieConsent", "all");
        banner.style.display = "none";
    });

    // Reject non-essential cookies
    rejectBtn.addEventListener("click", () => {
        localStorage.setItem("cookieConsent", "essential");
        localStorage.removeItem("theme");
        localStorage.removeItem("fontFamily");
        localStorage.removeItem("fontStyle");
        banner.style.display = "none";
    });
}
