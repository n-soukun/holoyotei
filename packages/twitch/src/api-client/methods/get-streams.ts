import z from "zod";
import { twitchAPIClient } from "../axiosInstance.js";

export interface GetStreamsParams {
    user_id?: string[];
    user_login?: string[];
    game_id?: string[];
    type?: "all" | "live";
    language?: string[];
    first?: number;
    before?: string;
    after?: string;
}

export const GetStreamsResponseSchema = z.object({
    data: z.array(
        z.object({
            id: z.string(),
            user_id: z.string(),
            user_login: z.string(),
            user_name: z.string(),
            game_id: z.string(),
            game_name: z.string(),
            type: z.string(),
            title: z.string(),
            tags: z.array(z.string()),
            viewer_count: z.number(),
            started_at: z.string(),
            language: z.string(),
            thumbnail_url: z.string(),
            tag_ids: z.array(z.string()),
            is_mature: z.boolean(),
        })
    ),
    pagination: z.object({
        cursor: z.string().optional(),
    }),
});
export type GetStreamsResponse = z.infer<typeof GetStreamsResponseSchema>;

export async function getStreams(
    params: GetStreamsParams,
    axiosInstance = twitchAPIClient
): Promise<GetStreamsResponse> {
    const response = await axiosInstance.get("/streams", {
        params,
    });
    return GetStreamsResponseSchema.parse(response.data);
}
