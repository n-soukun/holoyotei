/** 内部APIの入力検証で共通に使うもの */
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

import { ProgramStatus } from "../services/shared.js";
import { error } from "./auth.js";

/** zod で検証し、失敗したら共通のエラー形式で 400 を返す */
export const validate = <T extends "query" | "param" | "json", S extends z.ZodType>(target: T, schema: S) =>
    zValidator(target, schema, (result, c) => {
        if (!result.success) return error(c, 400);
    });

export const idListSchema = z
    .string()
    .regex(/^\d+(,\d+)*$/)
    .transform((value) => value.split(",").map(Number));
export const booleanQuerySchema = z.enum(["true", "false"]).transform((value) => value === "true");
export const programStatusSchema = z.coerce
    .number()
    .pipe(z.union([z.literal(ProgramStatus.Scheduled), z.literal(ProgramStatus.Live), z.literal(ProgramStatus.Ended)]));
export const positiveIntSchema = z.coerce.number().int().positive();

export const programIdParam = z.object({ programId: positiveIntSchema });
export const talentIdParam = z.object({ talentId: positiveIntSchema });
