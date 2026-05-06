import React, { forwardRef } from 'react';
import HTMLFlipBook from 'react-pageflip';

const FlipSheet = forwardRef(function FlipSheet({ children }, ref) {
  return (
    <div ref={ref} className="flex h-full w-full items-stretch justify-center">
      {children}
    </div>
  );
});

export default function Book({ pages }) {
  return (
    <div className="rulebook-shell min-h-screen px-4 py-4">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1040px] items-center justify-center">
        <div className="rulebook-frame w-full overflow-x-auto py-4">
          <div className="mx-auto w-full max-w-[980px]">
            <HTMLFlipBook
              width={900}
              height={740}
              size="stretch"
              minWidth={450}
              maxWidth={900}
              minHeight={700}
              maxHeight={760}
              showCover
              usePortrait={false}
              mobileScrollSupport
              showPageCorners={false}
              useMouseEvents
              disableFlipByClick={false}
              swipeDistance={34}
              drawShadow
              maxShadowOpacity={0.08}
              flippingTime={560}
              className="rulebook-flipbook mx-auto"
            >
              {pages.map((page, index) => (
                <FlipSheet key={index}>{page}</FlipSheet>
              ))}
            </HTMLFlipBook>
          </div>
        </div>
      </div>
    </div>
  );
}