'use client';

import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import GradualBlur from './GradualBlur';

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

const EASE = 'power2.inOut';

function AboutPopup({ onClose }: { onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<TabId>('intro');
  const circleRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const tlRefs = useRef<Array<gsap.core.Timeline | null>>([]);
  const activeTweenRefs = useRef<Array<gsap.core.Tween | null>>([]);
  const navRef = useRef<HTMLDivElement | null>(null);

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

        gsap.set(circle, { xPercent: -50, scale: 0, transformOrigin: `50% ${originY}px` });

        const label = pill.querySelector<HTMLElement>('.pill-label');
        const labelHover = pill.querySelector<HTMLElement>('.pill-label-hover');

        if (label) gsap.set(label, { y: 0 });
        if (labelHover) gsap.set(labelHover, { y: h + 12, opacity: 0 });

        tlRefs.current[index]?.kill();
        const tl = gsap.timeline({ paused: true });

        tl.to(circle, { scale: 1.2, xPercent: -50, duration: 2.6, ease: EASE, overwrite: 'auto' }, 0);
        if (label) tl.to(label, { y: -(h + 8), duration: 2.6, ease: EASE, overwrite: 'auto' }, 0);
        if (labelHover) {
          gsap.set(labelHover, { y: Math.ceil(h + 100), opacity: 0 });
          tl.to(labelHover, { y: 0, opacity: 1, duration: 2.6, ease: EASE, overwrite: 'auto' }, 0);
        }

        tlRefs.current[index] = tl;
      });
    };

    layout();
    window.addEventListener('resize', layout);
    if (document.fonts) document.fonts.ready.then(layout).catch(() => {});

    if (navRef.current) {
      gsap.set(navRef.current, { opacity: 0, y: 10 });
      gsap.to(navRef.current, { opacity: 1, y: 0, duration: 1.1, ease: EASE, delay: 0.15 });
    }

    return () => window.removeEventListener('resize', layout);
  }, []);

  const handleEnter = (i: number) => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(tl.duration(), { duration: 0.6, ease: EASE, overwrite: 'auto' });
  };

  const handleLeave = (i: number) => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(0, { duration: 0.5, ease: EASE, overwrite: 'auto' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      <div
        style={{
          width: '90%',
          height: '100%',
          position: 'relative',
          borderRadius: '1.5rem',
          overflow: 'hidden',
          background: 'rgba(10, 10, 12, 0.55)',
          backdropFilter: 'blur(24px) saturate(160%)',
          WebkitBackdropFilter: 'blur(24px) saturate(160%)',
          border: '1px solid rgba(255,255,255,0.07)',
          boxShadow: '0 0 80px 0 rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)',
          display: 'flex',
          flexDirection: 'column',
        }}
        onClick={e => e.stopPropagation()}
      >
        <GradualBlur position="top" height="6rem" strength={2.5} divCount={7} curve="ease-out" zIndex={10} />
        <GradualBlur position="bottom" height="6rem" strength={2.5} divCount={7} curve="ease-out" zIndex={10} />

        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            zIndex: 20,
            width: '2rem',
            height: '2rem',
            display: 'grid',
            placeItems: 'center',
            borderRadius: '9999px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.10)',
            color: 'rgba(255,255,255,0.5)',
            cursor: 'pointer',
            fontSize: '0.8rem',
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
          ✕
        </button>

        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            paddingTop: '4.5rem',
            paddingBottom: '7rem',
            paddingLeft: '2.5rem',
            paddingRight: '2.5rem',
          }}
        >
          {activeTab === 'intro' && (
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
              <h2
                style={{
                  fontSize: '2.25rem',
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.92)',
                  letterSpacing: '0.02em',
                  marginBottom: '1.5rem',
                  lineHeight: 1.15,
                }}
              >
                Noureddine Akebli
              </h2>
              <p
                style={{
                  fontSize: '1.0625rem',
                  lineHeight: 1.75,
                  color: 'rgba(255,255,255,0.55)',
                  marginBottom: '1.25rem',
                }}
              >
                Software engineer based in Morocco. I build interfaces and systems that are fast,
                honest, and well-crafted — from React frontends to C HTTP servers. I care about
                the details: the right abstraction, the clean API, the animation that doesn't
                overstay its welcome.
              </p>
              <p
                style={{
                  fontSize: '1.0625rem',
                  lineHeight: 1.75,
                  color: 'rgba(255,255,255,0.55)',
                  marginBottom: '2.5rem',
                }}
              >
                Currently building CatchUp at KnovaDev — a B2B platform connecting talent with
                the right opportunities. Trained at 1337 / 42 Network, where projects like a
                full HTTP server in C++ and a Unix shell are table stakes.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['TypeScript', 'React', 'Next.js', 'NestJS', 'Node.js', 'C / C++', 'Python', 'Docker', 'WebGL', 'PostgreSQL'].map(tag => (
                  <span
                    key={tag}
                    style={{
                      padding: '5px 13px',
                      borderRadius: '9999px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.09)',
                      fontSize: '0.8125rem',
                      fontWeight: 500,
                      letterSpacing: '0.03em',
                      color: 'rgba(255,255,255,0.55)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'showcase' && (
            <div style={{ maxWidth: '680px', margin: '0 auto' }}>
              <h2
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.92)',
                  letterSpacing: '0.02em',
                  marginBottom: '1.75rem',
                }}
              >
                Projects
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  {
                    name: 'Matcha',
                    desc: 'Dating web app with real-time chat, matching algorithm, and geolocation.',
                    stack: ['Next.js', 'Express.js', 'PostgreSQL', 'WebSockets'],
                    href: 'https://github.com/noureddine-ake/Matcha',
                  },
                  {
                    name: 'ft_transcendence',
                    desc: 'Multiplayer ping pong with user profiles, friends list, and live tournaments.',
                    stack: ['Next.js', 'Django', 'WebSockets'],
                    href: 'https://github.com/yappg/ft_transcendence',
                  },
                  {
                    name: 'Web Server',
                    desc: 'HTTP/1.1 server built from scratch in C++ with JSON config and CGI support.',
                    stack: ['C++'],
                    href: 'https://github.com/noureddine-ake/webserv',
                  },
                  {
                    name: 'Inception',
                    desc: 'Containerized multi-service infrastructure orchestrated with Docker Compose.',
                    stack: ['Docker'],
                    href: 'https://github.com/noureddine-ake/Inception',
                  },
                  {
                    name: 'MiniShell',
                    desc: 'Unix shell supporting command parsing, pipelines, and I/O redirections.',
                    stack: ['C'],
                    href: 'https://github.com/noureddine-ake/MiniShell',
                  },
                ].map(project => (
                  <div
                    key={project.name}
                    style={{
                      padding: '18px 20px',
                      borderRadius: '14px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      transition: 'background 400ms cubic-bezier(0.45,0,0.55,1)',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'; }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '1rem', fontWeight: 600, color: 'rgba(255,255,255,0.88)', letterSpacing: '0.01em' }}>
                        {project.name}
                      </span>
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: '0.8125rem',
                          color: 'rgba(255,255,255,0.35)',
                          textDecoration: 'none',
                          transition: 'color 350ms cubic-bezier(0.45,0,0.55,1)',
                        }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.75)'; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.35)'; }}
                        onClick={e => e.stopPropagation()}
                      >
                        ↗ GitHub
                      </a>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, margin: 0 }}>
                      {project.desc}
                    </p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {project.stack.map(t => (
                        <span
                          key={t}
                          style={{
                            fontSize: '0.75rem',
                            padding: '2px 9px',
                            borderRadius: '9999px',
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            color: 'rgba(255,255,255,0.4)',
                            letterSpacing: '0.03em',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'experience' && (
            <div style={{ maxWidth: '620px', margin: '0 auto' }}>
              <h2
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.92)',
                  letterSpacing: '0.02em',
                  marginBottom: '0.5rem',
                }}
              >
                Experience
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {[
                  {
                    role: 'Full-Stack Developer',
                    company: 'KnovaDev',
                    location: 'Canada · Remote',
                    dates: 'Nov 2025 – Present',
                    points: [
                      'Building CatchUp — a B2B talent-recruiter platform using Next.js, NestJS, and TypeScript.',
                    ],
                  },
                  {
                    role: 'Software Developer',
                    company: 'CyberGenix',
                    location: 'France · Remote',
                    dates: 'Mar 2025 – Oct 2025',
                    points: [
                      'Frontend development and unit testing (Jest), CI/CD pipelines on GitLab.',
                    ],
                  },
                  {
                    role: 'Frontend Developer',
                    company: 'Neurtask by Gaddr',
                    location: 'Sweden · Remote',
                    dates: 'Oct 2024 – Mar 2025',
                    points: [
                      'Responsive UIs with React, TypeScript, TailwindCSS; Django for backend APIs.',
                    ],
                  },
                  {
                    role: 'IT Support Intern',
                    company: 'Al Akhawayn University',
                    location: 'Ifrane, Morocco',
                    dates: 'Jun–Jul 2021, May–Jul 2022',
                    points: [
                      'Built a Java desktop app to manage lost-and-found items for the Security Dept.',
                    ],
                  },
                ].map((job, i, arr) => (
                  <div
                    key={job.company}
                    style={{
                      display: 'flex',
                      gap: '20px',
                      paddingBottom: i < arr.length - 1 ? '28px' : '0',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        paddingTop: '6px',
                        flexShrink: 0,
                      }}
                    >
                      <div
                        style={{
                          width: '7px',
                          height: '7px',
                          borderRadius: '9999px',
                          background: 'rgba(255,255,255,0.25)',
                          flexShrink: 0,
                        }}
                      />
                      {i < arr.length - 1 && (
                        <div
                          style={{
                            flex: 1,
                            width: '1px',
                            background: 'rgba(255,255,255,0.08)',
                            marginTop: '6px',
                          }}
                        />
                      )}
                    </div>
                    <div style={{ paddingBottom: '4px' }}>
                      <div style={{ fontSize: '1rem', fontWeight: 600, color: 'rgba(255,255,255,0.88)', letterSpacing: '0.01em', marginBottom: '3px' }}>
                        {job.role}
                      </div>
                      <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.45)', marginBottom: '2px' }}>
                        {job.company} · {job.location}
                      </div>
                      <div style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.28)', marginBottom: '8px', letterSpacing: '0.02em' }}>
                        {job.dates}
                      </div>
                      {job.points.map(pt => (
                        <p key={pt} style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.65, margin: 0 }}>
                          {pt}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', margin: '2rem 0' }} />

              <h2
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.92)',
                  letterSpacing: '0.02em',
                  marginBottom: '0.5rem',
                }}
              >
                Education
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {[
                  {
                    degree: 'Software Engineering',
                    school: '1337 Coding School (42 Network)',
                    dates: '2022 – Present',
                  },
                  {
                    degree: 'Software Development — DUT',
                    school: 'ESTM, Moulay Ismail University',
                    dates: '2020 – 2022',
                  },
                ].map((edu, i, arr) => (
                  <div
                    key={edu.school}
                    style={{
                      display: 'flex',
                      gap: '20px',
                      paddingBottom: i < arr.length - 1 ? '24px' : '0',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        paddingTop: '6px',
                        flexShrink: 0,
                      }}
                    >
                      <div
                        style={{
                          width: '7px',
                          height: '7px',
                          borderRadius: '9999px',
                          background: 'rgba(255,255,255,0.25)',
                          flexShrink: 0,
                        }}
                      />
                      {i < arr.length - 1 && (
                        <div
                          style={{
                            flex: 1,
                            width: '1px',
                            background: 'rgba(255,255,255,0.08)',
                            marginTop: '6px',
                          }}
                        />
                      )}
                    </div>
                    <div>
                      <div style={{ fontSize: '1rem', fontWeight: 600, color: 'rgba(255,255,255,0.88)', marginBottom: '3px' }}>
                        {edu.degree}
                      </div>
                      <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.45)', marginBottom: '2px' }}>
                        {edu.school}
                      </div>
                      <div style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.28)', letterSpacing: '0.02em' }}>
                        {edu.dates}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div style={{ maxWidth: '520px', margin: '0 auto' }}>
              <h2
                style={{
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.92)',
                  letterSpacing: '0.02em',
                  marginBottom: '1.25rem',
                  lineHeight: 1.2,
                }}
              >
                Let's work together.
              </h2>
              <p
                style={{
                  fontSize: '1.0625rem',
                  lineHeight: 1.75,
                  color: 'rgba(255,255,255,0.5)',
                  marginBottom: '2.5rem',
                }}
              >
                I'm open to new opportunities — full-time, contract, or consulting.
                If you're building something interesting, I'd love to hear about it.
              </p>
              <a
                href="mailto:akeblinoureddine@gmail.com"
                style={{
                  display: 'block',
                  padding: '18px 24px',
                  borderRadius: '14px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  color: 'rgba(255,255,255,0.88)',
                  textDecoration: 'none',
                  fontSize: '1rem',
                  fontWeight: 500,
                  letterSpacing: '0.02em',
                  marginBottom: '1rem',
                  transition: 'background 400ms cubic-bezier(0.45,0,0.55,1), border-color 400ms cubic-bezier(0.45,0,0.55,1)',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = 'rgba(255,255,255,0.10)';
                  el.style.borderColor = 'rgba(255,255,255,0.18)';
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = 'rgba(255,255,255,0.06)';
                  el.style.borderColor = 'rgba(255,255,255,0.10)';
                }}
              >
                akeblinoureddine@gmail.com
              </a>
              <div style={{ display: 'flex', gap: '10px' }}>
                {[
                  { label: 'GitHub', href: 'https://github.com/noureddine-ake' },
                  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/noureddine-akebli' },
                ].map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    style={{
                      padding: '10px 20px',
                      borderRadius: '9999px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: 'rgba(255,255,255,0.45)',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      letterSpacing: '0.03em',
                      transition: 'background 400ms cubic-bezier(0.45,0,0.55,1), color 400ms cubic-bezier(0.45,0,0.55,1)',
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.background = 'rgba(255,255,255,0.09)';
                      el.style.color = 'rgba(255,255,255,0.8)';
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.background = 'rgba(255,255,255,0.04)';
                      el.style.color = 'rgba(255,255,255,0.45)';
                    }}
                  >
                    ↗ {link.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div
          ref={navRef}
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 20,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              borderRadius: '9999px',
              background: 'rgba(8, 8, 10, 0.75)',
              backdropFilter: 'blur(20px) saturate(160%)',
              WebkitBackdropFilter: 'blur(20px) saturate(160%)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 4px 40px rgba(0,0,0,0.5)',
              padding: '5px',
              gap: '5px',
              height: '52px',
            }}
          >
            {ABOUT_TABS.map((tab, i) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={el => { circleRefs.current[i] = null; (el as unknown as HTMLSpanElement | null) && (circleRefs.current[i] = el?.querySelector('.hover-circle') ?? null); }}
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    paddingLeft: '24px',
                    paddingRight: '24px',
                    borderRadius: '9999px',
                    background: isActive ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.05)',
                    border: isActive ? '1px solid rgba(255,255,255,0.14)' : '1px solid transparent',
                    color: isActive ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.45)',
                    fontSize: '15px',
                    fontWeight: 500,
                    letterSpacing: '0.06em',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'color 450ms cubic-bezier(0.45,0,0.55,1), background 450ms cubic-bezier(0.45,0,0.55,1), border-color 450ms cubic-bezier(0.45,0,0.55,1)',
                  }}
                  onMouseEnter={() => handleEnter(i)}
                  onMouseLeave={() => handleLeave(i)}
                  onClick={() => setActiveTab(tab.id)}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <span
                    className="hover-circle"
                    style={{
                      position: 'absolute',
                      left: '50%',
                      bottom: 0,
                      borderRadius: '9999px',
                      background: 'rgba(255,255,255,0.07)',
                      pointerEvents: 'none',
                      willChange: 'transform',
                    }}
                    aria-hidden="true"
                    ref={el => { circleRefs.current[i] = el; }}
                  />
                  <span
                    style={{
                      position: 'relative',
                      display: 'inline-block',
                      lineHeight: 1,
                      zIndex: 2,
                    }}
                  >
                    <span
                      className="pill-label"
                      style={{ position: 'relative', display: 'inline-block', lineHeight: 1, zIndex: 2, willChange: 'transform' }}
                    >
                      {tab.label}
                    </span>
                    <span
                      className="pill-label-hover"
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        display: 'inline-block',
                        zIndex: 3,
                        color: 'rgba(255,255,255,0.95)',
                        willChange: 'transform, opacity',
                      }}
                      aria-hidden="true"
                    >
                      {tab.label}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContentSection({ activeSection, onClose }: ContentSectionProps) {
  if (!activeSection) return null;

  if (activeSection === '#about') {
    return <AboutPopup onClose={onClose} />;
  }

  const sections: Record<string, { title: string; content: React.ReactNode }> = {
    '#crafty': {
      title: 'Crafty',
      content: (
        <div className="space-y-4">
          <p className="text-lg leading-relaxed text-zinc-300">
            <span className="font-semibold text-white">Crafty</span> is an open source project focused on
            providing a collection of high-quality, accessible, and customizable frontend components for the
            React ecosystem.
          </p>
          <p className="text-lg leading-relaxed text-zinc-300">
            The goal is to give developers building blocks they can drop into any project — no lock-in,
            no bloat, just clean primitives that work.
          </p>
          <div className="mt-4 flex gap-4">
            <a
              href="https://github.com/akebli"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              ↗ View on GitHub
            </a>
          </div>
        </div>
      ),
    },
    '#opensource': {
      title: 'Open Source Components',
      content: (
        <div className="space-y-4">
          <p className="text-lg leading-relaxed text-zinc-300">
            A curated showcase of open source frontend components — from interactive 3D menus (like this one!)
            to data visualization tools, form primitives, and animation utilities.
          </p>
          <p className="text-lg leading-relaxed text-zinc-300">
            Each component is built with accessibility, performance, and developer experience in mind.
            All code is open, forkable, and yours to use.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { name: 'Infinite Menu', desc: 'WebGL-powered 3D globe menu', tag: 'WebGL' },
              { name: 'More coming soon', desc: 'Stay tuned for more components', tag: 'WIP' },
            ].map(item => (
              <div key={item.name} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-medium text-white">{item.name}</span>
                  <span className="rounded-full bg-cyan-400/20 px-2 py-0.5 text-xs text-cyan-300">{item.tag}</span>
                </div>
                <p className="text-sm text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  };

  const section = sections[activeSection];
  if (!section) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl rounded-t-3xl bg-zinc-900 p-6 shadow-2xl sm:rounded-3xl sm:p-8 max-h-[85vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute right-6 top-6 grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          aria-label="Close"
        >
          ✕
        </button>
        <h2 className="mb-6 text-3xl font-black text-white">{section.title}</h2>
        {section.content}
      </div>
    </div>
  );
}
