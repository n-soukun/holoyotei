import { getDataTableParams } from "~/hooks/use-data-table-props";

/**
 * 一覧画面の URL（page / pageSize / filter_* / sort_*）を、内部APIの一覧のクエリに変換する。
 * 空のフィルターは送らない。並べ替えは `-status,scheduledStartTime` の形にする。
 */
export function getListQuery(request: Request) {
  const { pagination, columnFilters, sorting } = getDataTableParams(request);

  const filters: Record<string, string> = {};
  for (const filter of columnFilters) {
    const value = String(filter.value ?? "").trim();
    if (value !== "") filters[filter.id] = value;
  }
  const sort = sorting.map((s) => (s.desc ? "-" : "") + s.id).join(",");

  return {
    page: String(pagination.pageIndex + 1),
    pageSize: String(pagination.pageSize),
    filters,
    ...(sort ? { sort } : {}),
  };
}
