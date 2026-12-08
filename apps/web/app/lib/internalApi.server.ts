import { createInternalApiClient } from "@holoyotei/worker/internal-api";
import { env } from "~/config/env";
import { getErrorResponse } from "~/utils/errorResponses";

const clientOptions = { baseUrl: env.INTERNAL_API_URL, internalToken: env.INTERNAL_API_TOKEN };

/** worker の内部APIのクライアント（ユーザーなし）。公開データの取得に使う */
export const internalApi = createInternalApiClient(clientOptions);

/** ログイン中のユーザーとして内部APIを呼ぶクライアント。`/me` 以下はこれで呼ぶ */
export function internalApiAs(accessToken: string | null | undefined) {
    return accessToken ? createInternalApiClient({ ...clientOptions, accessToken }) : internalApi;
}

/**
 * 内部APIの失敗レスポンスを、web がクライアントに返すエラーレスポンスに変換する。
 * 400 / 401 / 403 / 404 はそのまま、それ以外は 500 にする。
 */
export function toErrorResponse(res: { status: number; url: string }): Response {
    if (res.status === 400 || res.status === 401 || res.status === 403 || res.status === 404) {
        return getErrorResponse(res.status);
    }
    console.error(`Internal API request failed: ${res.status} ${res.url}`);
    return getErrorResponse(500);
}
