import axios, { AxiosHeaders } from "axios";
import { getTwitchAppAccessToken, type TwitchAppAccessTokenResponse } from "./token.js";
import env from "../env.js";

const TwitchAPIBaseURL = "https://api.twitch.tv/helix";

let access_token: TwitchAppAccessTokenResponse | null = null;

export const twitchAPIClient = axios.create({
    baseURL: TwitchAPIBaseURL,
    headers: {
        "Client-ID": env.TWITCH_CLIENT_ID,
        Authorization: `Bearer ${access_token}`,
    },
});

// リクエストインターセプターでアクセストークンを設定・更新
twitchAPIClient.interceptors.request.use(async (config) => {
    if (!access_token) {
        const token = await getTwitchAppAccessToken();
        access_token = {
            access_token: token,
            expires_in: 0,
            token_type: "bearer",
        };

        // headers を AxiosHeaders に変換（既に AxiosHeaders ならそのまま）
        if (!(config.headers instanceof AxiosHeaders)) {
            config.headers = new AxiosHeaders(config.headers as Record<string, any>);
        }

        (config.headers as AxiosHeaders).set("Authorization", `Bearer ${access_token.access_token}`);

        return config;
    }
    return config;
});

// レスポンスインターセプターでトークンの有効期限切れを検出・再取得
twitchAPIClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response && error.response.status === 401) {
            // トークンが無効な場合、再取得してリクエストを再試行
            const token = await getTwitchAppAccessToken();
            access_token = {
                access_token: token,
                expires_in: 0,
                token_type: "bearer",
            };
            error.config.headers["Authorization"] = `Bearer ${access_token.access_token}`;
            return twitchAPIClient.request(error.config);
        }
        return Promise.reject(error);
    }
);
