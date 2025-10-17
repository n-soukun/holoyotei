import "dotenv/config";
import { createRequestHandler } from "@react-router/express";
import express from "express";
import helmet from "helmet";
import { randomBytes } from "crypto";

// notice that the result of `remix vite:build` is "just a module"
import * as build from "./build/server/index.js";
import { RouterContextProvider } from "react-router";

const app = express();

//nonceをランダムで作成
app.use((req, res, next) => {
    res.locals.nonce = randomBytes(16).toString("hex");
    next();
});

//contentSecurityPolicyに設定
app.use(
    helmet({
        frameguard: {
            action: "sameorigin",
        },
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                fontSrc: ["'self'", "https:", "data:"],
                scriptSrc: [
                    "'self'",
                    (req, res) => `'nonce-${res.locals.nonce}'`, // ここで nonce を記載
                    "'unsafe-inline'", // 広告タグはほぼ必須
                    "'unsafe-eval'", // 広告や外部ウィジェットが eval を使う場合あり
                    "https:",
                    "https://pb.shinobi.jp",
                ],
                imgSrc: [
                    "'self'",
                    "data:",
                    "https:", // 広告画像なども含め広めに許可
                ],
                styleSrc: [
                    "'self'",
                    "'unsafe-inline'", // 広告のインラインスタイル対応
                    "https:",
                ],
                frameSrc: ["'self'", "https:"],
                connectSrc: ["'self'", "https:"],
            },
        },
        referrerPolicy: {
            policy: "strict-origin-when-cross-origin",
        },
    })
);

// サービスワーカーファイルにはCSPを適用しない
app.use("/sw.js", (req, res, next) => {
    res.removeHeader("Content-Security-Policy");
    next();
});

app.use((req, res, next) => {
    res.setHeader(
        "Permissions-Policy",
        "geolocation=(self), camera=(), microphone=(), fullscreen=(self), payment=(), autoplay=(), picture-in-picture=()"
    );
    next();
});

app.use(express.static("build/client"));

//Reactに渡す
app.all(
    "*",
    createRequestHandler({
        build,
        getLoadContext: (req, res) => {
            //getLoadContextとして渡す
            const loadContext = { nonce: res.locals.nonce };
            const context = new RouterContextProvider();
            Object.assign(context, loadContext);
            return context;
        },
    })
);

const port = process.env.SERVER_PORT || 8787;
const host = process.env.SERVER_HOST || "http://localhost";

app.listen(port, () => {
    console.log("App listening on " + host + ":" + port);
});
