export default (): void => {
    console.log("\nSetup test environment");

    process.env.TWITCH_CLIENT_ID = "test_client_id";
    console.log("TWITCH_CLIENT_ID:", process.env.TWITCH_CLIENT_ID);

    process.env.TWITCH_CLIENT_SECRET = "test_client_secret";
    console.log("TWITCH_CLIENT_SECRET:", process.env.TWITCH_CLIENT_SECRET);
    return;
};
