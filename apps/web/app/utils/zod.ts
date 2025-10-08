import { z } from "zod";

export const strToBoolean = z
  .union([z.literal("true"), z.literal("false")])
  .transform((val) => val === "true");
