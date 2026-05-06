import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Section from '../components/Section';

export default function Page7b() {
  return (
    <Layout id="project-tamil-next-word-continued">
      <header>
        <PageTitle title="6. PROJECT — TAMIL NEXT WORD PREDICTION (CONTINUED)" />
      </header>
      <main>
        <Section title="6.1.5 TECH STACK">
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">Python</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">NLP</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">Deep Learning</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">BiLSTM</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">BiGRU</span>
          </div>
        </Section>

        <Section title="6.1.6 IMPACT">
          <div className="space-y-2">
            <p className="text-gray-600 leading-relaxed">
              The model improves typing efficiency and contributes to NLP research for low-resource
              languages through practical bilingual prediction.
            </p>
          </div>
        </Section>
      </main>
    </Layout>
  );
}
