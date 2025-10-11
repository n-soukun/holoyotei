import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import { envOnlyMacros } from "vite-env-only";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
    plugins: [envOnlyMacros(), reactRouter(), tsconfigPaths()],
    ssr: {
        noExternal: ["react-i18next", "i18next", "remix-i18next"],
    },
    optimizeDeps: {
        exclude: ["@prisma/client", "cookie-signature"],
    },
    server: {
        port: 8787, // 変更したいポート番号
    },
});
