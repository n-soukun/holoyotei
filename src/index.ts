import { startWorker } from "@/infra/bullmq";
import honoServer from "@/infra/hono";
import { env } from "@/env";
import { log } from "./log";

console.log(
    "\n" +
        "    __             __       __  __          __           _       ___     ____     ____\n" +
        "   / /_   ____    / /  ____ \\ \\/ /  ____   / /_  ___    (_)     /   |   / __ \\   /  _/\n" +
        "  / __ \\ / __ \\  / /  / __ \\ \\  /  / __ \\ / __/ / _ \\  / /     / /| |  / /_/ /   / /\n" +
        " / / / // /_/ / / /  / /_/ / / /  / /_/ // /_  /  __/ / /     / ___ | / ____/  _/ /\n" +
        "/_/ /_/ \\____/ /_/   \\____/ /_/   \\____/ \\__/  \\___/ /_/     /_/  |_|/_/      /___/\n"
);
startWorker();

export default {
    port: env.API_PORT,
    fetch: honoServer.fetch,
};
