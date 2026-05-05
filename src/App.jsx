import React from 'react';
import { useMemo, useState } from 'react';
import BookLayout from './components/BookLayout.jsx';
import Page1 from './pages/Page1.jsx';
import TableOfContentsPage from './pages/TableOfContentsPage.jsx';
import Page2 from './pages/Page2.jsx';
import Page3 from './pages/Page3.jsx';
import Page4 from './pages/Page4.jsx';
import Page5 from './pages/Page5.jsx';
import Page6 from './pages/Page6.jsx';
import Page7 from './pages/Page7.jsx';
import Page8 from './pages/Page8.jsx';
import Page9 from './pages/Page9.jsx';
import Page10 from './pages/Page10.jsx';

export default function App() {
  const pages = useMemo(
    () => [
      <Page1 key="cover" />,
      <TableOfContentsPage key="toc" />,
      <Page2 key="about" />,
      <Page3 key="skills" />,
      <Page4 key="experience" />,
      <Page5 key="project-1" />,
      <Page6 key="project-2" />,
      <Page7 key="project-3" />,
      <Page8 key="achievements" />,
      <Page9 key="technical-profile" />,
      <Page10 key="contact" />,
    ],
    []
  );

  const [spreadIndex, setSpreadIndex] = useState(0);
  const leftPage = pages[spreadIndex] ?? null;
  const rightPage = pages[spreadIndex + 1] ?? <div className="h-[650px] w-[450px] border border-gray-300 bg-[#fbfbf7]" />;

  return (
    <BookLayout
      leftPage={leftPage}
      rightPage={rightPage}
      spreadLabel={`SPREAD ${Math.floor(spreadIndex / 2) + 1}`}
      canPrev={spreadIndex > 0}
      canNext={spreadIndex + 2 < pages.length}
      onPrev={() => setSpreadIndex((current) => Math.max(0, current - 2))}
      onNext={() => setSpreadIndex((current) => Math.min(pages.length - 2, current + 2))}
    />
  );
}