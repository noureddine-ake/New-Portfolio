'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const JOBS = [
  {
    role: 'Senior Software Engineer',
    company: 'Acme Corp',
    dates: '2022 – Present',
    description: 'Led development of the core product platform, improving performance and reliability across the full stack.',
  },
  {
    role: 'Full-Stack Developer',
    company: 'Startup XYZ',
    dates: '2020 – 2022',
    description: 'Built features end-to-end in a fast-paced environment, from API design to frontend delivery.',
  },
  {
    role: 'Junior Developer',
    company: 'Agency Co.',
    dates: '2018 – 2020',
    description: 'Developed client-facing web applications and internal tools for a range of industries.',
  },
];

export default function Experience({ entered = false }: { entered?: boolean }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const entriesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!entered) return;
    const entries = Array.from(entriesRef.current?.children ?? []);
    gsap.set(headingRef.current, { y: 40, opacity: 0 });
    gsap.set(lineRef.current, { scaleY: 0, transformOrigin: 'top center' });
    gsap.set(entries, { y: 30, opacity: 0 });
    const tl = gsap.timeline();
    tl.to(headingRef.current, { y: 0, opacity: 1, duration: 1.0, ease: 'power2.inOut' })
      .to(lineRef.current, { scaleY: 1, duration: 1.0, ease: 'power2.inOut' }, '-=0.5')
      .to(entries, { y: 0, opacity: 1, duration: 0.9, ease: 'power2.inOut', stagger: 0.12 }, '-=0.6');
  }, [entered]);

  return (
    <div
      className="w-full h-full flex items-center justify-center px-12 py-20 box-border"
      style={{ background: '#162b20' }}
    >
      <div className="w-full max-w-xl">
        <h2
          ref={headingRef}
          className="text-2xl font-bold mb-10 tracking-tight"
          style={{ color: '#7aad87' }}
        >
          Experience
        </h2>

        <div className="relative pl-7">
          <div
            ref={lineRef}
            className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-sm"
            style={{ background: 'rgba(122,173,135,0.25)' }}
          />

          <div ref={entriesRef} className="flex flex-col gap-10">
            {JOBS.map(job => (
              <div key={job.company} className="relative">
                <span
                  className="absolute -left-[1.875rem] top-1.5 w-2 h-2 rounded-full shrink-0"
                  style={{ background: '#7aad87' }}
                />
                <p
                  className="text-[0.7rem] font-mono mb-1 tracking-widest"
                  style={{ color: '#7aad87', opacity: 0.5 }}
                >
                  {job.dates}
                </p>
                <h3
                  className="text-base font-semibold mb-0.5"
                  style={{ color: '#7aad87' }}
                >
                  {job.role}
                </h3>
                <p
                  className="text-sm mb-2.5"
                  style={{ color: '#7aad87', opacity: 0.7 }}
                >
                  {job.company}
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: '#7aad87', opacity: 0.65 }}
                >
                  {job.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
