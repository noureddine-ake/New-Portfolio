'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export type PillNavItem = {
  label: string;
  href: string;
  ariaLabel?: string;
};

export interface PillNavProps {
  logo?: React.ReactNode;
  items: PillNavItem[];
  activeHref?: string;
  className?: string;
  style?: React.CSSProperties;
  onItemClick?: (href: string) => void;
  initialLoadAnimation?: boolean;
}

const EASE = 'power2.inOut';

const BASE_COLOR = '#000000';
const PILL_COLOR = '#ffffff';
const PILL_TEXT_COLOR = '#000000';
const HOVER_TEXT_COLOR = '#ffffff';

export default function PillNav({
  logo,
  items,
  activeHref,
  className = '',
  style,
  onItemClick,
  initialLoadAnimation = true,
}: PillNavProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const circleRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const tlRefs = useRef<Array<gsap.core.Timeline | null>>([]);
  const activeTweenRefs = useRef<Array<gsap.core.Tween | null>>([]);
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const navItemsRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);

  const cssVars = {
    '--base': BASE_COLOR,
    '--pill-bg': PILL_COLOR,
    '--hover-text': HOVER_TEXT_COLOR,
    '--pill-text': PILL_TEXT_COLOR,
    '--nav-h': '46px',
    '--pill-pad-x': '22px',
    '--pill-gap': '4px',
  } as React.CSSProperties;

  useEffect(() => {
    const layout = () => {
      circleRefs.current.forEach((circle, index) => {
        if (!circle?.parentElement) return;

        const pill = circle.parentElement as HTMLElement;
        const rect = pill.getBoundingClientRect();
        const { width: w, height: h } = rect;
        if (w === 0 || h === 0) return;

        const R = ((w * w) / 4 + h * h) / (2 * h);
        const D = Math.ceil(2 * R) + 2;
        const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
        const originY = D - delta;

        circle.style.width = `${D}px`;
        circle.style.height = `${D}px`;
        circle.style.bottom = `-${delta}px`;

        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${originY}px`,
        });

        const label = pill.querySelector<HTMLElement>('.pill-label');
        const labelHover = pill.querySelector<HTMLElement>('.pill-label-hover');

        if (label) gsap.set(label, { y: 0 });
        if (labelHover) gsap.set(labelHover, { y: h + 12, opacity: 0 });

        tlRefs.current[index]?.kill();
        const tl = gsap.timeline({ paused: true });

        tl.to(circle, { scale: 1.2, xPercent: -50, duration: 2.4, ease: EASE, overwrite: 'auto' }, 0);
        if (label) tl.to(label, { y: -(h + 8), duration: 2.4, ease: EASE, overwrite: 'auto' }, 0);
        if (labelHover) {
          gsap.set(labelHover, { y: Math.ceil(h + 100), opacity: 0 });
          tl.to(labelHover, { y: 0, opacity: 1, duration: 2.4, ease: EASE, overwrite: 'auto' }, 0);
        }

        tlRefs.current[index] = tl;
      });
    };

    layout();
    window.addEventListener('resize', layout);
    if (document.fonts) document.fonts.ready.then(layout).catch(() => {});

    if (mobileMenuRef.current) {
      gsap.set(mobileMenuRef.current, { visibility: 'hidden', opacity: 0, y: 0 });
    }

    if (initialLoadAnimation) {
      if (logoRef.current) {
        gsap.set(logoRef.current, { scale: 0, opacity: 0 });
        gsap.to(logoRef.current, { scale: 1, opacity: 1, duration: 0.9, ease: EASE });
      }
      if (navItemsRef.current) {
        gsap.set(navItemsRef.current, { width: 0, opacity: 0, overflow: 'hidden' });
        gsap.to(navItemsRef.current, {
          width: 'auto',
          opacity: 1,
          duration: 0.9,
          ease: EASE,
          delay: 0.15,
          onComplete: () => {
            if (navItemsRef.current) navItemsRef.current.style.overflow = 'visible';
          },
        });
      }
    }

    return () => window.removeEventListener('resize', layout);
  }, [items, initialLoadAnimation]);

  const handleEnter = (i: number) => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(tl.duration(), { duration: 0.55, ease: EASE, overwrite: 'auto' });
  };

  const handleLeave = (i: number) => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(0, { duration: 0.45, ease: EASE, overwrite: 'auto' });
  };

  const toggleMobileMenu = () => {
    const next = !isMobileMenuOpen;
    setIsMobileMenuOpen(next);

    const hamburger = hamburgerRef.current;
    const menu = mobileMenuRef.current;

    if (hamburger) {
      const lines = hamburger.querySelectorAll('.hamburger-line');
      if (next) {
        gsap.to(lines[0], { rotation: 45, y: 3, duration: 0.5, ease: EASE });
        gsap.to(lines[1], { rotation: -45, y: -3, duration: 0.5, ease: EASE });
      } else {
        gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.5, ease: EASE });
        gsap.to(lines[1], { rotation: 0, y: 0, duration: 0.5, ease: EASE });
      }
    }

    if (menu) {
      if (next) {
        gsap.set(menu, { visibility: 'visible' });
        gsap.fromTo(menu, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.55, ease: EASE });
      } else {
        gsap.to(menu, {
          opacity: 0,
          y: -8,
          duration: 0.45,
          ease: EASE,
          onComplete: () => { gsap.set(menu, { visibility: 'hidden' }); },
        });
      }
    }
  };

  const handleClick = (e: React.MouseEvent, href: string) => {
    if (onItemClick) {
      e.preventDefault();
      onItemClick(href);
      setIsMobileMenuOpen(false);
    }
  };

  const basePillClasses =
    'relative overflow-hidden inline-flex items-center justify-center h-full no-underline rounded-full box-border text-[14px] font-semibold tracking-[0.05em] uppercase whitespace-nowrap cursor-pointer';

  return (
    <div
      className={className || 'fixed top-5 left-1/2 -translate-x-1/2 z-[100]'}
      style={{ ...cssVars, ...style }}
    >
      <nav className="flex items-center gap-2" aria-label="Primary navigation">

        {logo && (
          <div
            ref={logoRef}
            style={{
              width: 'var(--nav-h)',
              height: 'var(--nav-h)',
              background: BASE_COLOR,
              borderRadius: '9999px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            {logo}
          </div>
        )}

        <div
          ref={navItemsRef}
          className="relative items-center rounded-full hidden md:flex"
          style={{
            height: 'var(--nav-h)',
            background: BASE_COLOR,
          }}
        >
          <ul
            role="menubar"
            className="list-none flex items-stretch m-0 h-full"
            style={{ padding: '4px', gap: 'var(--pill-gap)' }}
          >
            {items.map((item, i) => {
              const isActive = activeHref === item.href;
              const pillStyle: React.CSSProperties = {
                background: isActive ? BASE_COLOR : PILL_COLOR,
                color: isActive ? HOVER_TEXT_COLOR : PILL_TEXT_COLOR,
                paddingLeft: 'var(--pill-pad-x)',
                paddingRight: 'var(--pill-pad-x)',
                opacity: 1,
              };

              return (
                <li key={item.href} role="none" className="flex h-full">
                  <a
                    role="menuitem"
                    href={item.href}
                    className={basePillClasses}
                    style={pillStyle}
                    aria-label={item.ariaLabel || item.label}
                    aria-current={isActive ? 'page' : undefined}
                    onMouseEnter={() => handleEnter(i)}
                    onMouseLeave={() => handleLeave(i)}
                    onClick={e => handleClick(e, item.href)}
                  >
                    <span
                      className="hover-circle absolute left-1/2 bottom-0 rounded-full z-[1] block pointer-events-none"
                      style={{ background: BASE_COLOR, willChange: 'transform' }}
                      aria-hidden="true"
                      ref={el => { circleRefs.current[i] = el; }}
                    />
                    <span className="label-stack relative inline-block leading-[1] z-[2]">
                      <span
                        className="pill-label relative z-[2] inline-block leading-[1]"
                        style={{ willChange: 'transform' }}
                      >
                        {item.label}
                      </span>
                      <span
                        className="pill-label-hover absolute left-0 top-0 z-[3] inline-block"
                        style={{ color: HOVER_TEXT_COLOR, willChange: 'transform, opacity' }}
                        aria-hidden="true"
                      >
                        {item.label}
                      </span>
                    </span>
                    {isActive && (
                      <span
                        className="absolute left-1/2 -bottom-[6px] -translate-x-1/2 w-1.5 h-1.5 rounded-full z-[4]"
                        style={{ background: BASE_COLOR }}
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <button
          ref={hamburgerRef}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          className="md:hidden rounded-full border-0 flex flex-col items-center justify-center gap-[5px] cursor-pointer p-0"
          style={{
            width: 'var(--nav-h)',
            height: 'var(--nav-h)',
            background: 'rgba(255,255,255,0.30)',
            border: '1px solid rgba(255,255,255,0.70)',
            transition: 'all 450ms cubic-bezier(0.45,0,0.55,1)',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.12)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.30)';
          }}
        >
          <span
            className="hamburger-line rounded origin-center"
            style={{ width: '16px', height: '1.5px', background: '#ffffff', display: 'block' }}
          />
          <span
            className="hamburger-line rounded origin-center"
            style={{ width: '16px', height: '1.5px', background: '#ffffff', display: 'block' }}
          />
        </button>
      </nav>

      <div
        ref={mobileMenuRef}
        className="md:hidden absolute top-[3.5rem] left-0 rounded-[22px] z-[99] overflow-hidden"
        style={{
          minWidth: '180px',
          background: BASE_COLOR,
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        }}
      >
        <ul className="list-none m-0 flex flex-col" style={{ padding: '4px', gap: '4px' }}>
          {items.map(item => (
            <li key={item.href}>
              <a
                href={item.href}
                style={{
                  display: 'block',
                  padding: '12px 20px',
                  borderRadius: '18px',
                  fontSize: '14px',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  background: PILL_COLOR,
                  color: PILL_TEXT_COLOR,
                  textDecoration: 'none',
                  transition: 'opacity 450ms cubic-bezier(0.45,0,0.55,1)',
                }}
                onClick={e => handleClick(e, item.href)}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '0.75'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
