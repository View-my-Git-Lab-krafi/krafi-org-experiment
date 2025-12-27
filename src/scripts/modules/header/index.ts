/**
 * Header Modules - Main Entry Point
 * Exports all header-related functionality
 */

import { HeaderController } from './HeaderController';
import { MobileNavigation } from './MobileNavigation';
import { Tooltip } from './Tooltip';

// Re-export all modules
export { HeaderController } from './HeaderController';
export { MobileNavigation } from './MobileNavigation';
export { Tooltip } from './Tooltip';

// Convenience initializer for all header modules
export function initHeaderModules(): void {
  const headerController = new HeaderController();
  const mobileNavigation = new MobileNavigation();
  const tooltip = new Tooltip();

  headerController.init();
  mobileNavigation.init();
  tooltip.init();
}

// Export types for external use
export type HeaderModules = {
  headerController: HeaderController;
  mobileNavigation: MobileNavigation;
  tooltip: Tooltip;
};
