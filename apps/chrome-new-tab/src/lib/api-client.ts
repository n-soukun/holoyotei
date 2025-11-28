import createClient from "openapi-fetch";

import type { paths } from "../generated/oas";

export const apiClient = createClient<paths>({
    baseUrl: `http://api.holoyotei.net/`,
});
