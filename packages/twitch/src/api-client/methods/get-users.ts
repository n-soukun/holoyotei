import z from "zod";
import { twitchAPIClient } from "../axiosInstance.js";

export interface GetUsersParams {
    id?: string[];
    login?: string[];
}

export const GetUsersResponseSchema = z.object({
    data: z.array(
        z.object({
            id: z.string(),
            login: z.string(),
            display_name: z.string(),
            type: z.string(),
            broadcaster_type: z.string(),
            description: z.string(),
            profile_image_url: z.string(),
            offline_image_url: z.string(),
            view_count: z.number(),
            email: z.string().optional(),
            created_at: z.string(),
        })
    ),
});
export type GetUsersResponse = z.infer<typeof GetUsersResponseSchema>;

export async function getUsers(params: GetUsersParams, axiosInstance = twitchAPIClient): Promise<GetUsersResponse> {
    const response = await axiosInstance.get("/users", {
        params,
    });
    return GetUsersResponseSchema.parse(response.data);
}
