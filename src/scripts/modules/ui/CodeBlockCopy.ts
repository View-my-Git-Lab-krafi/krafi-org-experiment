import { setState } from "../../utils/state";

/**
 * Code Block Copy Module
 * Handles copying code content to clipboard
 */
export class CodeBlockCopy {
    public init(): void {
        document.querySelectorAll(".code-block__button").forEach((button) => {
            button.addEventListener("click", () =>
                this.handleCopy(button as HTMLButtonElement),
            );
        });
    }

    private async handleCopy(button: HTMLButtonElement): Promise<void> {
        const codeBlock = button.closest(".code-block");
        const code = codeBlock?.querySelector("code")?.textContent;
        if (!code) return;

        try {
            await navigator.clipboard.writeText(code);
            setState(button, "copied");

            setTimeout(() => {
                setState(button, null);
            }, 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    }
}
