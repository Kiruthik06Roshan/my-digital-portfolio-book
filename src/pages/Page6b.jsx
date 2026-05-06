import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Section from '../components/Section';

export default function Page6b() {
  return (
    <Layout id="project-gramibot-continued">
      <header>
        <PageTitle title="5. PROJECT — GRAMIBOT (CONTINUED)" />
      </header>
      <main>
        <Section title="5.1.4 TECH STACK">
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">React</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">Tailwind CSS</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">Node.js</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">Express.js</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">MongoDB Atlas</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">JWT</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">Hugging Face</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">Google Translate API</span>
          </div>
        </Section>

        <Section title="5.1.5 IMPACT">
          <div className="space-y-2">
            <p className="text-gray-600 leading-relaxed">
              GramiBot improves accessibility and usability for rural users while delivering practical
              real-world impact through AI-driven service access and awareness.
            </p>
          </div>
        </Section>
      </main>
    </Layout>
  );
}
