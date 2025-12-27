import { debugLog } from "../../utils/debug";
import { setState, toggleState } from "../../utils/state";
import { ThemeManager } from "./ThemeManager";

/**
 * Accessibility Manager Module
 * Handles accessibility menu, font settings, and themes
 */
export class AccessibilityManager {
    private accessibilityMenu: HTMLElement | null;
    private accessibilityToggle: HTMLElement | null;
    private accessibilityMenuClose: HTMLElement | null;
    private themeManager: ThemeManager;

    constructor(themeManager: ThemeManager) {
        this.themeManager = themeManager;
        this.accessibilityMenu = document.getElementById("accessibilityMenu");
        this.accessibilityToggle = document.getElementById("accessibilityToggle");
        this.accessibilityMenuClose = document.getElementById(
            "accessibilityMenuClose",
        );
        debugLog(
            "AccessibilityManager initialized",
            !!(
                this.accessibilityMenu &&
                this.accessibilityToggle &&
                this.accessibilityMenuClose
            ),
            "Constructor",
        );
    }

    public init(): void {
        if (
            !this.accessibilityMenu ||
            !this.accessibilityToggle ||
            !this.accessibilityMenuClose
        ) {
            debugLog("Accessibility menu elements not found", false, "Init");
            return;
        }

        this.accessibilityToggle.addEventListener("click", () => this.toggleMenu());
        this.accessibilityMenuClose.addEventListener("click", () =>
            this.closeMenu(),
        );

        // Reset button event listener
        const resetButton = document.getElementById("accessibilityMenuReset");
        if (resetButton) {
            resetButton.addEventListener("click", () => this.resetSettings());
        } else {
            debugLog("Reset button not found", false, "Init");
        }

        // Theme buttons in accessibility menu
        const themeButtons = this.accessibilityMenu.querySelectorAll(
            ".accessibility-menu__theme-button",
        );
        themeButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const theme = button.getAttribute("data-theme");
                if (theme) {
                    this.themeManager.switchTheme(theme);
                    this.updateActiveThemeButton(theme);
                }
            });
        });

        // Font family buttons
        const fontButtons = this.accessibilityMenu.querySelectorAll(
            ".accessibility-menu__font-button",
        );
        fontButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const fontFamily = button.getAttribute("data-font-family");
                if (fontFamily) {
                    this.applyFontFamily(fontFamily);
                    this.updateActiveFontButton(fontFamily);
                }
            });
        });

        // Font style buttons
        const fontStyleButtons = this.accessibilityMenu.querySelectorAll(
            ".accessibility-menu__font-style-button",
        );
        fontStyleButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const fontStyle = button.getAttribute("data-font-style");
                if (fontStyle) {
                    this.applyFontStyle(fontStyle);
                    this.updateActiveFontStyleButton(fontStyle);
                }
            });
        });

        // Initialize initial states
        this.updateActiveThemeButton(this.themeManager.getCurrentTheme());
        this.updateActiveFontButton(localStorage.getItem("fontFamily") || "sans");
        this.updateActiveFontStyleButton(
            localStorage.getItem("fontStyle") || "regular",
        );
    }

    private toggleMenu(): void {
        toggleState(this.accessibilityMenu, "open");
    }

    private closeMenu(): void {
        setState(this.accessibilityMenu, null);
    }

    private updateActiveThemeButton(theme: string): void {
        const themeButtons = this.accessibilityMenu?.querySelectorAll(
            ".accessibility-menu__theme-button",
        );
        themeButtons?.forEach((button) => {
            const isActive = button.getAttribute("data-theme") === theme;
            setState(button as HTMLElement, isActive ? "active" : null);
        });
    }

    private applyFontFamily(fontFamily: string): void {
        document.documentElement.setAttribute("data-font-family", fontFamily);
        localStorage.setItem("fontFamily", fontFamily);
        debugLog(`Changed font family to ${fontFamily}`, true, "Font Family Change");
    }

    private updateActiveFontButton(fontFamily: string): void {
        const fontButtons = this.accessibilityMenu?.querySelectorAll(
            ".accessibility-menu__font-button",
        );
        fontButtons?.forEach((button) => {
            const isActive = button.getAttribute("data-font-family") === fontFamily;
            setState(button as HTMLElement, isActive ? "active" : null);
        });
    }

    private resetSettings(): void {
        // Reset theme to light
        this.themeManager.switchTheme("light");
        this.updateActiveThemeButton("light");

        // Reset font family to Inter (sans)
        this.applyFontFamily("sans");
        this.updateActiveFontButton("sans");

        // Reset font style to regular
        this.applyFontStyle("regular");
        this.updateActiveFontStyleButton("regular");

        debugLog(
            "Reset theme, font family and style to Light, Inter (sans) and Regular (regular)",
            true,
            "Reset Settings",
        );
    }

    private applyFontStyle(fontStyle: string): void {
        document.documentElement.setAttribute("data-font-style", fontStyle);
        localStorage.setItem("fontStyle", fontStyle);
        debugLog(`Changed font style to ${fontStyle}`, true, "Font Style Change");
    }

    private updateActiveFontStyleButton(fontStyle: string): void {
        const fontStyleButtons = this.accessibilityMenu?.querySelectorAll(
            ".accessibility-menu__font-style-button",
        );
        fontStyleButtons?.forEach((button) => {
            const isActive = button.getAttribute("data-font-style") === fontStyle;
            setState(button as HTMLElement, isActive ? "active" : null);
        });
    }
}
