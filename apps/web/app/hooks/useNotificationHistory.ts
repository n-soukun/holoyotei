import { useCallback, useEffect, useState } from "react";
import { Dexie, Table } from "dexie";

const DB_NAME = "Holoyotei";
const DB_VERSION = 2;
const REFRESH_INTERVAL_MS = 5_000;

export interface NotificationData {
  id: string;
  title: string;
  body: string;
  icon: string;
  url: string;
  timestamp: number;
  click: boolean;
  read: boolean;
}

class HoloyoteiDB extends Dexie {
  notifications!: Table<NotificationData>;

  constructor() {
    super(DB_NAME);
    this.version(DB_VERSION).stores({
      notifications: "id, title, body, icon, url, click, read, timestamp",
    });
  }
}

// IndexedDB の接続はブラウザで 1 つだけ作って使い回す（描画のたびに作ると接続が増え続ける）
let db: HoloyoteiDB | undefined;
function getDB(): HoloyoteiDB {
  db ??= new HoloyoteiDB();
  return db;
}

export const useNotificationHistory = () => {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);

  const fetchNotifications = useCallback(async () => {
    try {
      const latest = await getDB().notifications.orderBy("timestamp").reverse().limit(10).toArray();
      setNotifications(latest);
    } catch (error) {
      console.error("通知の履歴を読み込めませんでした:", error);
    }
  }, []);

  // Service Worker が保存した通知を、一定間隔で読み込み直す
  useEffect(() => {
    fetchNotifications();
    const timerId = setInterval(fetchNotifications, REFRESH_INTERVAL_MS);
    return () => clearInterval(timerId);
  }, [fetchNotifications]);

  const setReadAll = async () => {
    // すべての通知を既読にする
    await getDB().notifications.toCollection().modify({ read: true });
    await fetchNotifications();
  };

  const setClick = async (id: string) => {
    // クリックした通知を更新
    await getDB().notifications.update(id, { click: true });
    await fetchNotifications();
  };

  return { notifications, setReadAll, setClick };
};
