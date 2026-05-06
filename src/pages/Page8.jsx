import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Section from '../components/Section';

export default function Page8() {
  return (
    <Layout id="achievements">
      <header>
        <PageTitle title="7. ACHIEVEMENTS" />
      </header>
      <main>
        <Section title="7.1 RECOGNITION &amp; MILESTONES">
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-gray-800">Competitive Programming</h3>
              <ul className="space-y-2">
                <li>Solved 600+ problems on LeetCode</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-semibold text-gray-800">Awards &amp; Challenges</h3>
              <ul className="space-y-2">
                <li>AWS ImpactX Challenge Finalist</li>
              </ul>
            </div>
          </div>
        </Section>
      </main>
    </Layout>
  );
}