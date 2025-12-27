/**
 * Debugging utility for logging status messages
 */
export function debugLog(
    message: string,
    success: boolean = true,
    context: string = "",
): void {
    const status = success ? "✅ SUCCESS" : "❌ FAIL";
    const contextMessage = context ? ` (Context: ${context})` : "";
    console.log(`[DEBUG] ${status}: ${message}${contextMessage}`);
}
