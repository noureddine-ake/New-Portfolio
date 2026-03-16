'use client';

import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Mail, Linkedin, Github } from 'lucide-react';

const LINKS = [
  { icon: Mail, label: 'hello@example.com', href: 'mailto:hello@example.com' },
  { icon: Linkedin, label: 'linkedin.com/in/placeholder', href: 'https://linkedin.com/in/placeholder' },
  { icon: Github, label: 'github.com/placeholder', href: 'https://github.com/placeholder' },
];

function InputField({
  label,
  type = 'text',
  multiline = false,
}: {
  label: string;
  type?: string;
  multiline?: boolean;
}) {
  const [focused, setFocused] = useState(false);

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'rgba(92,158,110,0.08)',
    border: `1px solid ${focused ? 'rgba(92,158,110,0.5)' : 'rgba(92,158,110,0.2)'}`,
    borderRadius: '0.5rem',
    padding: '0.75rem 1rem',
    color: '#5c9e6e',
    fontSize: '0.875rem',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 350ms cubic-bezier(0.45,0,0.55,1)',
    resize: 'none',
    fontFamily: 'inherit',
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label
        className="text-xs tracking-widest"
        style={{ color: '#5c9e6e', opacity: 0.6 }}
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={4}
          style={inputStyle}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      ) : (
        <input
          type={type}
          style={inputStyle}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      )}
    </div>
  );
}

export default function HireMe({ entered = false }: { entered?: boolean }) {
  const [btnHovered, setBtnHovered] = useState(false);
  const leftRef = useRef<HTMLDivElement>(null);
  const formColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!entered) return;
    gsap.set(leftRef.current, { x: -30, opacity: 0 });
    gsap.set(formColRef.current, { x: 30, opacity: 0 });
    const tl = gsap.timeline();
    tl.to(leftRef.current, { x: 0, opacity: 1, duration: 1.0, ease: 'power2.inOut' })
      .to(formColRef.current, { x: 0, opacity: 1, duration: 1.0, ease: 'power2.inOut' }, '-=0.7');
  }, [entered]);

  return (
    <div
      className="w-full h-full flex items-center justify-center px-12 py-20 box-border"
      style={{ background: '#0f2318' }}
    >
      <div className="w-full max-w-2xl flex flex-wrap gap-16 items-start">
        <div ref={leftRef} className="flex-1 min-w-60">
          <h2
            className="text-2xl font-bold mb-2 tracking-tight"
            style={{ color: '#5c9e6e' }}
          >
            Let's work together
          </h2>
          <p
            className="text-sm leading-relaxed mb-8"
            style={{ color: '#5c9e6e', opacity: 0.6 }}
          >
            Open to freelance projects, full-time roles, and interesting collaborations.
          </p>

          <div className="flex flex-col gap-4">
            {LINKS.map(({ icon: Icon, label, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 no-underline text-sm"
                style={{
                  color: '#5c9e6e',
                  transition: 'opacity 450ms cubic-bezier(0.45,0,0.55,1)',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '0.6'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
              >
                <Icon size={16} strokeWidth={1.75} />
                {label}
              </a>
            ))}
          </div>
        </div>

        <div ref={formColRef} className="flex-1 min-w-[280px]">
          <form
            onSubmit={e => e.preventDefault()}
            className="flex flex-col gap-4"
          >
            <InputField label="Name" />
            <InputField label="Email" type="email" />
            <InputField label="Message" multiline />
            <button
              type="submit"
              onMouseEnter={() => setBtnHovered(true)}
              onMouseLeave={() => setBtnHovered(false)}
              className="w-full rounded-lg text-sm font-semibold tracking-widest cursor-pointer py-3"
              style={{
                background: btnHovered ? 'rgba(92,158,110,0.25)' : 'rgba(92,158,110,0.15)',
                border: '1px solid rgba(92,158,110,0.3)',
                color: '#5c9e6e',
                transition: 'background 450ms cubic-bezier(0.45,0,0.55,1)',
                fontFamily: 'inherit',
              }}
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
