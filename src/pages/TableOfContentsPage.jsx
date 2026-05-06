import React from 'react';
import Layout from '../components/Layout';

const tocItems = [
  ['01', 'About Me', '04'],
  ['02', 'Skills', '05'],
  ['03', 'Experience', '07'],
  ['04', 'Project — Kumbhyatra', '08'],
  ['05', 'Project — GramiBot', '09'],
  ['06', 'Project — Tamil Next Word Prediction', '10'],
  ['07', 'Achievements', '12'],
  ['08', 'Certifications', '13'],
  ['09', 'Technical Profile', '14'],
  ['10', 'Contact', '15'],
];

export default function TableOfContentsPage() {
  return (
    <Layout>
      <div className="flex h-full flex-col gap-4">
        <header className="text-center">
          <h1 className="text-[14px] font-semibold tracking-wide text-gray-800 uppercase">TABLE OF CONTENTS</h1>
        </header>

        <div className="space-y-3">
          {tocItems.map(([number, label, pageNumber]) => (
            <div key={label} className="flex h-10 items-stretch gap-0" style={{transition: 'none'}}>
              <div className="flex h-full w-[50px] items-center justify-center border border-gray-300 bg-gray-100 text-[14px] font-normal text-gray-700" style={{transition: 'none'}}>
                {number}
              </div>
              <div className="flex h-full flex-1 items-center px-4 text-[14px] font-semibold uppercase tracking-wide text-white" style={{transition: 'none', cursor: 'default', backgroundColor: '#7EAE8D', color: 'white', borderTop: '1px solid #7EAE8D', borderBottom: '1px solid #7EAE8D', pointerEvents: 'none'}}>
                {label}
              </div>
              <div className="flex h-full w-[50px] items-center justify-end border border-gray-300 bg-gray-100 pr-3 text-[14px] font-normal text-gray-700" style={{transition: 'none'}}>
                {pageNumber}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}