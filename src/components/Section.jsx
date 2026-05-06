import React from 'react';

export default function Section({ title, children, className = '' }) {
  return (
    <section className={`space-y-3 ${className}`}>
      {title ? (
        <div className="flex h-12 w-full items-center px-4 text-white" style={{transition: 'none', cursor: 'default', backgroundColor: '#7EAE8D', borderColor: '#7EAE8D'}}>
          <h2 className="text-[14px] font-semibold tracking-wide uppercase" style={{color: 'white', pointerEvents: 'auto'}}>{title}</h2>
        </div>
      ) : null}
      <div className="space-y-2 text-gray-700 leading-[1.5]">{children}</div>
    </section>
  );
}