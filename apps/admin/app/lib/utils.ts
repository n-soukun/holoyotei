import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** 誕生日・デビュー日などの日付は、日本時間の 0 時として保存している */
const DATE_TIME_ZONE = "Asia/Tokyo";

/** 日時（ISO 形式の文字列）を日本時間の日付 YYYY-MM-DD にする。フォームの初期値に使う */
export function toDateInputValue(iso: string): string {
  // sv-SE の書式は YYYY-MM-DD になる
  return new Intl.DateTimeFormat("sv-SE", { timeZone: DATE_TIME_ZONE }).format(new Date(iso))
}

/** 日時（ISO 形式の文字列）を日本時間の日時として表示用にする（サーバーとブラウザで同じ表示になる） */
export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("ja-JP", { timeZone: DATE_TIME_ZONE })
}

/** 日時（ISO 形式の文字列）を日本時間の日付として表示用にする */
export function formatDate(iso: string, options: Intl.DateTimeFormatOptions = {}): string {
  return new Date(iso).toLocaleDateString("ja-JP", { timeZone: DATE_TIME_ZONE, ...options })
}
