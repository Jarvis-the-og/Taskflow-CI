const globals = require('globals');
const jest = require('eslint-plugin-jest');

module.exports = [
  {
    plugins: {
      jest,
    },
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'no-console': 'off',
      'prefer-const': 'error',
      'no-var': 'error',
      'object-shorthand': 'warn',
      'prefer-arrow-callback': 'warn',
    },
  },
  {
    ignores: ['node_modules/', 'coverage/', '*.config.js', '.git/', 'package-lock.json'],
  },
];
