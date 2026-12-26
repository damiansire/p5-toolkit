const js = require('@eslint/js');
const tseslint = require('@typescript-eslint/eslint-plugin');
const { defineConfig, globalIgnores } = require('eslint/config');
const globals = require('globals');

module.exports = defineConfig([
    globalIgnores(['**/coverage/', '**/dist/']),
    js.configs.recommended,
    {
        files: ['**/*.js'],
        ignores: ['showcase/**'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'commonjs',
            globals: globals.node,
        },
    },
    {
        files: ['showcase/**/*.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'module',
            globals: globals.browser,
        },
    },
    {
        files: ['**/*.ts'],
        extends: [tseslint.configs['flat/recommended-type-checked']],
        languageOptions: {
            parserOptions: {
                project: ['./packages/*/tsconfig.json'],
                tsconfigRootDir: __dirname,
            },
        },
    },
    {
        files: ['**/*.test.ts'],
        rules: {
            // node:test's `test()` returns a promise that settles when
            // the run finishes; the runner (not the call site) awaits
            // it, so flagging every top-level `test(...)` call here is a
            // false positive specific to this test style.
            '@typescript-eslint/no-floating-promises': 'off',
        },
    },
]);
