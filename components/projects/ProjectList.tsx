"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Pagination } from "@/components/ui";

const ITEMS_PER_PAGE = 4;

export function ProjectList({ items }: Readonly<{ items: ReactNode[] }>) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(items.length / ITEMS_PER_PAGE);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;

  return (
    <>
      <div className="mt-10 grid min-h-[370px] auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2">
        {items.slice(start, start + ITEMS_PER_PAGE)}
      </div>
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </>
  );
}
