import { env } from "~/config/env";
import { cache } from "~/lib/keyv";

export async function getManagementToken() {
    const cached = await cache.get("auth0_management_token");
    if (cached) return cached;

    const res = await fetch(`https://dev-tw1bg54oi57e8uw0.jp.auth0.com/oauth/token`, {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            grant_type: "client_credentials",
            client_id: env.AUTH0_CLIENT_ID,
            client_secret: env.AUTH0_CLIENT_SECRET,
            audience: env.AUTH0_MANAGEMENT_API + "/",
        }),
    });

    if (!res.ok) {
        console.error(res);
        throw new Error("Failed to get management token");
    }

    const data = await res.json();
    const token = data.access_token;

    // 有効期限をレスポンスのexpires_in秒数に基づいてキャッシュ
    await cache.set("auth0_management_token", token, data.expires_in * 1000 - 60_000);
    return token;
}
