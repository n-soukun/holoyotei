import { PubSubHubBub } from "@holoyotei/pubsubhubbub";
import env from "../env.js";

const isLocal = ["localhost", "127.0.0.1"].includes(env.API_HOST!);

export const pubsubhubbub: PubSubHubBub | null = !isLocal
    ? new PubSubHubBub({
          callbackUrl: "https://" + env.API_HOST + "/callback/pubsubhubbub",
          secret: env.PUBSUBHUBBUB_SECRET,
      })
    : null;
