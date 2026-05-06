import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Section from '../components/Section';

export default function Page3b() {
  return (
    <Layout id="skills-continued">
      <header>
        <PageTitle title="2. SKILLS (CONTINUED)" />
      </header>
      <main>
        <Section title="2.2 DATABASES &amp; TOOLS">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800">Database</h2>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  MongoDB
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  MySQL
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800">AI &amp; ML Tools</h2>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Hugging Face
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Google Translate API
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Firebase
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800">DevOps &amp; Version Control</h2>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Git
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  GitHub
                </span>
              </div>
            </div>
          </div>
        </Section>
      </main>
    </Layout>
  );
}
