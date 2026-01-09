/**
 * Error handling utilities for the application
 */

export interface AppError {
  name: string;
  message: string;
  code?: string;
  status?: number;
  context?: Record<string, any>;
}

/**
 * Enhanced error handler with specific error types
 */
export class ErrorHandler {
  private static readonly ERROR_MESSAGES = {
    NETWORK_ERROR:
      "Network connection error. Please check your internet connection.",
    SERVER_ERROR: "Server is temporarily unavailable. Please try again later.",
    VALIDATION_ERROR: "Please check your input and try again.",
    PERMISSION_ERROR: "You do not have permission to perform this action.",
    RATE_LIMIT_ERROR: "Too many requests. Please wait before trying again.",
    UNKNOWN_ERROR: "An unexpected error occurred. Please try again later.",
  };

  /**
   * Handle different types of errors with appropriate messages
   */
  static handle(error: unknown): AppError {
    console.error("Application error:", error);

    if (error instanceof TypeError) {
      if (error.message.includes("fetch")) {
        return {
          name: "NetworkError",
          message: this.ERROR_MESSAGES.NETWORK_ERROR,
          context: { originalError: error.message },
        };
      }
      if (error.message.includes("JSON")) {
        return {
          name: "ParseError",
          message: "Failed to parse server response. Please try again.",
          context: { originalError: error.message },
        };
      }
    }

    if (error instanceof Response) {
      const status = error.status;
      if (status >= 400 && status < 500) {
        if (status === 429) {
          return {
            name: "RateLimitError",
            message: this.ERROR_MESSAGES.RATE_LIMIT_ERROR,
            status,
            context: { status },
          };
        }
        if (status === 401 || status === 403) {
          return {
            name: "PermissionError",
            message: this.ERROR_MESSAGES.PERMISSION_ERROR,
            status,
            context: { status },
          };
        }
        return {
          name: "ClientError",
          message: this.ERROR_MESSAGES.VALIDATION_ERROR,
          status,
          context: { status },
        };
      }
      if (status >= 500) {
        return {
          name: "ServerError",
          message: this.ERROR_MESSAGES.SERVER_ERROR,
          status,
          context: { status },
        };
      }
    }

    if (error instanceof Error) {
      return {
        name: error.name,
        message: error.message || this.ERROR_MESSAGES.UNKNOWN_ERROR,
        context: { stack: error.stack },
      };
    }

    return {
      name: "UnknownError",
      message: this.ERROR_MESSAGES.UNKNOWN_ERROR,
      context: { originalError: String(error) },
    };
  }

  /**
   * Show user-friendly error message
   */
  static showError(error: unknown): void {
    const appError = this.handle(error);
    alert(`❌ ${appError.message}`);
  }

  /**
   * Log error for debugging
   */
  static logError(error: unknown, context?: string): void {
    const appError = this.handle(error);
    console.error(`[${context || "App"}] ${appError.name}:`, {
      message: appError.message,
      code: appError.code,
      status: appError.status,
      context: appError.context,
    });
  }

  /**
   * Validate form data with comprehensive checks
   */
  static validateFormData(
    data: Record<string, any>,
    rules: Record<string, any>,
  ): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    for (const [field, rule] of Object.entries(rules)) {
      const value = data[field];

      if (rule.required && (!value || value.toString().trim() === "")) {
        errors.push(`${rule.label || field} is required`);
        continue;
      }

      if (value && rule.email && !this.isValidEmail(value)) {
        errors.push(`${rule.label || field} must be a valid email`);
      }

      if (value && rule.minLength && value.toString().length < rule.minLength) {
        errors.push(
          `${rule.label || field} must be at least ${rule.minLength} characters`,
        );
      }

      if (value && rule.maxLength && value.toString().length > rule.maxLength) {
        errors.push(
          `${rule.label || field} must be no more than ${rule.maxLength} characters`,
        );
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  /**
   * Email validation helper
   */
  private static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Sanitize user input to prevent XSS
   */
  static sanitizeInput(input: string): string {
    return input.trim().replace(/[<>"'&]/g, (match) => {
      const entities: Record<string, string> = {
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#x27;",
        "&": "&amp;",
      };
      return entities[match] || match;
    });
  }

  /**
   * Retry mechanism for failed requests
   */
  static async retry<T>(
    operation: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000,
  ): Promise<T> {
    let lastError: unknown;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error;

        if (attempt === maxRetries) {
          throw error;
        }

        // Exponential backoff
        const waitTime = delay * Math.pow(2, attempt - 1);
        await new Promise((resolve) => setTimeout(resolve, waitTime));
      }
    }

    throw lastError;
  }
}

/**
 * React-like error boundary for Astro components
 */
export class AstroErrorBoundary {
  private static errorCallback?: (error: Error, errorInfo: any) => void;

  static setErrorCallback(
    callback: (error: Error, errorInfo: any) => void,
  ): void {
    this.errorCallback = callback;
  }

  static catchError(error: Error, component?: string): void {
    console.error(`Error in ${component || "component"}:`, error);

    if (this.errorCallback) {
      this.errorCallback(error, {
        component,
        timestamp: new Date().toISOString(),
      });
    }
  }
}
