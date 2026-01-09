// Type definitions module declaration
// This file ensures proper module resolution for @/types imports

declare module "@/types" {
  // Re-export everything from the main types index
  export * from "./types/index";
  export * from "./types";
  export * from "./types/global";
  export * from "./types/theme";
}

// JSON module declarations for proper TypeScript support
declare module "*.json" {
  const value: any;
  export default value;
}
