import { log } from "@/log";

export const honoLog = log.getSubLogger({ name: "hono" });

export const customLogger = (message: string, ...rest: string[]) => {
    honoLog.info(message, ...rest);
};
