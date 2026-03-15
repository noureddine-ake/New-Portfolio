'use client';
import React from 'react';

interface ContentSectionProps {
  activeSection: string | null;
  onClose: () => void;
}

const sections: Record<string, { title: string; content: React.ReactNode }> = {
  '#about': {
    title: 'About me',
    content: (
      <div className="space-y-4">
        <p className="text-lg leading-relaxed text-zinc-300">
          Hi, I&apos;m a frontend developer passionate about crafting beautiful, interactive user interfaces.
          I specialize in React and TypeScript, with a focus on open source component libraries.
        </p>
        <p className="text-lg leading-relaxed text-zinc-300">
          I believe great UX is built on small, composable pieces — carefully designed and thoroughly tested.
          When I&apos;m not shipping code, I&apos;m exploring new rendering techniques and pushing the boundaries
          of what&apos;s possible in the browser.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {['React', 'TypeScript', 'Next.js', 'WebGL', 'Tailwind CSS', 'Open Source'].map(skill => (
            <li
              key={skill}
              className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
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
            <div
              key={item.name}
              className="rounded-xl border border-white/10 bg-white/5 p-4"
            >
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

export default function ContentSection({ activeSection, onClose }: ContentSectionProps) {
  if (!activeSection || !sections[activeSection]) return null;

  const { title, content } = sections[activeSection];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl rounded-t-3xl bg-zinc-900 p-6 shadow-2xl sm:rounded-3xl sm:p-8 max-h-[85vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute right-6 top-6 grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          aria-label="Close"
        >
          ✕
        </button>

        <h2 className="mb-6 text-3xl font-black text-white">{title}</h2>
        {content}
      </div>
    </div>
  );
}
