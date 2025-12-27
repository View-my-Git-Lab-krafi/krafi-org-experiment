import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // Ignore patterns
  {
    ignores: ['dist/', 'node_modules/', '.astro/', '*.config.*', 'src/scripts/test-*.js', 'src/pages/index.astro']
  },
  
  // JavaScript/TypeScript base configuration
  js.configs.recommended,
  
  // TypeScript configuration with relaxed rules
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
        exports: 'readonly'
      }
    }
  },
  
  // Relaxed rules for better compatibility
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'no-console': 'off',
      'no-debugger': 'off',
      'no-empty': 'off',
      'no-unused-expressions': 'off'
    }
  }
);
