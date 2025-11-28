module.exports = {
    apps: [
        {
            name: "holoyotei-worker",
            script: "./dist/index.js",
            cwd: "./apps/worker",
        },
        {
            name: "holoyotei-web",
            script: "./server.js",
            cwd: "./apps/web",
        },
        {
            name: "holoyotei-admin",
            script: "./server.js",
            cwd: "./apps/admin",
        },
        {
            name: "holoyotei-api",
            script: "./dist/index.js",
            cwd: "./apps/api",
        },
    ],
};
