// Type declarations for Astro components
// These declarations allow TypeScript to recognize Astro component imports
// eslint-disable @typescript-eslint/no-explicit-any

declare module "*.astro" {
  import type { ComponentProps } from "astro/types";

  const component: (
    props: ComponentProps<Record<string, any>>,
  ) => Record<string, any>;
  export default component;
}

// Vite raw import declarations for .svg?raw imports
declare module "*.svg?raw" {
  const content: string;
  export default content;
}
