import { createInternalApiClient } from "@holoyotei/worker/internal-api";
import { env } from "~/config/env";
import { createErrorResponse } from "~/utils/errorResponses";

/** 管理者として内部APIの /admin 以下を呼ぶクライアント */
export function createAdminApi(accessToken: string) {
  return createInternalApiClient({
    baseUrl: env.INTERNAL_API_URL,
    internalToken: env.INTERNAL_API_TOKEN,
    accessToken,
  }).admin;
}
export type AdminApi = ReturnType<typeof createAdminApi>;

/**
 * 内部APIの失敗レスポンスを、admin が返すエラーレスポンスに変換する。
 * 400 / 401 / 403 / 404 はそのまま、それ以外は 500 にする。
 */
export function toErrorResponse(res: { status: number; url: string }): Response {
  if (
    res.status === 400 ||
    res.status === 401 ||
    res.status === 403 ||
    res.status === 404
  ) {
    return createErrorResponse(res.status);
  }
  console.error(`Internal API request failed: ${res.status} ${res.url}`);
  return createErrorResponse(500);
}

/**
 * 内部APIが返した理由付きのエラー（400 / 409 の message）を取り出す。
 * フォームの下に表示するのに使う。
 */
export async function readErrorMessage(res: Response): Promise<string> {
  try {
    const body = (await res.json()) as { message?: unknown };
    if (typeof body.message === "string") return body.message;
  } catch {
    // JSON でなければ既定の文言にする
  }
  return "保存に失敗しました。";
}
