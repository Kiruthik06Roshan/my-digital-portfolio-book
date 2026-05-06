import React from 'react';

export default function PageTitle({ title, subtitle, variant = 'strip' }) {
  if (variant === 'toc') {
    return (
      <header className="space-y-2 text-center">
        <h1 className="text-[14px] font-semibold tracking-wide text-gray-800 uppercase">{title}</h1>
        {subtitle ? <p className="text-gray-700 leading-[1.5]">{subtitle}</p> : null}
      </header>
    );
  }

  return (
    <header className="flex h-12 w-full items-center px-4 text-white" style={{transition: 'none', cursor: 'default', pointerEvents: 'none', backgroundColor: '#7EAE8D', borderColor: '#7EAE8D'}}>
      <h1 className="text-[14px] font-semibold tracking-wide uppercase" style={{color: 'white', pointerEvents: 'auto'}}>{title}</h1>
      {subtitle ? <p className="mt-1 text-xs text-white/90" style={{color: 'rgba(255,255,255,0.9)', pointerEvents: 'auto'}}>{subtitle}</p> : null}
    </header>
  );
}