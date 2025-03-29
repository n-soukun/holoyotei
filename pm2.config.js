export const name = "holoyotei-api";
export const script = "./src/index.ts";
export const interpreter = "bun";
export const env = {
    PATH: `${process.env.HOME}/.bun/bin:${process.env.PATH}`, // Add "~/.bun/bin/bun" to PATH
};
// 午前2時45分に再起動
export const cron_restart = "45 2 * * *";
