import { TwiCasClient } from "twicas-api";

import { env } from "~/config/env";

export const twicasClient = new TwiCasClient({
  clientId: env.TWICAS_CLIENT_ID,
  clientSecret: env.TWICAS_CLIENT_SECRET,
});
