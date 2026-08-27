import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ page, totalPages, onChange }) {
  return (
    <div className="flex items-center justify-between border-t border-ink/10 pt-5">
      <span className="text-sm text-ink/50">
        Page {page} of {totalPages}
      </span>
      <div className="flex gap-2">
        <button
          className="icon-button"
          disabled={page === 1}
          onClick={() => onChange(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          className="icon-button"
          disabled={page === totalPages}
          onClick={() => onChange(page + 1)}
          aria-label="Next page"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
