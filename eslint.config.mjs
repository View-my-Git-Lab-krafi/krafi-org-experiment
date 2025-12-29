import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // Ignore patterns
  {
    ignores: ['dist/', 'node_modules/', '.astro/', '*.config.*', 'src/scripts/test-*.js']
  },
  
  // JavaScript/TypeScript base configuration
  js.configs.recommended,
  
  // TypeScript configuration with recommended rules
  ...tseslint.configs.recommended,
  
  // Astro configuration
  ...astro.configs['flat/recommended'],
  
  // Browser globals for .js files
  {
    files: ['**/*.js'],
    languageOptions: {
      globals: {
        document: 'readonly',
        window: 'readonly',
        console: 'readonly',
        setTimeout: 'readonly',
        CustomEvent: 'readonly',
        module: 'readonly',
        exports: 'readonly',
        localStorage: 'readonly',
        navigator: 'readonly',
        requestAnimationFrame: 'readonly',
        HTMLElement: 'readonly',
        HTMLInputElement: 'readonly',
        MouseEvent: 'readonly',
        KeyboardEvent: 'readonly'
      }
    }
  },
  
  // Project-specific rules
  {
    rules: {
      // Allow console statements for debugging
      'no-console': 'off',
      
      // Allow debugger statements in development
      'no-debugger': 'off',
      
      // Allow any type for DOM elements and specific cases
      '@typescript-eslint/no-explicit-any': [
        'error',
        {
          'ignoreRestArgs': true
        }
      ],
      
      // Allow unused vars with specific prefixes
      // Note: Interfaces in Astro frontmatter are compile-time type declarations
      // and will show as unused since they're not runtime values
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          'argsIgnorePattern': '^_',
          'varsIgnorePattern': '^_',
          'destructuredArrayIgnorePattern': '^_',
          'reportUsedIgnorePattern': false
        }
      ],
      
      // Allow unused expressions for CSS-in-JS patterns
      'no-unused-expressions': [
        'error',
        {
          'allowShortCircuit': true,
          'allowTernary': true,
          'allowTaggedTemplates': true
        }
      ],
      
      // Disable naming convention for Astro frontmatter interfaces
      // Interfaces in Astro are compile-time type declarations, not runtime values
      '@typescript-eslint/naming-convention': 'off'
    }
  },
  
  // Disable unused-vars for Astro frontmatter interfaces (compile-time type declarations)
  {
    files: ['src/**/*.astro'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'off'
    }
  },

  // Disable specific rules for type declaration files
  {
    files: ['src/types/**/*.d.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off'
    }
  }
);
