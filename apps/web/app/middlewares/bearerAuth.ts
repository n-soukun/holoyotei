import { env } from "../config/env";

export function bearerAuth(request: Request) {
    const auth = request.headers.get("Authorization");
    if (!auth) {
        return false;
    }

    const [type, token] = auth.split(" ");
    if (type !== "Bearer") {
        return false;
    }

    if (token !== env.API_TOKEN) {
        return false;
    }

    return true;
}
