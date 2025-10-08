import { vitePlugin as remix } from "@remix-run/dev";
import { defineConfig } from "vite";
import { envOnlyMacros } from "vite-env-only";
import tsconfigPaths from "vite-tsconfig-paths";

declare module "@remix-run/node" {
    interface Future {
        v3_singleFetch: true;
    }
}

export default defineConfig({
    plugins: [
        envOnlyMacros(),
        remix({
            future: {
                v3_fetcherPersist: true,
                v3_relativeSplatPath: true,
                v3_throwAbortReason: true,
                v3_singleFetch: true,
                v3_lazyRouteDiscovery: true,
            },
        }),
        tsconfigPaths(),
    ],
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
