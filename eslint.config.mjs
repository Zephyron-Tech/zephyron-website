import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'src/lib/generated/**',
    'zephyron-tech-landing-page/**',
    'zephyron.tech-*/**',
    'brand_guidelines/**',
    '.agents/**',
    '.taste-skill/**',
    '.claude/**',
  ]),
]);

export default eslintConfig;
