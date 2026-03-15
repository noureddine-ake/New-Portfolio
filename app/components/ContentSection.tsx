'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { X } from 'lucide-react';
import PillNav from './PillNav';
import GradualBlur from './GradualBlur';
import WhoIAm from './sections/WhoIAm';
import Showcase from './sections/Showcase';
import Experience from './sections/Experience';
import HireMe from './sections/HireMe';

interface ContentSectionProps {
  activeSection: string | null;
  onClose: () => void;
}

const ABOUT_TABS = [
  { label: 'who i am', id: 'intro' },
  { label: 'showcase', id: 'showcase' },
  { label: 'experience', id: 'experience' },
  { label: 'hire me', id: 'contact' },
] as const;

type TabId = (typeof ABOUT_TABS)[number]['id'];

const TAB_NAV_ITEMS = ABOUT_TABS.map(t => ({ label: t.label, href: t.id }));

const SECTIONS: { id: TabId; Component: React.ComponentType }[] = [
  { id: 'intro', Component: WhoIAm },
  { id: 'showcase', Component: Showcase },
  { id: 'experience', Component: Experience },
  { id: 'contact', Component: HireMe },
];

function AboutPopup({ onClose }: { onClose: () => void }) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Record<TabId, HTMLDivElement | null>>({
    intro: null,
    showcase: null,
    experience: null,
    contact: null,
  });
  const [activeTab, setActiveTab] = useState<TabId>('intro');

  useEffect(() => {
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    if (!backdrop || !panel) return;

    gsap.set(panel, { y: '100%' });
    gsap.set(backdrop, { opacity: 0 });
    gsap.to(backdrop, { opacity: 1, duration: 0.5, ease: 'power2.inOut' });
    gsap.to(panel, { y: '0%', duration: 0.9, ease: 'power2.inOut' });
  }, []);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-section') as TabId;
            if (id) setActiveTab(id);
          }
        }
      },
      { root, rootMargin: '-40% 0px -60% 0px', threshold: 0 }
    );

    const refs = sectionRefs.current;
    (Object.keys(refs) as TabId[]).forEach(id => {
      const el = refs[id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleClose = () => {
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    if (!backdrop || !panel) { onClose(); return; }

    gsap.to(panel, { y: '100%', duration: 0.7, ease: 'power2.inOut' });
    gsap.to(backdrop, {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.inOut',
      delay: 0.15,
      onComplete: onClose,
    });
  };

  const handleTabClick = (href: string) => {
    const el = sectionRefs.current[href as TabId];
    const container = scrollRef.current;
    if (!el || !container) return;
    container.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50" onClick={handleClose}>
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />

      <div
        ref={panelRef}
        style={{
          position: 'absolute',
          bottom: 0,
          left: '5%',
          width: '90%',
          height: '100%',
          borderRadius: '1.5rem 1.5rem 0 0',
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.07)',
          borderBottom: 'none',
          boxShadow: '0 0 80px 0 rgba(0,0,0,0.6)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
        onClick={e => e.stopPropagation()}
      >
        <GradualBlur position="top" height="6rem" strength={2.5} divCount={7} curve="ease-out" zIndex={30} />
        <GradualBlur position="bottom" height="6rem" strength={2.5} divCount={7} curve="ease-out" zIndex={30} />

        <button
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            zIndex: 40,
            width: '2rem',
            height: '2rem',
            display: 'grid',
            placeItems: 'center',
            borderRadius: '9999px',
            background: 'rgba(255,255,255,0.30)',
            border: '1px solid rgba(255,255,255,0.70)',
            color: 'rgba(255,255,255)',
            cursor: 'pointer',
            lineHeight: 1,
            transition: 'all 450ms cubic-bezier(0.45,0,0.55,1)',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.12)';
            (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.9)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)';
            (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)';
          }}
          aria-label="Close"
        >
          <X size={14} strokeWidth={1.75} />
        </button>

        <PillNav
          items={TAB_NAV_ITEMS}
          activeHref={activeTab}
          onItemClick={handleTabClick}
          initialLoadAnimation={false}
          className="relative z-40 mt-8"
        />

        <div
          ref={scrollRef}
          style={{
            position: 'absolute',
            inset: 0,
            overflowY: 'scroll',
            scrollBehavior: 'smooth',
            scrollbarWidth: 'none',
          }}
        >
          <style>{`div::-webkit-scrollbar { display: none; }`}</style>
          {SECTIONS.map(({ id, Component }) => (
            <div
              key={id}
              data-section={id}
              ref={el => { sectionRefs.current[id] = el; }}
              style={{ width: '100%', height: '100%' }}
            >
              <Component />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ContentSection({ activeSection, onClose }: ContentSectionProps) {
  if (!activeSection) return null;
  if (activeSection === '#about') return <AboutPopup onClose={onClose} />;
  return null;
}
