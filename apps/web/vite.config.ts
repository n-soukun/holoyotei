import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import { envOnlyMacros } from "vite-env-only";
import tsconfigPaths from "vite-tsconfig-paths";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
    plugins: [
        VitePWA({
            registerType: "autoUpdate", // SW自動更新
            srcDir: "src", // 既存のServiceWorkerをsrc内で管理
            filename: "sw.js", // 出力先ファイル名
            strategies: "injectManifest", // カスタムSWを使う
            injectManifest: {
                globPatterns: ["**/*.{js,css,html,ico,png,svg}"],
            },
            manifest: {
                name: "holoyotei",
                short_name: "holoyotei",
                description: "holoyotei - Unofficial programs schedule",
                theme_color: "#ffffff",
                background_color: "#09090b",
                display: "standalone",
                orientation: "portrait",
                start_url: "/",
                icons: [
                    {
                        src: "/icons/icon_192x192.png",
                        sizes: "192x192",
                        type: "image/png",
                        purpose: "any",
                    },
                    {
                        src: "/icons/icon_512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "any",
                    },
                    {
                        src: "/icons/icon_maskable_192x192.png",
                        sizes: "192x192",
                        type: "image/png",
                        purpose: "maskable",
                    },
                    {
                        src: "/icons/icon_maskable_512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "maskable",
                    },
                ],
            },
        }),
        envOnlyMacros(),
        reactRouter(),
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
