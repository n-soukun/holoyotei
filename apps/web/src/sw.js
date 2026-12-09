import he from "he";
import { Dexie } from "dexie";
import { clientsClaim } from "workbox-core";
import { precacheAndRoute } from "workbox-precaching";

precacheAndRoute(self.__WB_MANIFEST);

// 自動更新
self.skipWaiting();
clientsClaim();

////////////////////////////////////////
// 型定義                              //
////////////////////////////////////////

/**
 * NotificationData
 * @typedef {Object} NotificationData
 * @property {string} id - 通知ID（サーバーで生成するUUID）
 * @property {string} title - 通知タイトル
 * @property {string} body - 通知本文
 * @property {string} icon - 通知アイコン
 * @property {string} url - 通知クリック時の遷移先URL
 * @property {number} timestamp - 通知のタイムスタンプ
 */

/**
 * Parse Unkwon Data to NotificationData
 * @param {unknown} data
 * @returns {NotificationData}
 * @throws {Error}
 */
function parseNotificationData(data) {
    if (typeof data.id !== "string") {
        throw new Error("id は文字列である必要があります");
    }
    if (typeof data.title !== "string") {
        throw new Error("title は文字列である必要があります");
    }
    if (typeof data.body !== "string") {
        throw new Error("body は文字列である必要があります");
    }
    if (typeof data.icon !== "string") {
        throw new Error("icon は文字列である必要があります");
    }
    if (typeof data.url !== "string") {
        throw new Error("url は文字列である必要があります");
    }
    if (typeof data.timestamp !== "number") {
        throw new Error("timestamp は数値である必要があります");
    }
    return data;
}

////////////////////////////////////////
// IndexdDB                           //
////////////////////////////////////////

const db = new Dexie("Holoyotei");

// Declare tables, IDs and indexes
db.version(2).stores({
    notifications: "id, title, body, icon, url, click, read, timestamp",
});

class NotificationModel {
    /**
     * IndexedDB に通知を保存します
     * @param {NotificationData} data - 通知データ
     * @returns {Promise<void>}
     */
    static async put(data) {
        const notificationData = {
            id: data.id,
            title: data.title,
            body: data.body,
            icon: data.icon,
            url: data.url,
            timestamp: data.timestamp ?? Date.now(),
            click: data.click ?? false,
            read: data.read ?? false,
        };

        await db.notifications.put(notificationData);

        // データが10件を超えたら古いものから削除
        await NotificationModel.deleteOldItems();
    }

    /**
     * IndexedDB の通知を更新します
     * @param {string} id
     * @param {boolean} value
     * @returns {Promise<void>}
     */
    static async setRead(id, value = true) {
        await db.notifications.update(id, { read: value, click: value });
    }

    static async deleteOldItems() {
        // データが10件を超えたら古いものから削除
        const count = await db.notifications.count();
        if (count > 10) {
            // 10件を超えた分を削除
            const toDelete = await db.notifications
                .orderBy("timestamp")
                .limit(count - 10)
                .toArray();
            const idsToDelete = toDelete.map((item) => item.id);
            await db.notifications.bulkDelete(idsToDelete);
        }
    }

    /**
     * @param {string} id
     * @param {string} title
     * @param {string} body
     * @param {string} icon
     * @param {string} url
     * @param {number} timestamp
     * @param {boolean} click
     * @param {boolean} read
     */
    constructor(id, title, body, icon, url, timestamp, click, read) {
        this.id = id;
        this.title = title;
        this.body = body;
        this.icon = icon;
        this.url = url;
        this.timestamp = timestamp;
        this.click = click;
        this.read = read;
    }
}

////////////////////////////////////////
// ユーティリティー関数                 //
////////////////////////////////////////

/**
 * HTML特殊文字をデコード
 * @param {string} html - 例：`hoge&#x2F;fuga`
 * @returns {string} 例：`hoge/fuga`
 */
function decodeHTML(html) {
    return he.decode(html);
}

////////////////////////////////////////
// Service Worker 実装                //
////////////////////////////////////////

self.addEventListener("install", () => {
    console.log("Service Worker インストール完了");
    self.skipWaiting(); // すぐにアクティブ化
});

self.addEventListener("activate", (event) => {
    console.log("Service Worker アクティブ化");
    event.waitUntil(self.registration.navigationPreload.enable());

    // 古い通知の削除
    NotificationModel.deleteOldItems().catch((error) => {
        console.error("古い通知の削除に失敗しました:", error);
    });
});

// ページの移動だけ、ナビゲーションプリロードの応答を使う。
// それ以外（事前キャッシュしたファイルなど）は workbox の処理に任せる
// （同じリクエストに respondWith を 2 回呼ぶとエラーになる）
self.addEventListener("fetch", (event) => {
    if (event.request.mode !== "navigate") return;
    event.respondWith(
        (async () => {
            const preloadResponse = await event.preloadResponse;
            if (preloadResponse) return preloadResponse;
            return fetch(event.request);
        })()
    );
});

// 通知の受信
self.addEventListener("push", async (event) => {
    if (!event.data) return;

    event.waitUntil(
        (async () => {
            try {
                const data = parseNotificationData(event.data.json());

                // 通知の表示（表示し終える前に処理を終えると、ブラウザが代わりの通知を出すことがある）
                await self.registration.showNotification(decodeHTML(data.title), {
                    body: decodeHTML(data.body),
                    icon: data.icon,
                    timestamp: data.timestamp,
                    data: data,
                });

                // IndexedDB に保存
                await NotificationModel.put(data);
            } catch (error) {
                console.error("Push notification failed:", error);
            }
        })()
    );
});

// 通知クリック時の処理
self.addEventListener("notificationclick", (event) => {
    event.waitUntil(
        (async () => {
            try {
                event.notification.close();

                const data = parseNotificationData(event.notification.data);
                await Promise.all([NotificationModel.setRead(data.id), self.clients.openWindow(data.url)]);
            } catch (error) {
                console.error("Notification click handling failed:", error);
            }
        })()
    );
});
