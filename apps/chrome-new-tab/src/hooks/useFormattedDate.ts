export function getFormattedDate(date: Date, type: "full" | "short" | "relative") {
    const zero = (num: number) => String(num).padStart(2, "0");
    if (type === "full") {
        return (
            date.getFullYear() +
            "/" +
            zero(date.getMonth() + 1) +
            "/" +
            zero(date.getDate()) +
            " " +
            zero(date.getHours()) +
            ":" +
            zero(date.getMinutes())
        );
    } else if (type === "short") {
        const now = new Date();
        const isToday = date.toDateString() === now.toDateString();
        const isTomorrow = date.toDateString() === new Date(now.getTime() + 86400000).toDateString();
        const isYesterday = date.toDateString() === new Date(now.getTime() - 86400000).toDateString();

        let day = "";
        if (isToday) {
            day = "今日";
        } else if (isTomorrow) {
            day = "明日";
        } else if (isYesterday) {
            day = "昨日";
        } else {
            const daysOfWeek = ["日", "月", "火", "水", "木", "金", "土"];
            day = daysOfWeek[date.getDay()] + "曜日";
        }

        return `${day}${zero(date.getHours())}:${zero(date.getMinutes())}`;
    } else if (type === "relative") {
        const now = new Date();
        const isFuture = now.getTime() < date.getTime();
        const diff = Math.abs(now.getTime() - date.getTime());
        if (diff < 60 * 1000) {
            // 1分未満
            return isFuture ? "1分未満後" : "1分未満前";
        } else if (diff < 60 * 60 * 1000) {
            // ◯分前
            const min = Math.floor(diff / 60000);
            return isFuture ? min + "分後" : min + "分前";
        } else if (diff < 24 * 60 * 60 * 1000) {
            // ◯時間前
            const hour = Math.floor(diff / 3600000);
            return isFuture ? hour + "時間後" : hour + "時間前";
        } else {
            // ◯日前
            const day = Math.floor(diff / 86400000);
            return isFuture ? day + "日後" : day + "日前";
        }
    }
    return null;
}

export function useFormattedDate() {
    return (date: Date, type: "full" | "short" | "relative") => getFormattedDate(date, type);
}
