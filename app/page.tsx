'use client';
import { useState } from 'react';
import InfiniteMenu from './components/InfiniteMenu';
import ContentSection from './components/ContentSection';
import IntroScreen from './components/IntroScreen';
import FloatingCar from './components/FloatingCar';

const menuItems = [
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
  const [introComplete, setIntroComplete] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [showcaseActive, setShowcaseActive] = useState(false);

  const handleSlideChange = (index: number) => {
    setShowcaseActive(index === 1);
  };

  const handleClose = () => {
    setActiveSection(null);
    setShowcaseActive(false);
  };

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000', overflow: 'hidden' }}>
      {!introComplete && <IntroScreen onDone={() => setIntroComplete(true)} />}
      <div
        style={{
          opacity: introComplete ? 1 : 0,
          transition: 'opacity 0.9s cubic-bezier(0.45,0,0.55,1)',
          width: '100%',
          height: '100%',
        }}
      >
        <InfiniteMenu
          items={menuItems}
          scale={1.0}
          onSectionSelect={setActiveSection}
        />
        <ContentSection
          activeSection={activeSection}
          onClose={handleClose}
          onSlideChange={handleSlideChange}
        />
        <FloatingCar active={showcaseActive} />
      </div>
    </div>
  );
}
