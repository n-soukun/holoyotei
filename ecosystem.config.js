module.exports = {
    apps: [
        {
            name: "holoyotei-worker",
            script: "./apps/worker/dist/index.js",
        },
        {
            name: "holoyotei-web",
            script: "./apps/web/server.js",
        },
    ],
};
