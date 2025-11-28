import z from "zod";
import axios from "axios";
import env from "../env.js";

const TwitchAppAccessTokenResponseSchema = z.object({
    access_token: z.string(),
    expires_in: z.number(),
    token_type: z.string(),
});

export type TwitchAppAccessTokenResponse = z.infer<typeof TwitchAppAccessTokenResponseSchema>;

export async function getTwitchAppAccessToken(): Promise<string> {
    const response = await axios.post("https://id.twitch.tv/oauth2/token", null, {
        params: {
            client_id: env.TWITCH_CLIENT_ID,
            client_secret: env.TWITCH_CLIENT_SECRET,
            grant_type: "client_credentials",
        },
    });
    const data = TwitchAppAccessTokenResponseSchema.parse(response.data);
    return data.access_token;
}
