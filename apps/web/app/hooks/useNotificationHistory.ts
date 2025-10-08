import { useEffect, useState } from "react";
import { Dexie, Table } from "dexie";

const DB_NAME = "Holoyotei";
const DB_VERSION = 2;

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

export const useNotificationHistory = () => {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const db = new HoloyoteiDB();

  const fetchNotifications = async () => {
    if (!db) return;
    const notifications: NotificationData[] = await db.notifications
      .orderBy("timestamp")
      .reverse()
      .limit(10)
      .toArray();
    setNotifications(notifications);
  };

  useEffect(() => {
    db.on("ready", fetchNotifications);

    const timerId = setInterval(() => {
      fetchNotifications();
    }, 5_000);

    return () => {
      clearInterval(timerId);
    };
  });

  const setReadAll = async () => {
    if (!db) return;
    // すべての通知を既読にする
    const notifications = await db.notifications.toArray();
    const updatedNotifications = notifications.map((n) => {
      n.read = true;
      return n;
    });
    await db.notifications.bulkPut(updatedNotifications);
    fetchNotifications();
  };

  const setClick = async (id: string) => {
    if (!db) return;
    // クリックした通知を更新
    const notification = await db.notifications.get(id);
    if (notification) {
      notification.click = true;
      await db.notifications.put(notification);
      fetchNotifications();
    }
  };

  return { notifications, setReadAll, setClick };
};
