/*
 * Unit & component test lane: jsdom + RTL, colocated *.test.ts(x) files.
 */

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

import { PREACT_ALIAS } from "./preact-alias.ts";

export default defineConfig({
    plugins: [react()],
    // tests run on Preact, like the site
    resolve: {
        // the `@/*` aliases from tsconfig.app.json, resolved exactly as the Vite build does
        tsconfigPaths: true,
        alias: [
            // Testing Library's Preact edition: the same API, rendering with Preact
            { find: /^@testing-library\/react$/, replacement: "@testing-library/preact" },
            ...PREACT_ALIAS,
        ],
    },
    test: {
        environment: "jsdom",
        // Ambient describe/it/expect/vi — typed via tsconfig.app.json "types".
        globals: true,
        setupFiles: ["./tests/setup.ts"],
        include: ["src/**/*.test.{ts,tsx}", "tests/**/*.test.{ts,tsx}"],
        exclude: ["node_modules/**", "dist/**"],
        passWithNoTests: true,

        coverage: {
            provider: "v8",
            reporter: ["text", "html", "lcov"],
            // Source files only — no tests, setup, type-only files, or entry shell.
            include: ["src/**/*.{ts,tsx}"],
            exclude: ["src/**/*.test.{ts,tsx}", "tests/**", "src/main.tsx", "src/vite-env.d.ts"],
        },
    },
});
