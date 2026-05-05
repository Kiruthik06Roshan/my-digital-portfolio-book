import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Section from '../components/Section';

export default function Page7() {
  return (
    <Layout id="project-tamil-next-word">
      <header>
        <PageTitle title="6. PROJECT — TAMIL NEXT WORD PREDICTION" />
      </header>
      <main>
        <Section title="6.1 BILINGUAL TAMIL–ENGLISH NEXT WORD PREDICTION USING DEEP LEARNING">
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">6.1.1 PROBLEM</h3>
              <p className="text-gray-600 leading-relaxed">
                Code-mixed Tamil-English text is difficult to model, and support for low-resource languages
                remains limited in common NLP systems.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">6.1.2 SOLUTION</h3>
              <p className="text-gray-600 leading-relaxed">
                Developed a deep learning-based sequence model to predict the next word in bilingual
                Tamil-English text using contextual understanding.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">6.1.3 TECHNICAL APPROACH</h3>
              <ul className="list-disc pl-5 text-gray-600 space-y-2">
                <li>Data preprocessing and tokenization of code-mixed text</li>
                <li>Sequence modeling using BiLSTM and BiGRU architectures</li>
                <li>Training and evaluation pipeline for contextual prediction</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">6.1.4 KEY FEATURES</h3>
              <ul className="list-disc pl-5 text-gray-600 space-y-2">
                <li>Real-time next-word prediction</li>
                <li>Context-aware suggestions</li>
                <li>Handles bilingual code-mixed input</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">6.1.5 TECH STACK</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Python
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  NLP
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  Deep Learning
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  BiLSTM
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm">
                  BiGRU
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">6.1.6 IMPACT</h3>
              <p className="text-gray-600 leading-relaxed">
                The model improves typing efficiency and contributes to NLP research for low-resource
                languages through practical bilingual prediction.
              </p>
            </div>
          </div>
        </Section>
      </main>
    </Layout>
  );
}