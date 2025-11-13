import { createThemeSessionResolver } from "remix-themes";

import { sessionStorage } from "./sessions.server";

export const themeSessionResolver = createThemeSessionResolver(sessionStorage);
