import type { Config } from "jest";
import { createDefaultEsmPreset } from "ts-jest";

const presetConfig = createDefaultEsmPreset({
    tsconfig: "tsconfig.json",
    useESM: true,
});

export default {
    ...presetConfig,
    testEnvironment: "node",
    moduleNameMapper: {
        "^(\\.{1,2}/.*)\\.js$": "$1", // ← import拡張子補正
    },
    globalSetup: "<rootDir>/test/setupEnv.ts",
} satisfies Config;
