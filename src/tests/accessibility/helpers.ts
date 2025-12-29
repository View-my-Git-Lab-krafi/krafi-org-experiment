/**
 * Accessibility Test Helpers
 * Utilities for running accessibility tests using axe-core
 */

import type { AxeResults } from 'axe-core';

/**
 * Accessibility violation categories
 */
export interface AccessibilityReport {
  violations: AxeResults['violations'];
  inapplicable: AxeResults['inapplicable'];
  passes: AxeResults['passes'];
  incomplete: AxeResults['incomplete'];
}

/**
 * Run accessibility tests on an HTML string or element
 */
export async function runAccessibilityTest(
  html: string | Element
): Promise<AccessibilityReport> {
  // Dynamic import to avoid issues during build
  const { default: axe } = await import('axe-core');

  const document = typeof html === 'string' 
    ? new (await import('jsdom')).JSDOM(html).window.document 
    : html.ownerDocument;

  const results = await axe.run(document);

  return {
    violations: results.violations,
    inapplicable: results.inapplicable,
    passes: results.passes,
    incomplete: results.incomplete,
  };
}

/**
 * Check if accessibility tests pass
 */
export function isAccessibilityCompliant(report: AccessibilityReport): boolean {
  return report.violations.length === 0;
}

/**
 * Get formatted accessibility report
 */
export function formatAccessibilityReport(report: AccessibilityReport): string {
  const lines: string[] = [];

  lines.push('=== Accessibility Report ===');
  lines.push(`Violations: ${report.violations.length}`);
  lines.push(`Passes: ${report.passes.length}`);
  lines.push(`Incomplete: ${report.incomplete.length}`);
  lines.push(`Inapplicable: ${report.inapplicable.length}`);

  if (report.violations.length > 0) {
    lines.push('\nViolations:');
    report.violations.forEach((violation, index) => {
      lines.push(`\n${index + 1}. ${violation.id}`);
      lines.push(`   Impact: ${violation.impact}`);
      lines.push(`   Description: ${violation.description}`);
      lines.push(`   Help: ${violation.help}`);
      lines.push(`   Help URL: ${violation.helpUrl}`);
      if (violation.nodes.length > 0) {
        lines.push(`   Affected elements: ${violation.nodes.length}`);
      }
    });
  }

  return lines.join('\n');
}

/**
 * Common accessibility test scenarios
 */
export const accessibilityTestScenarios = {
  buttons: `
    <button id="test-button">Click Me</button>
    <button id="test-button-disabled" disabled>Disabled Button</button>
    <button id="test-button-icon" aria-label="Submit form">
      <span aria-hidden="true">✓</span>
    </button>
  `,

  links: `
    <a id="test-link" href="#">Regular Link</a>
    <a id="test-link-external" href="https://example.com" target="_blank" rel="noopener noreferrer">External Link</a>
    <a id="test-link-skip" href="#main-content" class="skip-link">Skip to content</a>
  `,

  formInputs: `
    <form>
      <label for="test-input">Name</label>
      <input type="text" id="test-input" placeholder="Enter your name" required />
      
      <label for="test-email">Email</label>
      <input type="email" id="test-email" aria-describedby="email-help" required />
      <span id="email-help" class="help-text">Enter your email address</span>
      
      <label for="test-select">Option</label>
      <select id="test-select">
        <option value="">Select an option</option>
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
      </select>
      
      <label for="test-textarea">Message</label>
      <textarea id="test-textarea" rows="4"></textarea>
      
      <label>
        <input type="checkbox" id="test-checkbox" />
        I agree to the terms
      </label>
      
      <fieldset>
        <legend>Radio Group</legend>
        <label>
          <input type="radio" name="test-radio" value="1" />
          Option 1
        </label>
        <label>
          <input type="radio" name="test-radio" value="2" />
          Option 2
        </label>
      </fieldset>
    </form>
  `,

  navigation: `
    <nav id="test-nav" aria-label="Main navigation">
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
    
    <main id="main-content">
      <h1>Main Content</h1>
      <p>This is the main content area.</p>
    </main>
  `,

  cards: `
    <article class="card">
      <h2>Card Title</h2>
      <p>Card description text.</p>
      <a href="#read-more" class="card-link">Read more</a>
    </article>
    
    <article class="card card--featured">
      <span class="badge">Featured</span>
      <h2>Featured Card</h2>
      <p>Featured card description.</p>
    </article>
  `,

  alerts: `
    <div id="alert-success" class="alert alert--success" role="alert">
      <strong>Success!</strong> Operation completed successfully.
    </div>
    
    <div id="alert-warning" class="alert alert--warning" role="alert">
      <strong>Warning!</strong> Please review before continuing.
    </div>
    
    <div id="alert-error" class="alert alert--error" role="alert">
      <strong>Error!</strong> Something went wrong.
    </div>
    
    <div id="alert-info" class="alert alert--info" role="alert">
      <strong>Info:</strong> Here's some useful information.
    </div>
  `,
};

/**
 * WCAG compliance levels
 */
export const wcagLevels = {
  A: {
    name: 'WCAG 2.1 Level A',
    description: 'Basic accessibility requirements',
    required: true,
  },
  AA: {
    name: 'WCAG 2.1 Level AA',
    description: 'Standard accessibility requirements',
    required: true,
  },
  AAA: {
    name: 'WCAG 2.1 Level AAA',
    description: 'Enhanced accessibility requirements',
    required: false,
  },
};
