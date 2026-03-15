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
      className="rounded-2xl flex flex-col gap-3 p-6 cursor-default"
      style={{
        background: hovered ? 'rgba(144,184,153,0.12)' : 'rgba(144,184,153,0.07)',
        border: '1px solid rgba(144,184,153,0.15)',
        transition: 'background 450ms cubic-bezier(0.45,0,0.55,1)',
      }}
    >
      <h3
        className="text-base font-semibold m-0 tracking-wide"
        style={{ color: '#90b899' }}
      >
        {name}
      </h3>
      <p
        className="text-sm leading-relaxed m-0 grow"
        style={{ color: '#90b899', opacity: 0.7 }}
      >
        {description}
      </p>
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {tags.map(tag => (
            <span
              key={tag}
              className="text-[0.7rem] px-2.5 py-0.5 rounded-full tracking-wide"
              style={{
                background: 'rgba(144,184,153,0.1)',
                border: '1px solid rgba(144,184,153,0.2)',
                color: '#90b899',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
        <span
          className="text-[0.8rem] whitespace-nowrap tracking-wide"
          style={{ color: '#90b899', opacity: 0.5 }}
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
      className="w-full h-full flex items-center justify-center px-12 py-20 box-border"
      style={{ background: '#1e3328' }}
    >
      <div className="w-full max-w-2xl">
        <h2
          className="text-2xl font-bold mb-8 tracking-tight"
          style={{ color: '#90b899' }}
        >
          Selected Work
        </h2>
        <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
          {PROJECTS.map(p => (
            <ProjectCard key={p.name} {...p} />
          ))}
        </div>
      </div>
    </div>
  );
}
