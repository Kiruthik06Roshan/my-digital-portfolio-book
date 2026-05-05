import React from 'react';

export default function BookLayout({
  leftPage,
  rightPage,
  onPrev,
  onNext,
  canPrev,
  canNext,
  spreadLabel,
}) {
  return (
    <div className="min-h-screen bg-[#f3f1e8] bg-[linear-gradient(to_right,rgba(229,231,235,0.85)_1px,transparent_1px),linear-gradient(to_bottom,rgba(229,231,235,0.85)_1px,transparent_1px)] bg-[size:40px_40px] px-4 py-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[980px] flex-col items-center justify-center gap-4">
        <div className="flex w-full items-center justify-between text-[14px] tracking-wide text-gray-500 uppercase">
          <span>Digital Book</span>
          <span>{spreadLabel}</span>
        </div>

        <div className="w-full overflow-x-auto pb-2">
          <div className="relative mx-auto flex w-max items-stretch gap-[14px]">
            <div className="translate-x-[4px]">{leftPage}</div>
            <div className="pointer-events-none absolute left-1/2 top-0 hidden h-[650px] w-[2px] -translate-x-1/2 bg-gray-300 md:block" />
            <div className="-translate-x-[4px]">{rightPage}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onPrev}
            disabled={!canPrev}
            className="border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Prev Page
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            className="border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next Page
          </button>
        </div>
      </div>
    </div>
  );
}