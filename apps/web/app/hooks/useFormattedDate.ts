import { TFunction } from "i18next";
import { useTranslation } from "react-i18next";

export function getFormattedDate(
  date: Date,
  type: "full" | "short" | "relative",
  t: TFunction<"translation", undefined>
) {
  const ampm = date.getHours() < 12 ? "AM" : "PM";
  const hour12 = date.getHours() % 12 || 12;

  const zero = (num: number) => String(num).padStart(2, "0");
  if (type === "full") {
    return t("time.full_date", {
      year: date.getFullYear().toString().substr(-2),
      fullyear: date.getFullYear(),
      month: date.getMonth() + 1,
      z_month: zero(date.getMonth() + 1),
      date: date.getDate(),
      z_date: zero(date.getDate()),
      hour_12: hour12,
      hour_24: date.getHours(),
      minute: zero(date.getMinutes()),
      am_pm: ampm,
    });
  } else if (type === "short") {
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    const isTomorrow =
      date.toDateString() === new Date(now.getTime() + 86400000).toDateString();
    const isYesterday =
      date.toDateString() === new Date(now.getTime() - 86400000).toDateString();

    let day = "";
    if (isToday) {
      day = t("time.today");
    } else if (isTomorrow) {
      day = t("time.tomorrow");
    } else if (isYesterday) {
      day = t("time.yesterday");
    } else {
      const daysOfWeek = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
      day = t(`time.weekdays.${daysOfWeek[date.getDay()]}`);
    }

    return t("time.relational", {
      day: day,
      hour_12: hour12,
      hour_24: date.getHours(),
      minute: zero(date.getMinutes()),
      am_pm: ampm,
    });
  } else if (type === "relative") {
    const now = new Date();
    const isFuture = now.getTime() < date.getTime();
    const diff = Math.abs(now.getTime() - date.getTime());
    if (diff < 60 * 1000) {
      // 1分未満
      return isFuture
        ? t("time.n_after", {
            value: t("time.less_than"),
          })
        : t("time.n_before", {
            value: t("time.less_than"),
          });
    } else if (diff < 60 * 60 * 1000) {
      // ◯分前
      const min = Math.floor(diff / 60000);
      return isFuture
        ? t("time.n_after", { value: t("time.miniutes", { value: min }) })
        : t("time.n_before", {
            value: t("time.miniutes", { value: min }),
          });
    } else if (diff < 24 * 60 * 60 * 1000) {
      // ◯時間前
      const hour = Math.floor(diff / 3600000);
      return isFuture
        ? t("time.n_after", { value: t("time.hours", { value: hour }) })
        : t("time.n_before", { value: t("time.hours", { value: hour }) });
    } else {
      // ◯日前
      const day = Math.floor(diff / 86400000);
      return isFuture
        ? t("time.n_after", { value: t("time.days", { value: day }) })
        : t("time.n_before", { value: t("time.days", { value: day }) });
    }
  }
  return null;
}

export function useFormattedDate() {
  const { t } = useTranslation();

  return (date: Date, type: "full" | "short" | "relative") =>
    getFormattedDate(date, type, t);
}
