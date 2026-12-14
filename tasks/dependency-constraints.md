# Dependency constraints

## Website TypeScript

The website stays on TypeScript 6.0.3 because `eslint-config-next` 16.5.1 and its TypeScript ESLint dependencies require TypeScript below 6.1.0. Installing 7.0.2 makes normal dependency resolution fail. The independent Worker package supports and retains TypeScript 7.0.2.

Upgrade the website when Next's ESLint configuration and its parser dependencies support TypeScript 7, then verify clean installation, lint, type checking and static export.
