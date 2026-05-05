import React from 'react';
import Layout from '../components/Layout';

const tocItems = [
  ['01', 'Problem Statement', '03'],
  ['02', 'Eligibility Criteria', '04'],
  ['03', 'Team Composition', '05'],
  ['04', 'Awards', '06'],
  ['05', 'Timeline', '07'],
  ['06', 'Registration', '08'],
  ['07', 'Guidelines', '09'],
  ['08', 'Data Protection', '10'],
];

export default function TableOfContentsPage() {
  return (
    <Layout>
      <div className="flex h-full flex-col gap-6">
        <header className="text-center">
          <h1 className="text-[14px] font-bold tracking-wide text-gray-900 uppercase">TABLE OF CONTENTS</h1>
        </header>

        <div className="space-y-3">
          {tocItems.map(([number, label, pageNumber]) => (
            <div key={label} className="flex h-10 items-stretch gap-0">
              <div className="flex h-full w-[50px] items-center justify-center border border-gray-300 bg-gray-100 text-[14px] font-medium text-gray-700">
                {number}
              </div>
              <div className="flex h-full flex-1 items-center border-y border-[#3f6f52] bg-[#3f6f52] px-4 text-[14px] font-bold uppercase tracking-wide text-white">
                {label}
              </div>
              <div className="flex h-full w-[50px] items-center justify-end border border-gray-300 bg-gray-100 pr-3 text-[14px] font-medium text-gray-700">
                {pageNumber}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}