import { Authenticator } from "remix-auth";
import { Auth0Strategy } from "remix-auth-auth0";
import { User } from "@holoyotei/db";
import { prisma } from "../lib/prisma";
import { sessionStorage } from "../modules/sessions.server";

if (
    !process.env.AUTH0_CALLBACK_URL ||
    !process.env.AUTH0_CLIENT_ID ||
    !process.env.AUTH0_CLIENT_SECRET ||
    !process.env.AUTH0_DOMAIN
) {
    throw new Error("Missing Auth0 environment variables");
}

const auth0Strategy = new Auth0Strategy(
    {
        callbackURL: process.env.AUTH0_CALLBACK_URL,
        clientID: process.env.AUTH0_CLIENT_ID,
        clientSecret: process.env.AUTH0_CLIENT_SECRET,
        domain: process.env.AUTH0_DOMAIN,
    },
    async ({ profile }) => {
        const user = await prisma.user.upsert({
            where: { email: profile.emails![0].value },
            create: {
                email: profile.emails![0].value,
                name: profile.displayName,
                icon: profile.photos?.length ? profile.photos[0].value : null,
            },
            update: {
                name: profile.displayName,
                icon: profile.photos?.length ? profile.photos[0].value : null,
            },
        });
        return user;
    }
);

export const authenticator = new Authenticator<User>(sessionStorage).use(auth0Strategy);
