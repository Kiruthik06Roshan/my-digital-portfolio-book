import React from 'react';
import { useMemo } from 'react';
import Book from './components/Book.jsx';
import Page1 from './pages/Page1.jsx';
import TableOfContentsPage from './pages/TableOfContentsPage.jsx';
import Page2 from './pages/Page2.jsx';
import Page3 from './pages/Page3.jsx';
import Page3b from './pages/Page3b.jsx';
import Page4 from './pages/Page4.jsx';
import Page5 from './pages/Page5.jsx';
import Page6 from './pages/Page6.jsx';
import Page6b from './pages/Page6b.jsx';
import Page7 from './pages/Page7.jsx';
import Page7b from './pages/Page7b.jsx';
import Page8 from './pages/Page8.jsx';
import Page8b from './pages/Page8b.jsx';
import Page9 from './pages/Page9.jsx';
import Page10 from './pages/Page10.jsx';

export default function App() {
  const pages = useMemo(
    () => [
      <Page1 key="cover" />,
      <TableOfContentsPage key="toc" />,
      <Page2 key="about" />,
      <Page3 key="skills" />,
      <Page3b key="skills-continued" />,
      <Page4 key="experience" />,
      <Page5 key="project-1" />,
      <Page6 key="project-2" />,
      <Page6b key="project-2b" />,
      <Page7 key="project-3" />,
      <Page7b key="project-3b" />,
      <Page8 key="achievements" />,
      <Page8b key="certifications" />,
      <Page9 key="technical-profile" />,
      <Page10 key="contact" />,
    ],
    []
  );

  return <Book pages={pages} />;
}