import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Section from '../components/Section';

export default function Page2() {
  return (
    <Layout id="about">
      <header>
        <PageTitle title="1. ABOUT ME" />
      </header>
      <main>
        <Section title="1.1 INTRODUCTION">
          <p className="max-w-2xl text-gray-600 leading-relaxed">
              I am a Computer Science student at Chennai Institute of Technology focused on building
              intelligent, real-world systems through AI and full-stack development. I like turning ideas
              into useful applications that solve practical problems.
          </p>
        </Section>
        <Section title="1.2 MINDSET &amp; GOALS">
          <div className="space-y-4">
            <p className="text-gray-600 leading-relaxed">
              My strength comes from a problem-solving mindset, built through solving 600+ LeetCode
              problems and consistently working through challenging technical tasks.
            </p>
            <p className="text-gray-600 leading-relaxed">
              I am especially interested in AI-driven applications that create real-world impact through
              smart automation, better decision-making, and meaningful user experiences.
            </p>
            <p className="text-gray-600 leading-relaxed">
              My goal is to become a highly skilled AI engineer and build scalable systems that combine
              intelligence, reliability, and impact.
            </p>
          </div>
        </Section>
      </main>
    </Layout>
  );
}