/**
 * State Utility Module
 * 
 * Utility functions for managing element state using the data-state attribute
 * following CUBE CSS conventions. These functions provide a clean API for
 * setting, getting, and toggling state on DOM elements.
 * 
 * @author Krafi Development Team
 * @version 1.0.0
 * @created 2025-12-28
 * @lastModified 2025-12-28
 * @copyright © 2025 Krafi. All rights reserved.
 * 
 * @example
 * ```typescript
 * import { setState, getState, toggleState, hasState } from '../utils/state.ts';
 * 
 * // Set state on an element
 * const element = document.getElementById('myElement');
 * setState(element, 'open');
 * 
 * // Check current state
 * const currentState = getState(element);
 * 
 * // Toggle state
 * toggleState(element, 'active');
 * 
 * // Check for specific state
 * if (hasState(element, 'open')) {
 *   // Element is open
 * }
 * ```
 */

/**
 * Sets the state of an element using the data-state attribute.
 * Setting state to null removes the attribute entirely.
 * 
 * This follows the CUBE CSS convention of using data attributes
 * for component state management.
 * 
 * @param {HTMLElement | null} element - The element to set state on
 * @param {string | null} state - The state value to set, or null to remove
 * @returns {void}
 * 
 * @example
 * ```typescript
 * // Set state to 'open'
 * setState(document.getElementByById('menu'), 'open');
 * 
 * // Remove state attribute
 * setState(document.getElementById('menu'), null);
 * ```
 */
export function setState(
    element: HTMLElement | null,
    state: string | null,
): void {
    if (!element) return;
    if (state === null) {
        element.removeAttribute('data-state');
    } else {
        element.setAttribute('data-state', state);
    }
}

/**
 * Gets the current state of an element from its data-state attribute.
 * Returns null if the attribute is not present.
 * 
 * @param {HTMLElement | null} element - The element to get state from
 * @returns {string | null} The current state value, or null if not set
 * 
 * @example
 * ```typescript
 * const element = document.getElementById('menu');
 * const state = getState(element);
 * if (state === 'open') {
 *   // Menu is open
 * }
 * ```
 */
export function getState(element: HTMLElement | null): string | null {
    if (!element) return null;
    return element.getAttribute('data-state');
}

/**
 * Toggles a state on an element.
 * If the element has the specified state, it is removed.
 * If the element does not have the state, it is set.
 * 
 * @param {HTMLElement | null} element - The element to toggle state on
 * @param {string} state - The state value to toggle
 * @returns {void}
 * 
 * @example
 * ```typescript
 * // Toggle 'active' state
 * toggleState(document.getElementById('button'), 'active');
 * ```
 */
export function toggleState(
    element: HTMLElement | null,
    state: string,
): void {
    if (!element) return;
    const currentState = getState(element);
    if (currentState === state) {
        setState(element, null);
    } else {
        setState(element, state);
    }
}

/**
 * Checks if an element has a specific state.
 * This is a convenience function for checking state without
 * explicitly handling the null case.
 * 
 * @param {HTMLElement | null} element - The element to check
 * @param {string} state - The state value to check for
 * @returns {boolean} True if the element has the specified state
 * 
 * @example
 * ```typescript
 * if (hasState(document.getElementById('menu'), 'open')) {
 *   // Menu is open, close it
 * }
 * ```
 */
export function hasState(element: HTMLElement | null, state: string): boolean {
    return getState(element) === state;
}
