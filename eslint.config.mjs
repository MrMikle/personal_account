import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import unusedImports from 'eslint-plugin-unused-imports';

const eslintConfig = defineConfig([
    ...nextVitals,
    ...nextTs,

    {
        files: ['**/*.{js,jsx,ts,tsx}'],

        plugins: {
            'simple-import-sort': simpleImportSort,
            'unused-imports': unusedImports,
        },

        rules: {
            '@typescript-eslint/no-unused-vars': 'off',
            'no-unused-vars': 'off',

            'unused-imports/no-unused-imports': 'error',
            'unused-imports/no-unused-vars': [
                'warn',
                {
                    args: 'after-used',
                    argsIgnorePattern: '^_',
                    vars: 'all',
                    varsIgnorePattern: '^_',
                },
            ],

            'simple-import-sort/imports': [
                'error',
                {
                    groups: [
                        ['^\\u0000'],

                        ['^react$', '^react-dom$', '^next', '^@?\\w'],

                        ['^@/app(/.*|$)'],
                        ['^@/widgets(/.*|$)'],
                        ['^@/features(/.*|$)'],
                        ['^@/ui(/.*|$)'],
                        ['^@/domain(/.*|$)'],
                        ['^@/data(/.*|$)'],
                        ['^@/utils(/.*|$)'],
                        ['^@/styles(/.*|$)'],
                        ['^@/i18n(/.*|$)'],
                        ['^@/config(/.*|$)'],
                        ['^@/shared(/.*|$)'],

                        ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
                        ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],

                        ['^.+\\.s?css$'],
                    ],
                },
            ],
            'simple-import-sort/exports': 'error',
        },
    },

    {
        files: ['src/features/**/*.{ts,tsx}', 'src/widgets/**/*.{ts,tsx}'],

        rules: {
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: ['@/data/*'],
                            message:
                                'Features and widgets must not import Data directly. Use Domain contracts instead.',
                        },
                    ],
                },
            ],
        },
    },

    {
        files: ['src/ui/**/*.{ts,tsx}'],

        rules: {
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: [
                                '@/app/*',
                                '@/data/*',
                                '@/domain/*',
                                '@/features/*',
                                '@/widgets/*',
                            ],
                            message: 'UI components must stay reusable and business-independent.',
                        },
                    ],
                },
            ],
        },
    },

    {
        files: ['src/domain/**/*.{ts,tsx}'],

        rules: {
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: [
                                '@/app/*',
                                '@/data/*',
                                '@/features/*',
                                '@/ui/*',
                                '@/widgets/*',
                                'next/*',
                                'react',
                                'react-dom',
                            ],
                            message:
                                'Domain must stay framework-independent and must not depend on UI, Data, React or Next.js.',
                        },
                    ],
                },
            ],
        },
    },

    prettier,

    globalIgnores([
        '.next/**',
        'node_modules/**',
        'out/**',
        'build/**',
        'coverage/**',
        'next-env.d.ts',
    ]),
]);

export default eslintConfig;
