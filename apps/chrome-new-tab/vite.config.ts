import path from "path";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { crx, defineManifest } from "@crxjs/vite-plugin";

const manifest = defineManifest({
    manifest_version: 3,
    name: "holoyotei New Tab",
    version: "1.0.0",
    description: "ホロライブの配信予定が表示された新しいタブページを提供します。",
    chrome_url_overrides: {
        newtab: "index.html",
    },
    permissions: ["storage", "unlimitedStorage"],
    host_permissions: ["http://api.holoyotei.net/*", "https://api.holoyotei.net/*"],
});

// https://vite.dev/config/
export default defineConfig({
    plugins: [tailwindcss(), react(), crx({ manifest })],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    server: {
        cors: {
            origin: "*", // すべてのオリジンからのアクセスを許可（開発用なのでこれでOK）
            methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
            allowedHeaders: ["Content-Type", "Authorization"],
        },
    },
});
