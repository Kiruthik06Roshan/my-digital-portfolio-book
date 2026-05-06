import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Section from '../components/Section';

export default function Page3() {
  return (
    <Layout id="skills">
      <header>
        <PageTitle title="2. SKILLS" />
      </header>
      <main>
        <Section title="2.1 CORE TECHNICAL SKILLS">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-base font-semibold text-gray-800">Programming</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">C</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">C++</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">Python</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-semibold text-gray-800">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">React</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">HTML</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">CSS</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">JavaScript</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">Tailwind</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-semibold text-gray-800">Backend</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">Node.js</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">Express</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">REST APIs</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">JWT</span>
              </div>
            </div>
          </div>
        </Section>
      </main>
    </Layout>
  );
}