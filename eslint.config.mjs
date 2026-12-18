import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    files: ['assets/js/**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'script',
      globals: globals.browser,
    },
  },
  {
    // Built by js.Build as an ES module; '@params' is provided by Hugo.
    files: ['assets/js/giscus.js'],
    languageOptions: { sourceType: 'module' },
  },
];
