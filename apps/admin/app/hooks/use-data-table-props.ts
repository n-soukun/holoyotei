import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";
import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";

const DEFAULT_PAGE_SIZE = 10;
/** 内部APIの一覧で指定できる件数の上限 */
const MAX_PAGE_SIZE = 100;

const FILTER_PREFIX = "filter_";
const SORT_PREFIX = "sort_";

/** 正の整数でなければ既定値にする */
function parsePositiveInt(value: string | null, fallback: number, max = Infinity): number {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1) return fallback;
  return Math.min(n, max);
}

/**
 * 一覧画面の URL（page / pageSize / filter_* / sort_*）を、テーブルの状態にする。
 * 不正な値（数字でない・範囲外）は既定値に直す。
 */
function parseDataTableParams(searchParams: URLSearchParams) {
  const pagination: PaginationState = {
    pageIndex: parsePositiveInt(searchParams.get("page"), 1) - 1,
    pageSize: parsePositiveInt(searchParams.get("pageSize"), DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE),
  };

  const columnFilters: ColumnFiltersState = [];
  const sorting: SortingState = [];
  searchParams.forEach((value, key) => {
    if (key.startsWith(FILTER_PREFIX)) {
      columnFilters.push({ id: key.slice(FILTER_PREFIX.length), value });
    } else if (key.startsWith(SORT_PREFIX)) {
      sorting.push({ id: key.slice(SORT_PREFIX.length), desc: value === "desc" });
    }
  });

  return { pagination, columnFilters, sorting };
}

export function getDataTableParams(request: Request) {
  return parseDataTableParams(new URL(request.url).searchParams);
}

/** prefix で始まるパラメーターをすべて消す */
function deleteByPrefix(params: URLSearchParams, prefix: string) {
  for (const key of Array.from(params.keys())) {
    if (key.startsWith(prefix)) params.delete(key);
  }
}

export function useDataTableProps() {
  const [searchParams, setSearchParams] = useSearchParams();

  const { pagination, columnFilters, sorting } = useMemo(
    () => parseDataTableParams(searchParams),
    [searchParams]
  );

  /** 現在の URL をもとに書き換える（同じ描画の中で続けて呼んでも変更が失われない） */
  const update = useCallback(
    (mutate: (params: URLSearchParams) => void) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          mutate(next);
          return next;
        },
        { preventScrollReset: true }
      );
    },
    [setSearchParams]
  );

  const setPagination = useCallback(
    (newState: PaginationState) =>
      update((params) => {
        if (newState.pageIndex === 0) params.delete("page");
        else params.set("page", String(newState.pageIndex + 1));
        if (newState.pageSize === DEFAULT_PAGE_SIZE) params.delete("pageSize");
        else params.set("pageSize", String(newState.pageSize));
      }),
    [update]
  );

  // 絞り込み・並べ替えを変えたら 1 ページ目に戻す
  const setColumnFilters = useCallback(
    (newFilters: ColumnFiltersState) =>
      update((params) => {
        // 外された条件も URL から消すため、いったんすべて消してから入れ直す
        deleteByPrefix(params, FILTER_PREFIX);
        for (const filter of newFilters) {
          const value = String(filter.value ?? "");
          if (value !== "") params.set(FILTER_PREFIX + filter.id, value);
        }
        params.delete("page");
      }),
    [update]
  );

  const setSorting = useCallback(
    (newSorting: SortingState) =>
      update((params) => {
        deleteByPrefix(params, SORT_PREFIX);
        for (const sort of newSorting) {
          params.set(SORT_PREFIX + sort.id, sort.desc ? "desc" : "asc");
        }
        params.delete("page");
      }),
    [update]
  );

  return {
    pagination,
    setPagination,
    columnFilters,
    setColumnFilters,
    sorting,
    setSorting,
  };
}
