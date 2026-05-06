import React from 'react';

export default function Layout({ children, id, className = '' }) {
  return (
    <article
      id={id}
      className={`book-page relative flex h-[740px] w-[450px] flex-col overflow-hidden border border-[#ddd] bg-white p-8 ${className}`}
    >
      {children}
    </article>
  );
}