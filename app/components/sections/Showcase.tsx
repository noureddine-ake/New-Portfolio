'use client';

import { useState } from 'react';

const PROJECTS = [
  {
    name: 'Project Alpha',
    description: 'A real-time collaboration tool built for distributed teams who need speed and clarity.',
    tags: ['Next.js', 'WebSockets'],
  },
  {
    name: 'Project Beta',
    description: 'An open-source CLI that automates deployment pipelines across cloud providers.',
    tags: ['Node.js', 'Docker'],
  },
  {
    name: 'Project Gamma',
    description: 'A data visualization dashboard for monitoring system health at a glance.',
    tags: ['React', 'PostgreSQL'],
  },
  {
    name: 'Project Delta',
    description: 'A lightweight CMS tailored for technical writers who prefer markdown.',
    tags: ['TypeScript', 'AWS'],
  },
];

function ProjectCard({ name, description, tags }: { name: string; description: string; tags: string[] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: '1rem',
        background: hovered ? 'rgba(144,184,153,0.12)' : 'rgba(144,184,153,0.07)',
        border: '1px solid rgba(144,184,153,0.15)',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        transition: 'background 450ms cubic-bezier(0.45,0,0.55,1)',
        cursor: 'default',
      }}
    >
      <h3
        style={{
          fontSize: '1rem',
          fontWeight: 600,
          color: '#90b899',
          margin: 0,
          letterSpacing: '0.02em',
        }}
      >
        {name}
      </h3>
      <p
        style={{
          fontSize: '0.875rem',
          color: '#90b899',
          opacity: 0.7,
          lineHeight: 1.65,
          margin: 0,
          flexGrow: 1,
        }}
      >
        {description}
      </p>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
        }}
      >
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {tags.map(tag => (
            <span
              key={tag}
              style={{
                fontSize: '0.7rem',
                padding: '3px 10px',
                borderRadius: '9999px',
                background: 'rgba(144,184,153,0.1)',
                border: '1px solid rgba(144,184,153,0.2)',
                color: '#90b899',
                letterSpacing: '0.03em',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
        <span
          style={{
            fontSize: '0.8rem',
            color: '#90b899',
            opacity: 0.5,
            whiteSpace: 'nowrap',
            letterSpacing: '0.02em',
          }}
        >
          View →
        </span>
      </div>
    </div>
  );
}

export default function Showcase() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#1e3328',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5rem 3rem',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ maxWidth: '720px', width: '100%' }}>
        <h2
          style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#90b899',
            margin: '0 0 2rem',
            letterSpacing: '-0.01em',
          }}
        >
          Selected Work
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {PROJECTS.map(p => (
            <ProjectCard key={p.name} {...p} />
          ))}
        </div>
      </div>
    </div>
  );
}
