const TWITCH_CLIENT_ID = process.env.TWITCH_CLIENT_ID;
const TWITCH_CLIENT_SECRET = process.env.TWITCH_CLIENT_SECRET;

// Validation
if (!TWITCH_CLIENT_ID) {
    throw new Error("TWITCH_CLIENT_ID is not set");
}
if (!TWITCH_CLIENT_SECRET) {
    throw new Error("TWITCH_CLIENT_SECRET is not set");
}
export default {
    TWITCH_CLIENT_ID,
    TWITCH_CLIENT_SECRET,
};
