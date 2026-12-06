import Link from "next/link";
import type { PageInfo } from "@/lib/api";

interface PaginationProps {
  basePath: string;
  info: PageInfo;
  page: number;
  name: string;
}

export function pageHref(basePath: string, page: number, name: string): string {
  const params = new URLSearchParams();
  if (name) params.set("name", name);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

const linkClass = "rounded-md border border-line px-4 py-2 text-sm hover:border-portal hover:text-portal";

export function Pagination({ basePath, info, page, name }: PaginationProps) {
  if (info.pages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-8 flex items-center justify-between gap-4">
      {info.prev ? (
        <Link href={pageHref(basePath, info.prev, name)} className={linkClass} rel="prev">
          Previous
        </Link>
      ) : (
        <span />
      )}
      <p className="text-sm text-muted">
        Page {page} of {info.pages}
      </p>
      {info.next ? (
        <Link href={pageHref(basePath, info.next, name)} className={linkClass} rel="next">
          Next
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
