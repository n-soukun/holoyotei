import { type LoaderFunctionArgs } from "@remix-run/node";
import { authenticator } from "../modules/auth.server";

export const loader = ({ request }: LoaderFunctionArgs) => {
    try {
        return authenticator.authenticate("auth0", request, {
            successRedirect: "/",
            failureRedirect: "/login?error=auth0",
            throwOnError: true,
        });
    } catch (error) {
        if (error instanceof Response) throw error;
        if (error instanceof Error) {
            console.error(error.message);
        }

        throw error;
    }
};
