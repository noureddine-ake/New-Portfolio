'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { X } from 'lucide-react';
import PillNav from './PillNav';
import GradualBlur from './GradualBlur';
import WhoIAm from './sections/WhoIAm';
import Showcase, { ShowcaseHandle } from './sections/Showcase';
import Experience from './sections/Experience';
import HireMe from './sections/HireMe';

interface ContentSectionProps {
  activeSection: string | null;
  onClose: () => void;
  onSlideChange?: (index: number) => void;
}

const ABOUT_TABS = [
  { label: 'who i am', id: 'intro' },
  { label: 'showcase', id: 'showcase' },
  { label: 'experience', id: 'experience' },
  { label: 'hire me', id: 'contact' },
] as const;

type TabId = (typeof ABOUT_TABS)[number]['id'];
const TAB_IDS = ABOUT_TABS.map(t => t.id);
const TAB_NAV_ITEMS = ABOUT_TABS.map(t => ({ label: t.label, href: t.id }));
const SHOWCASE_SLIDE = 1;
const SLIDE_DURATION = 0.9;
const SLIDE_EASE = 'power2.inOut';

function AboutPopup({ onClose, onSlideChange }: { onClose: () => void; onSlideChange?: (index: number) => void }) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<ShowcaseHandle>(null);
  const sectionRefs = useRef<Record<TabId, HTMLDivElement | null>>({
    intro: null,
    showcase: null,
    experience: null,
    contact: null,
  });

  const [activeTab, setActiveTab] = useState<TabId>('intro');
  const [enteredSections, setEnteredSections] = useState<Set<TabId>>(new Set());

  const currentSlide = useRef(0);
  const slideTween = useRef<gsap.core.Tween | null>(null);
  const transitioning = useRef(false);
  const touchStartY = useRef<number | null>(null);

  const goToSlide = (index: number, onComplete?: () => void) => {
    const container = scrollRef.current;
    if (!container) return;
    const clamped = Math.max(0, Math.min(TAB_IDS.length - 1, index));
    currentSlide.current = clamped;
    onSlideChange?.(clamped);
    const target = sectionRefs.current[TAB_IDS[clamped]]?.offsetTop ?? 0;
    slideTween.current?.kill();
    transitioning.current = true;
    slideTween.current = gsap.to(container, {
      scrollTop: target,
      duration: SLIDE_DURATION,
      ease: SLIDE_EASE,
      onComplete: () => {
        transitioning.current = false;
        onComplete?.();
      },
    });
  };

  useEffect(() => {
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    if (!backdrop || !panel) return;

    gsap.set(panel, { y: '100%' });
    gsap.set(backdrop, { opacity: 0 });
    gsap.to(backdrop, { opacity: 1, duration: 0.5, ease: 'power2.inOut' });
    gsap.to(panel, {
      y: '0%',
      duration: 0.9,
      ease: 'power2.inOut',
      onComplete: () => { onSlideChange?.(0); },
    });
  }, []);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-section') as TabId;
            if (id) {
              setActiveTab(id);
              setEnteredSections(prev => {
                if (prev.has(id)) return prev;
                const next = new Set(prev);
                next.add(id);
                return next;
              });
            }
          }
        }
      },
      { root, rootMargin: '-40% 0px -60% 0px', threshold: 0 },
    );

    const refs = sectionRefs.current;
    (Object.keys(refs) as TabId[]).forEach(id => {
      const el = refs[id];
      if (el) observer.observe(el);
    });

    return () => { observer.disconnect(); };
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const advance = (dir: 1 | -1) => {
      if (transitioning.current) return;

      const slide = currentSlide.current;

      if (slide === SHOWCASE_SLIDE) {
        const handle = showcaseRef.current;
        if (!handle) return;
        const advanced = handle.goTo(handle.getActive() + dir);
        if (advanced) return;
      }

      const next = slide + dir;
      if (next < 0 || next >= TAB_IDS.length) return;

      goToSlide(next, () => {
        if (next === SHOWCASE_SLIDE) {
          showcaseRef.current?.runFirstEnter();
        }
      });
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) < 5) return;
      advance(e.deltaY > 0 ? 1 : -1);
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (touchStartY.current === null) return;
      const delta = touchStartY.current - e.changedTouches[0].clientY;
      touchStartY.current = null;
      if (Math.abs(delta) < 40) return;
      advance(delta > 0 ? 1 : -1);
    };

    container.addEventListener('wheel', onWheel, { passive: false });
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchend', onTouchEnd, { passive: false });

    return () => {
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchend', onTouchEnd);
    };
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
    const idx = TAB_IDS.indexOf(href as TabId);
    if (idx === -1) return;
    goToSlide(idx, () => {
      if (idx === SHOWCASE_SLIDE) {
        showcaseRef.current?.runFirstEnter();
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50" onClick={handleClose}>
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />

      <div
        ref={panelRef}
        className="absolute bottom-0 flex flex-col items-center overflow-hidden
                   left-0 w-full rounded-none
                   md:left-[5%] md:w-[90%] md:rounded-t-3xl"
        style={{
          height: '100%',
          border: '1px solid rgba(255,255,255,0.07)',
          borderBottom: 'none',
          boxShadow: '0 0 80px 0 rgba(0,0,0,0.6)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* <GradualBlur position="top" height="6rem" strength={2.5} divCount={7} curve="ease-out" zIndex={30} />
        <GradualBlur position="bottom" height="6rem" strength={2.5} divCount={7} curve="ease-out" zIndex={30} /> */}

        <button
          onClick={handleClose}
          className="absolute top-6 right-6 grid place-items-center rounded-full cursor-pointer"
          style={{
            zIndex: 40,
            width: '46px',
            height: '46px',
            background: 'rgba(255,255,255,0.30)',
            border: '1px solid rgba(255,255,255,0.70)',
            color: '#ffffff',
            lineHeight: 1,
            transition: 'all 450ms cubic-bezier(0.45,0,0.55,1)',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.12)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.30)';
          }}
          aria-label="Close"
        >
          <X size={16} strokeWidth={1.75} />
        </button>

        <PillNav
          items={TAB_NAV_ITEMS}
          activeHref={activeTab}
          onItemClick={handleTabClick}
          initialLoadAnimation={false}
          className="absolute top-6 left-6 z-40 md:relative md:top-auto md:left-auto md:mt-8"
        />

        <div
          ref={scrollRef}
          className="absolute inset-0"
          style={{
            overflowY: 'scroll',
            scrollbarWidth: 'none',
          }}
        >
          <style>{`div::-webkit-scrollbar { display: none; }`}</style>
          {ABOUT_TABS.map(({ id }) => (
            <div
              key={id}
              data-section={id}
              ref={el => { sectionRefs.current[id] = el; }}
              className="w-full h-full"
            >
              {id === 'intro' && <WhoIAm entered={enteredSections.has('intro')} />}
              {id === 'showcase' && <Showcase ref={showcaseRef} entered={enteredSections.has('showcase')} />}
              {id === 'experience' && <Experience entered={enteredSections.has('experience')} />}
              {id === 'contact' && <HireMe entered={enteredSections.has('contact')} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ContentSection({ activeSection, onClose, onSlideChange }: ContentSectionProps) {
  if (!activeSection) return null;
  if (activeSection === '#about') return <AboutPopup onClose={onClose} onSlideChange={onSlideChange} />;
  return null;
}
