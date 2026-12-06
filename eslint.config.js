// ESLint flat config (ESLint 9+ no longer reads .eslintrc.*).
// eslint-config-airbnb-base has no release that supports ESLint 9 or 10, so it was dropped.
module.exports = [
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
                $: "readonly",
                jQuery: "readonly",
                stream: "readonly",
                restRequest: "readonly",
                certificates: "readonly",
            },
        },
    },
];
