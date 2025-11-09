import z from "zod";
import { twitchAPIClient } from "../axiosInstance.js";

export interface CreateEventSubSubscriptionParams {
    type: string;
    version: string;
    condition: Record<string, any>;
    transport: {
        method: "webhook" | "websocket" | "conduit";
        callback?: string;
        secret?: string;
    };
    session_id?: string;
    conduit_id?: string;
}

export const CreateEventSubSubscriptionResponseSchema = z.object({
    data: z.array(
        z.object({
            id: z.string(),
            status: z.string(),
            type: z.string(),
            version: z.string(),
            condition: z.record(z.any(), z.any()),
            created_at: z.string(),
            transport: z.object({
                method: z.enum(["webhook", "websocket", "conduit"]),
                callback: z.string().optional(),
                session_id: z.string().optional(),
                connected_at: z.string().optional(),
                conduit_id: z.string().optional(),
            }),
            cost: z.number().optional(),
        })
    ),
    total: z.number(),
    total_cost: z.number(),
    max_total_cost: z.number(),
});

export type CreateEventSubSubscriptionResponse = z.infer<typeof CreateEventSubSubscriptionResponseSchema>;

export async function createEventSubSubscription(
    params: CreateEventSubSubscriptionParams,
    axiosInstance = twitchAPIClient
): Promise<CreateEventSubSubscriptionResponse> {
    const response = await axiosInstance.post("/eventsub/subscriptions", params);
    return CreateEventSubSubscriptionResponseSchema.parse(response.data);
}
