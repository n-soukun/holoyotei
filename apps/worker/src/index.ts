import "./env.js";
import { Logger, ILogObj } from "tslog";
import { startServer, stopServer } from "./server.js";
import { startWorkers, shutdownWorkers } from "./worker.js";

export const log: Logger<ILogObj> = new Logger();

// 想定外の例外のあとはプロセスの状態が保証できないため、片付けて終了する（pm2 が再起動する）
process.on("uncaughtException", (err) => {
    log.fatal("Uncaught Exception:", err);
    void shutdown(1);
});

// 待たれていない Promise の失敗。握りつぶさずに記録する
process.on("unhandledRejection", (reason) => {
    log.error("Unhandled Rejection:", reason);
});

console.log(
    "\n" +
        "   __ __        __                   __         _        _      __              __\n" +
        "  / // / ___   / / ___   __ __ ___  / /_ ___   (_)      | | /| / / ___   ____  / /__ ___   ____\n" +
        " / _  / / _ \\ / / / _ \\ / // // _ \\/ __// -_) / /       | |/ |/ / / _ \\ / __/ /  '_// -_) / __/\n" +
        "/_//_/  \\___//_/  \\___/ \\_, / \\___/\\__/ \\__/ /_/        |__/|__/  \\___//_/   /_/\\_\\ \\__/ /_/\n" +
        "                       /___/                                                            \n"
);

let shuttingDown = false;

/** HTTP サーバーとワーカーを止めて終了する */
async function shutdown(exitCode: number) {
    if (shuttingDown) return;
    shuttingDown = true;
    try {
        stopServer();
        await shutdownWorkers();
    } catch (error) {
        log.error("Failed to shut down:", error);
        exitCode = 1;
    }
    process.exit(exitCode);
}

// シャットダウンシグナル（pm2 は SIGINT、Docker や systemd は SIGTERM）を受け取ったときにワーカーを停止
for (const signal of ["SIGINT", "SIGTERM"] as const) {
    process.on(signal, () => {
        log.info(`Received ${signal}, shutting down workers...`);
        void shutdown(0);
    });
}

log.info("Starting worker...");

try {
    await startWorkers();
    startServer();
    log.info("Worker started.");
} catch (error) {
    log.fatal("Failed to start worker:", error);
    await shutdown(1);
}
