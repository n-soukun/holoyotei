module.exports = {
    apps: [
        {
            name: "holoyotei-worker",
            script: "./apps/worker/dist/index.js",
            cwd: "./apps/worker",
        },
        {
            name: "holoyotei-web",
            script: "./apps/web/server.js",
            cwd: "./apps/web",
        },
    ],
};
