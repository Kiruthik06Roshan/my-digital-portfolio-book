import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Section from '../components/Section';

export default function Page10() {
  return (
    <Layout id="contact">
      <header>
        <PageTitle title="10. CONTACT" />
      </header>
      <main>
        <Section title="10.1 CLOSING STATEMENT &amp; CONTACT DETAILS">
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-gray-600 leading-relaxed">
                I am open to opportunities where I can build impactful AI-driven systems, learn from
                real-world challenges, and contribute meaningfully to a strong team.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800">10.1.1 CONTACT INFO</h2>
              <ul className="list-disc pl-5 text-gray-600 space-y-2">
                <li>
                  Email: <a href="mailto:kiruthikroshant.cse2024@citchennai.net">kiruthikroshant.cse2024@citchennai.net</a>
                </li>
                <li>Phone: 6369869930</li>
                <li>GitHub: Kiruthik06Roshan</li>
                <li>LinkedIn: Kiruthik Roshan</li>
              </ul>
            </div>

            <div>
              <p className="text-gray-600 leading-relaxed">Let’s build something impactful.</p>
            </div>
          </div>
        </Section>
      </main>
    </Layout>
  );
}