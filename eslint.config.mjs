import rules from '@shelf/eslint-config/typescript.js';

export default [
  ...rules,
  {
    ignores: [
      '**/node_modules/',
      '**/coverage/',
      '**/lib/',
      '**/dist/',
      'renovate.json',
      'tsconfig.json',
      '.pnpm-store/',
      '.serverless/',
    ],
  },
];
