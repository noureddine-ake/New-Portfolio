'use client';
import { useState } from 'react';
import Image from 'next/image';
import InfiniteMenu from './components/InfiniteMenu';
import ContentSection from './components/ContentSection';
import IntroScreen from './components/IntroScreen';
import PillNav from './components/PillNav';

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

const navItems = [
  { label: 'who i am', href: '#about' },
  { label: 'my work', href: '#work' },
  { label: 'open source', href: '#oss' },
  { label: 'get in touch', href: '#contact' },
];

const logo = (
  <Image
    src="/logo.svg"
    alt="NA"
    width={22}
    height={22}
    priority
  />
);

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<string | null>(null);

  const handleNavClick = (href: string) => {
    setActiveNav(href);
    setActiveSection(href);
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
        {introComplete && (
          <PillNav
            logo={logo}
            items={navItems}
            activeHref={activeNav ?? undefined}
            onItemClick={handleNavClick}
            initialLoadAnimation={true}
          />
        )}
        <InfiniteMenu
          items={menuItems}
          scale={1.0}
          onSectionSelect={setActiveSection}
        />
        <ContentSection
          activeSection={activeSection}
          onClose={() => { setActiveSection(null); setActiveNav(null); }}
        />
      </div>
    </div>
  );
}
