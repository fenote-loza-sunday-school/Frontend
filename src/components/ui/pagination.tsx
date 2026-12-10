"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";
import { IconButton } from "./icon-button";

export interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  className?: string;
}

/** 1-based pages, matching the API list contract ({ items, total, page, pageSize }). */
export function Pagination({ page, pageSize, total, onPageChange, className }: PaginationProps) {
  const t = useTranslations("ui.pagination");
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(total, page * pageSize);
  return (
    <nav
      aria-label={t("label")}
      className={cn("flex items-center justify-between gap-4", className)}
    >
      <p className="text-sm text-text-muted" aria-live="polite">
        {t("summary", { from, to, total })}
      </p>
      <div className="flex items-center gap-2">
        <IconButton
          icon="chevronLeft"
          label={t("previous")}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        />
        <span className="min-w-16 text-center text-sm font-bold text-heading">
          {page} / {pageCount}
        </span>
        <IconButton
          icon="chevronRight"
          label={t("next")}
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
        />
      </div>
    </nav>
  );
}
