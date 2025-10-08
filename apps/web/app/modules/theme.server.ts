import { createThemeSessionResolver as createRemixThemeSessionResolver } from "remix-themes";

import { sessionStorage } from "./sessions.server";

export function createThemeSessionResolver() {
    return createRemixThemeSessionResolver(sessionStorage);
}
