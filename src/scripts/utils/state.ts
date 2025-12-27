/**
 * State utility for handling "Exceptions" in CUBE CSS
 */

/**
 * Sets the state of an element using the data-state attribute
 */
export function setState(
    element: HTMLElement | null,
    state: string | null,
): void {
    if (!element) return;
    if (state === null) {
        element.removeAttribute("data-state");
    } else {
        element.setAttribute("data-state", state);
    }
}

/**
 * Gets the current state of an element
 */
export function getState(element: HTMLElement | null): string | null {
    if (!element) return null;
    return element.getAttribute("data-state");
}

/**
 * Toggles a state on an element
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
 * Checks if an element has a specific state
 */
export function hasState(element: HTMLElement | null, state: string): boolean {
    return getState(element) === state;
}
