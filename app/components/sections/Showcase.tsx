'use client';

import { useRef, useEffect, useState, useCallback, useImperativeHandle, forwardRef } from 'react';
import { gsap } from 'gsap';

export interface ShowcaseHandle {
  goTo: (next: number) => boolean;
  getActive: () => number;
  getTotal: () => number;
  runFirstEnter: () => void;
}

const PROJECTS = [
  {
    index: '01',
    name: 'YAPPG',
    year: '2024',
    description: 'Web application for a ping pong game with profiles management, friends, tournament, notifications, achievements, and more.',
    tags: ['Next.js', 'Django', 'WebSocket'],
    link: '#',
    imageSrc: '/projects-pics/yappg.png',
    bgColor: '#ffffff',
  },
  {
    index: '02',
    name: 'Web Server',
    year: '2024',
    description: 'An HTTP Server created from scratch with JSON config-file like nginx, featuring parsed config files, handled requests/responses (including chunked), and CGI support.',
    tags: ['C++', 'Makefile', 'OOP'],
    link: '#',
    imageSrc: '/projects-pics/webserv.png',
    bgColor: '#ffffff',
  },
  {
    index: '03',
    name: 'Matcha',
    year: '2024',
    description: 'Dating web app with user profiles, matching algorithm, real-time chat (WebSockets), notifications, and geolocation-based suggestions.',
    tags: ['Next.js', 'Express.js', 'PostgreSQL', 'WebSocket'],
    link: '#',
    imageSrc: '/projects-pics/Matcha.png',
    bgColor: '#ffffff',
  },
  {
    index: '04',
    name: 'MiniShell',
    year: '2023',
    description: 'A mini Unix shell supporting command parsing, pipelines, redirections, and signal handling.',
    tags: ['C', 'Unix', 'Shell'],
    link: '#',
    imageSrc: '/projects-pics/minishell.png',
    bgColor: '#ffffff',
  },
  {
    index: '05',
    name: 'Inception',
    year: '2023',
    description: 'A containerized multi-service infrastructure designed with Docker and Docker Compose, applying modern deployment and isolation principles.',
    tags: ['Docker', 'Docker Compose', 'Bash'],
    link: '#',
    imageSrc: '/projects-pics/Inception.png',
    bgColor: '#ffffff',
  },
];

const EASE = 'power2.inOut';
const EXIT_DUR = 0.55;
const ENTER_DUR = 0.9;

