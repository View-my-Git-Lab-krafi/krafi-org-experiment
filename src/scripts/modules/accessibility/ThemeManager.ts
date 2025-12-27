import { setState } from "../../utils/state";

/**
 * Theme Manager Module
 * Handles theme switching and persistence
 */
export class ThemeManager {
    private currentTheme: string;
    private themeButtons: NodeListOf<HTMLButtonElement> | null = null;

    constructor() {
        this.currentTheme = this.getSavedTheme();
    }

    private getSavedTheme(): string {
        const saved = localStorage.getItem("theme");
        if (saved) return saved;
        return window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    }

    public switchTheme(themeName: string): void {
        document.documentElement.setAttribute("data-theme", themeName);
        localStorage.setItem("theme", themeName);
        this.currentTheme = themeName;
        this.updateButtons();
    }

    private updateButtons(): void {
        if (!this.themeButtons) return;
        this.themeButtons.forEach((button) => {
            const isActive = button.getAttribute("data-theme") === this.currentTheme;
            setState(button, isActive ? "active" : null);
        });
    }

    public init(): void {
        this.themeButtons = document.querySelectorAll(".demo-theme-button");
        this.switchTheme(this.currentTheme);

        // Theme button event listeners
        this.themeButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const theme = button.getAttribute("data-theme");
                if (theme) this.switchTheme(theme);
            });
        });

        // Header theme toggle
        const themeToggle = document.getElementById("themeToggle");
        if (themeToggle) {
            themeToggle.addEventListener("click", () => {
                const newTheme = this.currentTheme === "light" ? "dark" : "light";
                this.switchTheme(newTheme);
            });
        }
    }

    public getCurrentTheme(): string {
        return this.currentTheme;
    }
}
