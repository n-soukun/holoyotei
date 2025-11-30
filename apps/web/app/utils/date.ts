export function getOneWeekRangeDates(start: Date = new Date()): { start: Date; end: Date } {
    // 開始日の00:00の日時を取得
    start.setHours(0, 0, 0, 0);

    // 1週間後の23:59:59の日時を取得
    const oneWeekLater = new Date();
    oneWeekLater.setDate(start.getDate() + 6);
    oneWeekLater.setHours(23, 59, 59, 999);
    return { start: start, end: oneWeekLater };
}
