/* eslint-disable no-undef */
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
  mode: "production",
  entry: "./service-worker/index.js",
  output: {
    filename: "sw.js",
    path: path.resolve(__dirname, "public"),
  },
};
