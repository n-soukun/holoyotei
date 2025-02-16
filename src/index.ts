import { startWorker } from "@/infra/bullmq";
import honoServer from "@/infra/hono";

console.log("Hello via Bun!");
startWorker();

export default {
    port: process.env.API_PORT,
    fetch: honoServer.fetch,
};
