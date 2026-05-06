import React from 'react';
import Layout from '../components/Layout';

export default function Page1() {
  return (
    <Layout id="cover">
      <div className="flex h-full flex-col gap-6">
        <div className="w-full border border-emerald-700 bg-emerald-700 px-4 py-2 text-white" style={{transition: 'none', cursor: 'default', pointerEvents: 'none'}}>
          <h1 className="text-sm font-semibold tracking-[0.22em] uppercase" style={{color: 'white', pointerEvents: 'auto'}}>Cover</h1>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-8 items-start">
          <div className="space-y-4 pt-6">
            <p className="text-sm font-medium tracking-[0.18em] text-gray-500 uppercase">Portfolio</p>
            <h2 className="text-4xl font-semibold text-gray-900 leading-tight">KIRUTHIK ROSHAN T</h2>
            <p className="text-lg text-gray-600 mt-3">AI Engineer | Full Stack Developer</p>
            <p className="max-w-md text-gray-700 leading-relaxed mt-5">
              Building intelligent systems that solve real-world problems using AI, data, and scalable
              applications.
            </p>
          </div>

          <div className="flex items-start justify-center pt-4">
            <img
              src="/profile.jpeg"
              alt="Profile"
              className="h-[320px] w-[240px] object-cover border border-gray-300"
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}