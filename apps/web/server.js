import "dotenv/config";
import { createRequestHandler } from "@react-router/express";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { randomBytes } from "crypto";

// notice that the result of `remix vite:build` is "just a module"
import * as build from "./build/server/index.js";
import { RouterContextProvider } from "react-router";

const IS_PRODUCTION = process.env.NODE_ENV === "production";

const app = express();

app.use((req, res, next) => {
    // 画像やJSファイルなどの静的リソースのログはノイズになるので除外
    if (req.url.match(/\.(js|css|png|jpg|ico|map)$/)) {
        return next();
    }

    // 元の res.write と res.end を保存
    const originalWrite = res.write;
    const originalEnd = res.end;
    const chunks = [];

    // ボディの書き込みをフックしてデータを盗み見る
    res.write = function (chunk) {
        if (chunk) chunks.push(Buffer.from(chunk));
        return originalWrite.apply(res, arguments);
    };

    res.end = function (chunk) {
        if (chunk) chunks.push(Buffer.from(chunk));

        // レスポンス完了時にログ出力
        const body = Buffer.concat(chunks).toString("utf8");

        // React Routerのデータ通信っぽいリクエストだけログに出す
        // (Content-Typeがstream系、またはURLに _data 等が含まれる場合など)
        // ここでは念のため、怪しい動きのときは全て出すようにしています
        console.log(`\n=== [DEBUG] Request: ${req.method} ${req.url} ===`);
        console.log(`Status: ${res.statusCode}`);
        console.log(`Content-Type: ${res.getHeader("Content-Type")}`);

        // ボディの先頭200文字だけ表示（HTMLが返ってきていればここで判別可能）
        console.log(`Body Preview: ${body.substring(0, 200).replace(/\n/g, " ")}...`);
        console.log(`==================================================\n`);

        originalEnd.apply(res, arguments);
    };

    next();
});

app.use((req, res, next) => {
    //nonceをランダムで作成
    res.locals.nonce = randomBytes(16).toString("hex");
    next();
});

const yt3 = "https://yt3.ggpht.com"; // YouTube Channel Icons
const ytimg = "https://i.ytimg.com"; // YouTube Thumbnail Images
const lh3 = "https://lh3.googleusercontent.com"; // Google Profile Images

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
                    "https://www.youtube.com",
                ],
                imgSrc: ["'self'", "data:", lh3, yt3, ytimg, "https:"],
                styleSrc: ["'self'", "'unsafe-inline'", (req, res) => `'nonce-${res.locals.nonce}'`, "https:"],
                frameSrc: ["'self'", "https://www.youtube.com", "https://player.twitch.tv/", "/ads"],
                connectSrc: ["'self'", "https://www.youtube.com"],

                // 開発時はHTTPでも動作させる
                upgradeInsecureRequests: IS_PRODUCTION ? [] : null,
            },

            // 開発時はHTTPでも動作させる
            hsts: IS_PRODUCTION ? true : false,
        },
        referrerPolicy: {
            policy: "strict-origin-when-cross-origin",
        },
    })
);

// public/staticを他ドメインから読み込めるように設定
app.use(
    "/static",
    // ヘッダーを上書きして他ドメインから読み込めるように
    (req, res, next) => {
        res.removeHeader("Cross-Origin-Resource-Policy");
        res.removeHeader("Cross-Origin-Embedder-Policy");
        res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
        next();
    }
);
app.use("/static", cors());

// サービスワーカーファイルにはCSPを適用しない
app.use("/sw.js", (req, res, next) => {
    res.removeHeader("Content-Security-Policy");
    next();
});

app.use((req, res, next) => {
    // Permissions-Policy ヘッダーを設定
    res.setHeader(
        "Permissions-Policy",
        "geolocation=(self), camera=(), microphone=(), fullscreen=(self), payment=(), autoplay=(), picture-in-picture=()"
    );

    // キャッシュ無効化とストリーミング設定
    res.setHeader("X-Accel-Buffering", "no");
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate, no-transform");
    next();
});

app.use(
    "/ads",
    helmet({
        contentSecurityPolicy: {
            useDefaults: false,
            directives: {
                "default-src": ["*"],
                "script-src": ["*", "'unsafe-inline'", "'unsafe-eval'", "data:", "blob:"],
                "img-src": ["*", "data:"],
                "style-src": ["*", "'unsafe-inline'"],
                "frame-src": ["*"],
                "frame-ancestors": ["*"],
            },
        },
    })
);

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
