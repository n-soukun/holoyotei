import { env } from "@/env";
import axios, { AxiosHeaders } from "axios";

const headers = new AxiosHeaders();
headers.set("Authorization", `Bearer ${env.API_TOKEN}`);

// CF Accessで制限されたAPI用
if (env.CF_SERVICE_TOKEN_CLIENT_ID && env.CF_SERVICE_TOKEN_CLIENT_SECRET) {
    headers.set("CF-Access-Client-Id", env.CF_SERVICE_TOKEN_CLIENT_ID);
    headers.set("CF-Access-Client-Secret", env.CF_SERVICE_TOKEN_CLIENT_SECRET);
}

export const holoyoteiWebClient = axios.create({
    baseURL: env.HOLOYOTEI_WEB_URL,
    headers,
});
