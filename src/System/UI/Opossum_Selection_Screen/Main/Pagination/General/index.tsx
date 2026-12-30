/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React from "react";

export interface PaginationGeneralProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  maxNumericButtons?: number;
}

/**
 * Calculates page numbers to display with a maximum limit (default 6 buttons)
 * to maintain clean desktop grid proportions.
 */
export const calculateVisiblePages = (
  currentPage: number,
  totalPages: number,
  maxButtons: number = 6
): number[] => {
  if (totalPages <= maxButtons) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const half = Math.floor(maxButtons / 2);
  let start = Math.max(1, currentPage - half);
  let end = start + maxButtons - 1;

  if (end > totalPages) {
    end = totalPages;
    start = Math.max(1, end - maxButtons + 1);
  }

  const pages: number[] = [];
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  return pages;
};

export const OpossumSelectionPaginationGeneral: React.FC<PaginationGeneralProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  maxNumericButtons = 6,
}) => {
  if (totalPages <= 1) return null;

  const visiblePages = calculateVisiblePages(currentPage, totalPages, maxNumericButtons);

  return (
    <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 mt-2 pt-3 border-t border-green-900/60 text-xs tabular-nums">
      {/* Mobile-Friendly Control Bar */}
      <div className="flex sm:hidden items-center justify-between w-full gap-2">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          aria-label="Previous Page"
          className="min-h-[44px] min-w-[76px] px-3 py-2 font-semibold border border-zinc-700 bg-black text-zinc-200 disabled:opacity-30 disabled:cursor-not-allowed hover:border-green-600 transition-colors cursor-pointer"
        >
          ‹ Prev
        </button>

        <span className="text-xs font-semibold text-green-300 px-2 tabular-nums">
          Page {currentPage} of {totalPages}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          aria-label="Next Page"
          className="min-h-[44px] min-w-[76px] px-3 py-2 font-semibold border border-zinc-700 bg-black text-zinc-200 disabled:opacity-30 disabled:cursor-not-allowed hover:border-green-600 transition-colors cursor-pointer"
        >
          Next ›
        </button>
      </div>

      {/* Desktop / Tablet View with max 6 numbered buttons */}
      <div className="hidden sm:flex items-center justify-between w-full gap-2">
        {/* Left: Previous Button */}
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          aria-label="Previous Page"
          className="min-h-[44px] px-4 py-2 font-semibold border border-zinc-700 bg-black hover:border-green-600 text-zinc-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
        >
          ‹ Previous
        </button>

        {/* Center: Numeric Page Buttons (Max 6) */}
        <div className="flex items-center gap-1" role="navigation" aria-label="Pagination">
          {visiblePages.map((pageNum) => {
            const isActive = pageNum === currentPage;
            return (
              <button
                type="button"
                key={pageNum}
                onClick={() => onPageChange(pageNum)}
                aria-current={isActive ? "page" : undefined}
                aria-label={`Go to page ${pageNum}`}
                className={`min-w-[44px] min-h-[44px] px-3 py-1.5 text-xs font-bold tabular-nums transition-colors border-b-2 cursor-pointer ${
                  isActive
                    ? "border-amber-400 text-amber-200 bg-amber-950/30"
                    : "border-transparent text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

        {/* Right: Next Button */}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          aria-label="Next Page"
          className="min-h-[44px] px-4 py-2 font-semibold border border-zinc-700 bg-black hover:border-green-600 text-zinc-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
        >
          Next ›
        </button>
      </div>
    </div>
  );
};
