"use client";

type Props = {
  hasMore: boolean;
  loading: boolean;
  onLoadMore: () => void;
};

export function LoadMoreSection({ hasMore, loading, onLoadMore }: Props) {
  if (!hasMore) return null;

  return (
    <div className="mt-14 flex justify-center">
      <button
        type="button"
        onClick={onLoadMore}
        disabled={loading}
        className="btn-gradient relative min-h-[52px] min-w-[220px] overflow-hidden rounded-full px-10 text-sm font-semibold shadow-lg transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] disabled:opacity-70"
      >
        <span className={loading ? "opacity-0" : "opacity-100"}>Load more</span>
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Loading
          </span>
        )}
      </button>
    </div>
  );
}
