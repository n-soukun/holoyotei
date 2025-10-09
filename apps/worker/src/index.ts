import "./env.js";
import { Logger, ILogObj } from "tslog";
import { startServer, stopServer } from "./server.js";
import { startWorkers, shutdownWorkers } from "./worker.js";

export const log: Logger<ILogObj> = new Logger();

process.on("uncaughtException", (err) => {
    log.error("Uncaught Exception:", err);
});

console.log(
    "\n" +
        "   __ __        __                   __         _        _      __              __\n" +
        "  / // / ___   / / ___   __ __ ___  / /_ ___   (_)      | | /| / / ___   ____  / /__ ___   ____\n" +
        " / _  / / _ \\ / / / _ \\ / // // _ \\/ __// -_) / /       | |/ |/ / / _ \\ / __/ /  '_// -_) / __/\n" +
        "/_//_/  \\___//_/  \\___/ \\_, / \\___/\\__/ \\__/ /_/        |__/|__/  \\___//_/   /_/\\_\\ \\__/ /_/\n" +
        "                       /___/                                                            \n"
);

log.info("Starting worker...");

startWorkers();
startServer();

log.info("Worker started.");

// シャットダウンシグナルを受け取ったときにワーカーを停止
process.on("SIGINT", async () => {
    log.info("Received SIGINT, shutting down workers...");
    stopServer();
    await shutdownWorkers();
    process.exit(0);
});
