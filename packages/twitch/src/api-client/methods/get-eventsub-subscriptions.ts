import z from "zod";
import { twitchAPIClient } from "../axiosInstance.js";

export interface GetEventSubSubscriptionsParams {
    status?: string[];
    type?: string[];
    user_id?: string;
    subscription_id?: string;
    after?: string;
}

export const GetEventSubSubscriptionsResponseSchema = z.object({
    data: z.array(
        z.object({
            id: z.string(),
            status: z.string(),
            type: z.string(),
            version: z.string(),
            condition: z.record(z.any(), z.any()),
            created_at: z.string(),
            transport: z.object({
                method: z.enum(["webhook", "websocket"]),
                callback: z.string().optional(),
                session_id: z.string().optional(),
                connected_at: z.string().optional(),
                disconnected_at: z.string().optional(),
            }),
            cost: z.number().optional(),
        })
    ),
    total: z.number(),
    total_cost: z.number(),
    max_total_cost: z.number(),
    pagination: z.object({
        cursor: z.string().optional(),
    }),
});

export type GetEventSubSubscriptionsResponse = z.infer<typeof GetEventSubSubscriptionsResponseSchema>;

export async function getEventSubSubscriptions(
    params?: GetEventSubSubscriptionsParams,
    axiosInstance = twitchAPIClient
): Promise<GetEventSubSubscriptionsResponse> {
    const response = await axiosInstance.get("/eventsub/subscriptions", {
        params,
    });
    return GetEventSubSubscriptionsResponseSchema.parse(response.data);
}