function splitLetters(text: string): React.ReactElement[] {
  return text.split('').map((char, i) => (
    <span
      key={i}
      style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', lineHeight: 'inherit' }}
    >
      <span
        className="letter-inner"
        style={{ display: 'inline-block', willChange: 'transform' }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    </span>
  ));
}

function SplitTitle({ text, animRef }: { text: string; animRef: React.RefObject<HTMLHeadingElement | null> }) {
  return (
    <h2
      ref={animRef}
      className="font-black uppercase m-0 mb-5 leading-none"
      style={{
        fontSize: 'clamp(2rem, 5vw, 3.8rem)',
        letterSpacing: '-0.03em',
        color: '#ffffff',
      }}
    >
      {splitLetters(text)}
    </h2>
  );
}

function SplitParagraph({ text, animRef }: { text: string; animRef: React.RefObject<HTMLParagraphElement | null> }) {
  return (
    <p
      ref={animRef}
      className="text-sm leading-relaxed m-0 mb-6 max-w-[52ch]"
      style={{ color: 'rgba(255,255,255,0.5)' }}
    >
      {text}
    </p>
  );
}

function wrapParagraphLines(el: HTMLParagraphElement) {
  const text = el.textContent ?? '';
  el.innerHTML = '';

  const words = text.split(' ');
  const wordSpans: HTMLSpanElement[] = words.map(w => {
    const s = document.createElement('span');
    s.textContent = w + ' ';
    s.style.display = 'inline';
    el.appendChild(s);
    return s;
  });

  const lines: HTMLSpanElement[][] = [];
  let currentLine: HTMLSpanElement[] = [];
  let lastTop = -1;

  wordSpans.forEach(s => {
    const top = s.getBoundingClientRect().top;
    if (lastTop === -1) lastTop = top;
    if (Math.abs(top - lastTop) > 4) {
      lines.push(currentLine);
      currentLine = [];
      lastTop = top;
    }
    currentLine.push(s);
  });
  if (currentLine.length) lines.push(currentLine);

  el.innerHTML = '';
  const lineWrappers: HTMLSpanElement[] = lines.map(lineWords => {
    const outer = document.createElement('span');
    outer.style.display = 'block';
    outer.style.overflow = 'hidden';

    const inner = document.createElement('span');
    inner.style.display = 'block';
    inner.style.willChange = 'transform';
    inner.textContent = lineWords.map(s => s.textContent ?? '').join('').trimEnd();

    outer.appendChild(inner);
    el.appendChild(outer);
    return inner;
  });

  return lineWrappers;
}

const Showcase = forwardRef<ShowcaseHandle, { entered?: boolean }>(function Showcase(_props, ref) {
  const [active, setActive] = useState(0);
  const [displayed, setDisplayed] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const cooldown = useRef(false);
  const hasEntered = useRef(false);
  const lineWrappersRef = useRef<HTMLSpanElement[]>([]);

  const hideAll = useCallback(() => {
    const card = cardRef.current;
    const title = titleRef.current;
    const para = paraRef.current;
    const meta = metaRef.current;
    if (!card || !title || !para || !meta) return;
    const letters = title.querySelectorAll<HTMLSpanElement>('.letter-inner');
    lineWrappersRef.current = wrapParagraphLines(para);
    gsap.set(card, { x: '110%' });
    gsap.set(letters, { y: '110%' });
    gsap.set(lineWrappersRef.current, { y: '100%' });
    gsap.set(meta, { opacity: 0 });
  }, []);

  const runEnter = useCallback(() => {
    const card = cardRef.current;
    const title = titleRef.current;
    const para = paraRef.current;
    const meta = metaRef.current;
    if (!card || !title || !para || !meta) return;

    lineWrappersRef.current = wrapParagraphLines(para);
    const letters = title.querySelectorAll<HTMLSpanElement>('.letter-inner');
    const lines = lineWrappersRef.current;

    lines.forEach(line => {
      line.style.opacity = '1';
    });

    gsap.set(card, { x: '110%' });
    gsap.set(letters, { y: '110%', opacity: 1 });
    gsap.set(lines, { y: '100%', opacity: 1 });
    gsap.set(meta, { opacity: 0 });

    const tl = gsap.timeline();
    tl.to(card, { x: '0%', duration: ENTER_DUR, ease: EASE })
      .to(letters, { y: '0%', duration: ENTER_DUR * 0.85, ease: EASE, stagger: 0.022 }, '-=0.7')
      .to(lines, { y: '0%', duration: ENTER_DUR * 0.8, ease: EASE, stagger: 0.07 }, '-=0.55')
      .to(meta, { opacity: 1, duration: 0.6, ease: EASE }, '-=0.4');
  }, []);

  const runFirstEnter = useCallback(() => {
    if (hasEntered.current) return;
    hasEntered.current = true;
    lineWrappersRef.current = [];
    setTimeout(() => {
      if (titleRef.current && paraRef.current) {
        lineWrappersRef.current = wrapParagraphLines(paraRef.current);
        lineWrappersRef.current.forEach(line => {
          line.style.opacity = '1';
        });
      }
      runEnter();
    }, 100);
  }, [runEnter]);

  const exitProject = useCallback(() => {
    return new Promise<void>((resolve) => {
      const card = cardRef.current;
      const title = titleRef.current;
      const para = paraRef.current;
      const meta = metaRef.current;
      if (!card || !title || !para || !meta) {
        resolve();
        return;
      }

      const letters = title.querySelectorAll<HTMLSpanElement>('.letter-inner');
      const lines = lineWrappersRef.current;

      gsap.set(letters, { opacity: 0 });
      gsap.set(lines, { opacity: 0 });
      gsap.set(meta, { opacity: 0 });

      const tl = gsap.timeline({
        onComplete: () => resolve(),
      });

      tl.to(card, { x: '-110%', duration: EXIT_DUR, ease: EASE }, 0)
        .to(letters, { y: '-110%', duration: EXIT_DUR * 0.75, ease: EASE, stagger: 0.015 }, 0)
        .to(lines, { y: '-100%', opacity: 0, duration: EXIT_DUR * 0.7, ease: EASE, stagger: 0.05 }, 0)
        .to(meta, { opacity: 0, duration: EXIT_DUR * 0.5, ease: EASE }, 0);
    });
  }, []);

  const goTo = useCallback((next: number): boolean => {
    if (next < 0 || next >= PROJECTS.length) return false;
    if (cooldown.current || next === active) return true;
    cooldown.current = true;

    exitProject().then(() => {
      lineWrappersRef.current = [];
      setActive(next);
      setDisplayed(next);
      requestAnimationFrame(() => {
        if (paraRef.current) {
          lineWrappersRef.current = wrapParagraphLines(paraRef.current);
        }
        cooldown.current = false;
        runEnter();
      });
    });

    return true;
  }, [active, runEnter, exitProject]);

  useImperativeHandle(ref, () => ({
    goTo,
    getActive: () => active,
    getTotal: () => PROJECTS.length,
    runFirstEnter,
  }), [active, goTo, runFirstEnter]);

  useEffect(() => {
    hideAll();
  }, [hideAll]);

  const project = PROJECTS[displayed];

  return (
    <div
      className="relative w-full h-full flex flex-col"
      style={{ background: 'transparent' }}
    >
      <div className="flex-1 flex flex-col md:flex-row items-stretch px-8 md:px-14 pt-24 pb-10 gap-8 md:gap-14 box-border min-h-0">

        <div
          className="shrink-0 flex items-center justify-center md:justify-start"
          style={{ overflow: 'hidden' }}
        >
          <div
            ref={cardRef}
            className="relative"
            style={{
              width: 'clamp(220px, 35vw, 400px)',
              aspectRatio: '2 / 3',
              border: '1px solid rgba(255,255,255,0.25)',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.40) 50%, rgba(255,255,255,0.12) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.25)',
              flexShrink: 0,
              willChange: 'transform',
              overflow: 'hidden',
              padding: '16px',
              boxSizing: 'border-box',
            }}
          >
            {project.imageSrc && (
              <img
                src={project.imageSrc}
                alt={project.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  borderRadius: '4px',
                  filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.4))',
                }}
              />
            )}
            <div className="absolute inset-0 flex items-end justify-start p-5">
              <span
                className="relative text-[0.6rem] tracking-[0.2em] uppercase"
                style={{ color: 'rgba(255,255,255,0.2)' }}
              >
                {project.year}
              </span>
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: 0, left: 0, right: 0,
                height: '40%',
                background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%)',
                pointerEvents: 'none',
              }}
            />
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center min-w-0">

          <div className="flex items-center gap-4 mb-6">
            <span
              className="text-[0.6rem] tracking-[0.25em] uppercase font-mono"
              style={{ color: 'rgba(255,255,255,0.25)' }}
            >
              {project.index} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
          </div>

          <SplitTitle text={project.name} animRef={titleRef} />
          <SplitParagraph text={project.description} animRef={paraRef} />

          <div ref={metaRef} style={{ opacity: 0 }}>
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map(tag => (
                <span
                  key={tag}
                  className="text-[0.65rem] px-3 py-1 tracking-widest uppercase"
                  style={{
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: 'rgba(255,255,255,0.35)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={project.link}
              className="inline-flex items-center gap-2 text-xs tracking-widest uppercase no-underline"
              style={{
                color: 'rgba(255,255,255,0.6)',
                borderBottom: '1px solid rgba(255,255,255,0.2)',
                paddingBottom: '2px',
                transition: 'color 350ms cubic-bezier(0.45,0,0.55,1), border-color 350ms cubic-bezier(0.45,0,0.55,1)',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = '#ffffff';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.6)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.6)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.2)';
              }}
            >
              View project
              <span style={{ fontSize: '0.8em' }}>→</span>
            </a>
          </div>
        </div>
      </div>

      <div
        className="flex-shrink-0 flex items-center justify-between px-8 md:px-14 pb-8"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1rem' }}
      >
        <div className="flex gap-2 items-center">
          {PROJECTS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="cursor-pointer border-none p-0 bg-transparent"
              aria-label={`Project ${i + 1}`}
            >
              <div
                style={{
                  width: i === active ? '24px' : '6px',
                  height: '2px',
                  background: i === active ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.2)',
                  transition: 'all 500ms cubic-bezier(0.45,0,0.55,1)',
                }}
              />
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => active > 0 && goTo(active - 1)}
            className="cursor-pointer border-none bg-transparent p-0 flex items-center justify-center"
            style={{
              width: '36px', height: '36px',
              border: '1px solid rgba(255,255,255,0.12)',
              color: active > 0 ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.15)',
              transition: 'color 350ms cubic-bezier(0.45,0,0.55,1)',
            }}
            disabled={active === 0}
          >
            ←
          </button>
          <button
            onClick={() => active < PROJECTS.length - 1 && goTo(active + 1)}
            className="cursor-pointer border-none bg-transparent p-0 flex items-center justify-center"
            style={{
              width: '36px', height: '36px',
              border: '1px solid rgba(255,255,255,0.12)',
              color: active < PROJECTS.length - 1 ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.15)',
              transition: 'color 350ms cubic-bezier(0.45,0,0.55,1)',
            }}
            disabled={active === PROJECTS.length - 1}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
});

export default Showcase;
