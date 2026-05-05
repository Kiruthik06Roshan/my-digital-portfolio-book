import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Section from '../components/Section';

export default function Page8() {
  return (
    <Layout id="achievements">
      <header>
        <PageTitle title="7. ACHIEVEMENTS &amp; CERTIFICATIONS" />
      </header>
      <main>
        <Section title="7.1 ACHIEVEMENTS &amp; 7.2 CERTIFICATIONS">
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800">7.1 ACHIEVEMENTS</h2>
              <ul className="list-disc pl-5 text-gray-600 space-y-2">
                <li>Solved 600+ problems on LeetCode</li>
                <li>AWS ImpactX Challenge Finalist</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800">7.2 CERTIFICATIONS</h2>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Practice It C++
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Introduction to Modern AI (Cisco)
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Node.js Essential Training
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Generative AI
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  MongoDB Basics
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  AWS Cloud Essentials
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Introduction to Networks
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Internet of Things (NPTEL)
                </span>
              </div>
            </div>
          </div>
        </Section>
      </main>
    </Layout>
  );
}