// ESLint flat config (ESLint 9+ no longer reads .eslintrc.*).
// eslint-config-airbnb-base has no release that supports ESLint 9 or 10, so the rules are @eslint/js recommended.
const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
    js.configs.recommended,
    {
        files: ["static/js/**/*.js"],
        linterOptions: {
            // alpine.min.js is vendored and starts with /* eslint-disable */.
            reportUnusedDisableDirectives: "off",
        },
        languageOptions: {
            ecmaVersion: 2021,
            sourceType: "script",
            globals: {
                ...globals.browser,
                ...globals.jquery,
                stream: "readonly",
                restRequest: "readonly",
                certificates: "readonly",
            },
        },
        rules: {
            "no-case-declarations": "off",
            "no-unused-vars": "off",
        },
    },
];
