import React from 'react';

export default function PageTitle({ title, subtitle, variant = 'strip' }) {
  if (variant === 'toc') {
    return (
      <header className="space-y-2 text-center">
        <h1 className="text-[14px] font-bold tracking-wide text-gray-900 uppercase">{title}</h1>
        {subtitle ? <p className="text-gray-600 leading-relaxed">{subtitle}</p> : null}
      </header>
    );
  }

  return (
    <header className="flex h-12 w-full items-center border border-[#3f6f52] bg-[#3f6f52] px-4 text-white">
      <h1 className="text-[14px] font-bold tracking-wide uppercase">{title}</h1>
      {subtitle ? <p className="mt-1 text-xs text-emerald-50">{subtitle}</p> : null}
    </header>
  );
}