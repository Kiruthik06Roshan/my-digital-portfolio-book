import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Section from '../components/Section';

export default function Page5() {
  return (
    <Layout id="project-kumbhyatra">
      <header>
        <PageTitle title="4. PROJECT — KUMBHYATRA" />
      </header>
      <main>
        <Section title="4.1 KUMBHYATRA — SMART MOBILITY &amp; DRONE MANAGEMENT SYSTEM">
          <div className="space-y-3">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">4.1.1 PROBLEM</h3>
              <p className="text-gray-600 leading-relaxed">
                Large-scale events create heavy crowd density, difficult coordination, and safety risks.
                Teams need a faster way to respond and track activity in real time.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">4.1.2 SOLUTION</h3>
              <p className="text-gray-600 leading-relaxed">
                Developed a unified PWA integrating AI-based tracking, alerts, and real-time coordination
                tools for event operations and mobility management.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">4.1.3 KEY FEATURES</h3>
              <ul className="list-disc pl-5 text-gray-600 space-y-2">
                <li>Enabled QR-based entry</li>
                <li>Implemented SOS alerts</li>
                <li>Built AI-powered lost &amp; found system</li>
                <li>Integrated real-time maps and notifications</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">4.1.4 TECH STACK</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  React
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  PWA
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Node.js
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Express.js
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Firebase
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  AI APIs
                </span>
              </div>
            </div>

            <div className="space-y-2 pb-6">
              <h3 className="text-lg font-semibold text-gray-800">4.1.5 IMPACT</h3>
              <p className="text-gray-600 leading-relaxed">
                The system improved safety, reduced confusion, and supported scalable handling for large
                events through a more organized digital workflow.
              </p>
            </div>
          </div>
        </Section>
      </main>
    </Layout>
  );
}