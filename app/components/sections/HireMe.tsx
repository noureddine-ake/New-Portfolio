'use client';

import { useState } from 'react';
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

  const base: React.CSSProperties = {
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
      <label
        style={{
          fontSize: '0.75rem',
          color: '#5c9e6e',
          opacity: 0.6,
          letterSpacing: '0.04em',
        }}
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={4}
          style={base}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      ) : (
        <input
          type={type}
          style={base}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      )}
    </div>
  );
}

export default function HireMe() {
  const [btnHovered, setBtnHovered] = useState(false);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#0f2318',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5rem 3rem',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          maxWidth: '720px',
          width: '100%',
          display: 'flex',
          gap: '4rem',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
        }}
      >
        <div style={{ flex: '1 1 240px' }}>
          <h2
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              color: '#5c9e6e',
              margin: '0 0 0.5rem',
              letterSpacing: '-0.01em',
            }}
          >
            Let's work together
          </h2>
          <p
            style={{
              fontSize: '0.9rem',
              color: '#5c9e6e',
              opacity: 0.6,
              lineHeight: 1.65,
              margin: '0 0 2rem',
            }}
          >
            Open to freelance projects, full-time roles, and interesting collaborations.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {LINKS.map(({ icon: Icon, label, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  color: '#5c9e6e',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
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

        <div
          style={{ flex: '1 1 280px', display: 'flex', flexDirection: 'column', gap: '1rem' }}
        >
          <form
            onSubmit={e => e.preventDefault()}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <InputField label="Name" />
            <InputField label="Email" type="email" />
            <InputField label="Message" multiline />
            <button
              type="submit"
              onMouseEnter={() => setBtnHovered(true)}
              onMouseLeave={() => setBtnHovered(false)}
              style={{
                width: '100%',
                background: btnHovered ? 'rgba(92,158,110,0.25)' : 'rgba(92,158,110,0.15)',
                border: '1px solid rgba(92,158,110,0.3)',
                color: '#5c9e6e',
                padding: '0.75rem',
                borderRadius: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: 600,
                letterSpacing: '0.04em',
                cursor: 'pointer',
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
