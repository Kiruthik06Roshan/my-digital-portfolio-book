import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Section from '../components/Section';

export default function Page8b() {
  return (
    <Layout id="certifications">
      <header>
        <PageTitle title="8. CERTIFICATIONS" />
      </header>
      <main>
        <Section title="8.1 PROFESSIONAL CERTIFICATIONS">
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
        </Section>
      </main>
    </Layout>
  );
}
