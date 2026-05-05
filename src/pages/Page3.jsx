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
        <Section title="2.1 TECHNICAL SKILLS">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800">Programming</h2>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  C
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  C++
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Python
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800">Frontend</h2>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  React
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  HTML
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  CSS
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  JavaScript
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Tailwind CSS
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800">Backend</h2>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Node.js
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Express.js
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  REST APIs
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  JWT Authentication
                </span>
              </div>
            </div>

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
              <h2 className="text-lg font-semibold text-gray-800">AI / Tools</h2>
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