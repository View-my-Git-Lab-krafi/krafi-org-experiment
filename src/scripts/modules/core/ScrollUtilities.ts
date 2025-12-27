import { setState } from "../../utils/state";

/**
 * Scroll Utilities Module
 * Handles scroll progress indicator and back-to-top button
 */
export class ScrollUtilities {
    private scrollIndicator: HTMLElement | null;
    private toTopButton: HTMLElement | null;

    constructor() {
        this.scrollIndicator = document.getElementById("scrollIndicator");
        this.toTopButton = document.getElementById("toTop");
    }

    public init(): void {
        // Scroll indicator
        window.addEventListener("scroll", () => this.updateScrollIndicator());

        // Back to top button
        window.addEventListener("scroll", () => this.updateToTopButton());

        if (this.toTopButton) {
            this.toTopButton.addEventListener("click", () => this.scrollToTop());
        }

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener("click", (e) => {
                e.preventDefault();
                const href = (anchor as HTMLAnchorElement).getAttribute("href");
                if (!href) return;
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 80;
                    window.scrollTo({
                        top: (target as HTMLElement).offsetTop - headerHeight,
                        behavior: "smooth",
                    });
                }
            });
        });
    }

    private updateScrollIndicator(): void {
        if (!this.scrollIndicator) return;
        const winScroll =
            document.body.scrollTop || document.documentElement.scrollTop;
        const height =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        this.scrollIndicator.style.setProperty('--scroll-percent', `${scrolled}%`);
    }

    private updateToTopButton(): void {
        if (!this.toTopButton) return;
        const isVisible = window.pageYOffset > 300;
        setState(this.toTopButton, isVisible ? "visible" : null);
    }

    private scrollToTop(): void {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}
