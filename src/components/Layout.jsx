import React from 'react';

export default function Layout({ children, id, className = '' }) {
  return (
    <article
      id={id}
      className={`book-page relative flex h-[650px] w-[450px] flex-col overflow-hidden border border-[#dddddd] bg-white p-10 ${className}`}
    >
      {children}
    </article>
  );
}