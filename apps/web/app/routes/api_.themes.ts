import { ActionFunctionArgs } from "@remix-run/node";
import { createThemeAction } from "remix-themes";

import { createThemeSessionResolver } from "../modules/theme.server";

export const action = ({ context, ...args }: ActionFunctionArgs) => {
    const themeSessionResolver = createThemeSessionResolver();
    const superAction = createThemeAction(themeSessionResolver);
    return superAction({ context, ...args });
};
