import { redirect } from "react-router";
import { authenticator } from "../../services/auth.server";

import type { Route } from "./+types/auth0";

export const loader = () => redirect("/login");

export const action = ({ request }: Route.ActionArgs) => {
    return authenticator.authenticate("auth0", request);
};
