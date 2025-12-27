/**
 * Form Handler Module
 * Handles form submissions (demo mode)
 */
export class FormHandler {
    public init(): void {
        document.querySelectorAll("form").forEach((form) => {
            form.addEventListener("submit", (e) => {
                e.preventDefault();
                alert("Form submission is disabled in this demo.");
            });
        });
    }
}
