import webpush from "web-push";
import env from "../env.js";

webpush.setVapidDetails("mailto:holoyotei.project@gmail.com", env.VAPID_PUBLIC_KEY, env.VAPID_PRIVATE_KEY);

export default webpush;
