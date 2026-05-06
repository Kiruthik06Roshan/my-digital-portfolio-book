import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Section from '../components/Section';

export default function Page4() {
  return (
    <Layout id="experience">
      <header>
        <PageTitle title="3. EXPERIENCE" />
      </header>
      <main>
        <Section title="3.1 WEB DEVELOPER INTERN — CLUTCHX">
          <div className="space-y-3">
            <p className="text-gray-600 leading-relaxed">
                Worked as a Web Developer Intern, contributing to frontend development and improving UI
                quality across key product screens. The role focused on making the interface cleaner,
                more consistent, and easier to use.
            </p>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">3.1.1 CONTRIBUTIONS</h3>
              <ul className="list-disc pl-5 text-gray-600 space-y-2">
                <li>Improved UI components and layout consistency</li>
                <li>Enhanced responsiveness across devices</li>
                <li>Optimized user experience and interaction flow</li>
                <li>Maintained clean and reusable frontend code</li>
              </ul>
            </div>

            <div className="space-y-2 pb-6">
              <h3 className="text-lg font-semibold text-gray-800">3.1.2 LEARNING &amp; IMPACT</h3>
              <p className="text-gray-600 leading-relaxed">
                The internship provided real-world development experience through teamwork, collaboration,
                and writing scalable, maintainable code in a professional environment.
              </p>
            </div>
          </div>
        </Section>
      </main>
    </Layout>
  );
}