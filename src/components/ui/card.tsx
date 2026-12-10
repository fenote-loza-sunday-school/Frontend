import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** gold 2px border — the "featured" card on the Figma home hub */
  featured?: boolean;
  padding?: "sm" | "md" | "lg";
  as?: "div" | "section" | "article";
}

const PADDING = { sm: "p-4", md: "p-5", lg: "p-6" } as const;

export function Card({
  featured,
  padding = "md",
  as: Tag = "div",
  className,
  ...props
}: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-lg bg-surface shadow-xs",
        featured ? "border-2 border-highlight-border" : "border border-border",
        PADDING[padding],
        className,
      )}
      {...props}
    />
  );
}
