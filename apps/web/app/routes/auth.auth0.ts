import { redirect } from "react-router";
import { authenticator } from "../modules/auth.server";

import type { Route } from "./+types/auth.auth0";

export const loader = () => redirect("/login");

export const action = ({ request }: Route.ActionArgs) => {
    return authenticator.authenticate("auth0", request);
};
