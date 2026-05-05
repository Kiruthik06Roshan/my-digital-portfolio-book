import React, { useEffect, useState } from 'react';

const navigationItems = [
  { label: 'Cover', href: '#cover' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Project 1', href: '#project-kumbhyatra' },
  { label: 'Project 2', href: '#project-gramibot' },
  { label: 'Project 3', href: '#project-tamil-next-word' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Technical Profile', href: '#technical-profile' },
  { label: 'Contact', href: '#contact' },
];

export default function Sidebar() {
  const [activeId, setActiveId] = useState('cover');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);

        if (visibleEntry?.target?.id) {
          setActiveId(visibleEntry.target.id);
        }
      },
      {
        threshold: 0.4,
        rootMargin: '-20% 0px -55% 0px',
      }
    );

    navigationItems.forEach((item) => {
      const target = document.querySelector(item.href);
      if (target) {
        observer.observe(target);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside className="fixed top-0 left-0 h-full w-56 bg-white border-r border-gray-100">
      <div className="h-full px-4 py-6 flex flex-col">
        <div className="mb-8">
          <p className="text-sm font-semibold text-gray-900">Portfolio</p>
          <p className="text-xs text-gray-500 mt-1">Navigation</p>
        </div>

        <nav aria-label="Portfolio sections" className="flex-1">
          <ul className="space-y-3">
            {navigationItems.map((item) => {
              const isActive = activeId === item.href.slice(1);

              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`block text-sm ${
                      isActive ? 'text-gray-900 font-medium' : 'text-gray-500'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}