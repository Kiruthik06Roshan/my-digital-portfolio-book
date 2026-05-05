import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Section from '../components/Section';

export default function Page9() {
  return (
    <Layout id="technical-profile">
      <header>
        <PageTitle title="8. TECHNICAL PROFILE" />
      </header>
      <main>
        <Section title="8.1 TECHNICAL IDENTITY">
          <div className="space-y-4">
            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800">8.1.1 FOCUS AREA</h2>
              <p className="text-gray-600 leading-relaxed">
                AI + Full Stack development focused on building intelligent, scalable systems that solve
                real problems.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800">8.1.2 APPROACH</h2>
              <p className="text-gray-600 leading-relaxed">
                I bring a problem-solving mindset to every project by breaking down complex systems and
                writing clean, maintainable code.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800">8.1.3 INTERESTS</h2>
              <ul className="list-disc pl-5 text-gray-600 space-y-2">
                <li>Natural Language Processing (NLP)</li>
                <li>AI-driven applications</li>
                <li>Scalable backend systems</li>
                <li>Real-world problem solving</li>
              </ul>
            </div>
          </div>
        </Section>
      </main>
    </Layout>
  );
}