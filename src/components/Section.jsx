import React from 'react';

export default function Section({ title, children, className = '' }) {
  return (
    <section className={`space-y-4 ${className}`}>
      {title ? (
        <div className="flex h-12 w-full items-center border border-[#3f6f52] bg-[#3f6f52] px-4 text-white">
          <h2 className="text-[14px] font-bold tracking-wide uppercase">{title}</h2>
        </div>
      ) : null}
      <div className="space-y-3 text-gray-700 leading-[1.5]">{children}</div>
    </section>
  );
}