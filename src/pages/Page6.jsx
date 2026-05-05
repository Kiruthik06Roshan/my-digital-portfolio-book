import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Section from '../components/Section';

export default function Page6() {
  return (
    <Layout id="project-gramibot">
      <header>
        <PageTitle title="5. PROJECT — GRAMIBOT" />
      </header>
      <main>
        <Section title="5.1 GRAMIBOT — AI-POWERED RURAL UTILITY CHATBOT">
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">5.1.1 PROBLEM</h3>
              <p className="text-gray-600 leading-relaxed">
                Rural citizens often face a lack of awareness about government schemes, language barriers,
                and complex registration processes that make access to services difficult.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">5.1.2 SOLUTION</h3>
              <p className="text-gray-600 leading-relaxed">
                Designed and developed an AI-powered chatbot that enables rural users to access government
                services, register for utilities, and receive information in their native language.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">5.1.3 KEY FEATURES</h3>
              <ul className="list-disc pl-5 text-gray-600 space-y-2">
                <li>Enabled multilingual chatbot interaction</li>
                <li>Built PDF document summarization for official documents</li>
                <li>Implemented scheme recommendation system</li>
                <li>Designed intuitive conversational interface</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">5.1.4 TECH STACK</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  React
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Tailwind CSS
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Node.js
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Express.js
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  MongoDB Atlas
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  JWT
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Hugging Face
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Google Translate API
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">5.1.5 IMPACT</h3>
              <p className="text-gray-600 leading-relaxed">
                GramiBot improves accessibility and usability for rural users while delivering practical
                real-world impact through AI-driven service access and awareness.
              </p>
            </div>
          </div>
        </Section>
      </main>
    </Layout>
  );
}