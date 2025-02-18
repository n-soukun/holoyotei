import { Logger, ILogObj } from "tslog";
import { env } from "./env";

export const log: Logger<ILogObj> = new Logger({ hideLogPositionForProduction: env.NODE_ENV === "production" });
