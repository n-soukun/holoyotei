import type {
  PaginationState,
  ColumnFilter,
  ColumnFiltersState,
  SortingState,
} from "@tanstack/react-table";
import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";

export function getDataTableParams(request: Request) {
  const searchParams = new URL(request.url).searchParams;

  const page = parseInt(searchParams.get("page") || "1", 10);
  const pageSize = parseInt(searchParams.get("pageSize") || "10", 10);

  const columnFilters: ColumnFiltersState = [];
  searchParams.forEach((value, key) => {
    if (key.startsWith("filter_")) {
      const columnId = key.replace("filter_", "");
      columnFilters.push({ id: columnId, value });
    }
  });

  const sorting: SortingState = [];
  searchParams.forEach((value, key) => {
    if (key.startsWith("sort_")) {
      const columnId = key.replace("sort_", "");
      sorting.push({ id: columnId, desc: value === "desc" });
    }
  });

  return {
    pagination: {
      pageIndex: page - 1,
      pageSize: pageSize,
    },
    columnFilters,
    sorting,
  };
}

export function useDataTableProps() {
  const [searchParams, setSearchParams] = useSearchParams();

  const pagination: PaginationState = useMemo(
    () => ({
      pageIndex: parseInt(searchParams.get("page") || "1", 10) - 1,
      pageSize: parseInt(searchParams.get("pageSize") || "10", 10),
    }),
    [searchParams]
  );

  const setPagination = useCallback(
    (newState: PaginationState) => {
      if (searchParams.get("page") !== null || newState.pageIndex !== 0) {
        searchParams.set("page", (newState.pageIndex + 1).toString());
      }
      if (searchParams.get("pageSize") !== null || newState.pageSize !== 10) {
        searchParams.set("pageSize", newState.pageSize.toString());
      }
      setSearchParams(searchParams, {
        preventScrollReset: true,
      });
    },
    [searchParams, setSearchParams]
  );

  const columnFilters = useMemo(() => {
    const filters: ColumnFilter[] = [];
    searchParams.forEach((value, key) => {
      if (key.startsWith("filter_")) {
        const columnId = key.replace("filter_", "");
        filters.push({ id: columnId, value });
      }
    });
    return filters;
  }, [searchParams]);

  const setColumnFilters = useCallback(
    (columnFilters: ColumnFiltersState) => {
      if (columnFilters.length === 0) {
        Array.from(searchParams.keys()).forEach((key) => {
          if (key.startsWith("filter_")) {
            searchParams.delete(key);
          }
        });
      } else {
        columnFilters.forEach((filter) => {
          searchParams.set(`filter_${filter.id}`, String(filter.value));
        });
      }
      setSearchParams(searchParams, {
        preventScrollReset: true,
      });
    },
    [searchParams, setSearchParams]
  );

  const sorting = useMemo(() => {
    const sorts: SortingState = [];
    searchParams.forEach((value, key) => {
      if (key.startsWith("sort_")) {
        const columnId = key.replace("sort_", "");
        sorts.push({ id: columnId, desc: value === "desc" });
      }
    });
    return sorts;
  }, [searchParams]);

  const setSorting = useCallback(
    (sorting: SortingState) => {
      // Remove existing sort params
      Array.from(searchParams.keys()).forEach((key) => {
        if (key.startsWith("sort_")) {
          searchParams.delete(key);
        }
      });

      // Add new sort params
      sorting.forEach((sort) => {
        searchParams.set(`sort_${sort.id}`, sort.desc ? "desc" : "asc");
      });
      setSearchParams(searchParams, {
        preventScrollReset: true,
      });
    },
    [searchParams, setSearchParams]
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
