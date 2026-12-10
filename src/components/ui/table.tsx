"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";
import { Icon } from "./icon";
import { Skeleton } from "./skeleton";

export type SortDirection = "asc" | "desc";
export interface SortState<K extends string = string> {
  key: K;
  direction: SortDirection;
}

export interface Column<T, K extends string = string> {
  key: K;
  header: string;
  cell: (row: T) => ReactNode;
  sortable?: boolean;
  align?: "start" | "end" | "center";
  className?: string;
}

export interface TableProps<T, K extends string = string> {
  caption: string;
  columns: Column<T, K>[];
  rows: T[];
  rowKey: (row: T) => string;
  sort?: SortState<K>;
  /** Sorting is server-side: the parent updates its query when this fires. */
  onSortChange?: (sort: SortState<K>) => void;
  loading?: boolean;
  empty?: ReactNode;
  className?: string;
}

const ALIGN = { start: "text-start", end: "text-end", center: "text-center" } as const;

/** Sortable table shell. Data, sorting and paging live in the feature's query. */
export function Table<T, K extends string = string>({
  caption,
  columns,
  rows,
  rowKey,
  sort,
  onSortChange,
  loading,
  empty,
  className,
}: TableProps<T, K>) {
  const t = useTranslations("ui");
  return (
    <div className={cn("overflow-x-auto rounded-lg border border-border bg-surface", className)}>
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-surface-muted">
          <tr>
            {columns.map((column) => {
              const active = sort?.key === column.key;
              const ariaSort = ariaSortFor(active, sort?.direction, column.sortable);
              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={ariaSort}
                  className={cn(
                    "px-4 py-3 font-semibold text-text-muted",
                    ALIGN[column.align ?? "start"],
                    column.className,
                  )}
                >
                  {column.sortable && onSortChange ? (
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 rounded-sm hover:text-text"
                      onClick={() =>
                        onSortChange({
                          key: column.key,
                          direction: active && sort?.direction === "asc" ? "desc" : "asc",
                        })
                      }
                      title={
                        active && sort?.direction === "asc"
                          ? t("sortDescending")
                          : t("sortAscending")
                      }
                    >
                      {column.header}
                      <Icon
                        name={
                          active ? (sort?.direction === "asc" ? "sortAsc" : "sortDesc") : "sort"
                        }
                        size={16}
                      />
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: 5 }, (_, i) => (
                <tr key={`skeleton-${i}`} className="border-t border-border">
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-3">
                      <Skeleton className="h-4 w-full" />
                    </td>
                  ))}
                </tr>
              ))
            : rows.map((row) => (
                <tr key={rowKey(row)} className="border-t border-border hover:bg-surface-muted">
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn("px-4 py-3", ALIGN[column.align ?? "start"], column.className)}
                    >
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              ))}
        </tbody>
      </table>
      {!loading && rows.length === 0 && empty ? <div className="p-4">{empty}</div> : null}
    </div>
  );
}

/** Maps the table's sort state to the WAI-ARIA `aria-sort` value (not user-facing copy). */
function ariaSortFor(
  active: boolean,
  direction: "asc" | "desc" | undefined,
  sortable: boolean | undefined,
) {
  if (active) return direction === "asc" ? "ascending" : "descending";
  return sortable ? "none" : undefined;
}
