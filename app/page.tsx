'use client';
import { useState } from 'react';
import InfiniteMenu from './components/InfiniteMenu';
import ContentSection from './components/ContentSection';

const items = [
  {
    image: 'https://picsum.photos/seed/about/900/900',
    link: '#about',
    title: 'About me',
    description: 'Who I am & what I do',
  },
  {
    image: 'https://picsum.photos/seed/crafty/900/900',
    link: '#crafty',
    title: 'Crafty',
    description: 'Open source contributions',
  },
  {
    image: 'https://picsum.photos/seed/oss/900/900',
    link: '#opensource',
    title: 'Open Source',
    description: 'Frontend components',
  },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000', overflow: 'hidden' }}>
      <InfiniteMenu
        items={items}
        scale={1.0}
        onSectionSelect={setActiveSection}
      />
      <ContentSection
        activeSection={activeSection}
        onClose={() => setActiveSection(null)}
      />
    </div>
  );
}
