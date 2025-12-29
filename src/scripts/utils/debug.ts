/**
 * Debugging Utility Module
 * 
 * Provides consistent console logging with status indicators and context.
 * This utility ensures debug output follows a consistent format and can
 * be easily identified in the console output.
 * 
 * @author Krafi Development Team
 * @version 1.0.0
 * @created 2025-12-28
 * @lastModified 2025-12-28
 * @copyright © 2025 Krafi. All rights reserved.
 * 
 * @example
 * ```typescript
 * import { debugLog } from '../utils/debug.ts';
 * 
 * // Success message
 * debugLog('Module initialized', true, 'ModuleName');
 * 
 * // Error message
 * debugLog('Failed to load resource', false, 'ResourceLoader');
 * 
 * // Message without context
 * debugLog('Cache cleared');
 * ```
 */

/**
 * Logs a debug message to the console with consistent formatting.
 * Messages include a status indicator (success/failure) and optional context.
 * 
 * @param {string} message - The message to display
 * @param {boolean} [success=true] - Whether this is a success (true) or failure (false)
 * @param {string} [context=""] - Optional context identifier for the message
 * @returns {void}
 * 
 * @example
 * ```typescript
 * // Success with context
 * debugLog('Theme applied successfully', true, 'ThemeManager');
 * 
 * // Error with context
 * debugLog('Failed to save settings', false, 'SettingsManager');
 * 
 * // Simple message
 * debugLog('Processing complete');
 * ```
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
