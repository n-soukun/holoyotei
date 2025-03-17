import { shutdownWorkers, startWorkers } from "@/infra/bullmq";
import honoServer from "@/infra/hono";
import { env } from "@/env";
import { log } from "./log";
import { startSnapshotTimer } from "./util/snapshot";

// エラーハンドリング
process.on("uncaughtException", (err) => {
    log.error("uncaughtException", err);
});

console.log(
    "\n" +
        "    __             __       __  __          __           _       ___     ____     ____\n" +
        "   / /_   ____    / /  ____ \\ \\/ /  ____   / /_  ___    (_)     /   |   / __ \\   /  _/\n" +
        "  / __ \\ / __ \\  / /  / __ \\ \\  /  / __ \\ / __/ / _ \\  / /     / /| |  / /_/ /   / /\n" +
        " / / / // /_/ / / /  / /_/ / / /  / /_/ // /_  /  __/ / /     / ___ | / ____/  _/ /\n" +
        "/_/ /_/ \\____/ /_/   \\____/ /_/   \\____/ \\__/  \\___/ /_/     /_/  |_|/_/      /___/\n"
);
startWorkers();

if (env.NODE_ENV === "development") {
    // ヒープスナップショット取得
    startSnapshotTimer();
}

// シャットダウン処理
process.on("SIGINT", async () => {
    console.log("SIGINT received");
    await shutdownWorkers();
    process.exit(0);
});

export default {
    port: env.API_PORT,
    fetch: honoServer.fetch,
};
