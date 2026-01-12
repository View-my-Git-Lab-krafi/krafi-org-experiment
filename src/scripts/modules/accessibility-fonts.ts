// Accessibility Fonts Loader
// Lazy loads accessibility fonts when requested (e.g., when accessibility menu opens)

// Extend Window interface for our custom properties
declare global {
  interface Window {
    loadAccessibilityFonts?: () => void;
    __fontsLoaded?: boolean;
    __loadAccessibilityFonts?: () => void;
  }
}

export function initAccessibilityFonts(): void {
  const fontsUrl =
    "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Sora:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Tinos:wght@400;700&family=Source+Serif+Pro:wght@400;600;700&family=Lora:wght@400;500;600;700&display=swap";

  window.__loadAccessibilityFonts ||
    (window.__loadAccessibilityFonts = () => {
      if (window.__fontsLoaded) return;
      window.__fontsLoaded = true;
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = fontsUrl;
      document.head.appendChild(link);
    });
}
