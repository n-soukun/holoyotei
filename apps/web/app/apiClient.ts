import createClient from "openapi-fetch";

import type { paths } from "../generated/oas";

export function apiClient(endpoint: string, token: string) {
  return createClient<paths>({
    baseUrl: endpoint,
    headers: {
      Authorization: "Bearer " + token,
    },
  });
}
