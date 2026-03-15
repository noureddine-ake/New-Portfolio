export default function WhoIAm() {
  const stack = [
    'TypeScript', 'React', 'Next.js', 'Node.js',
    'Python', 'PostgreSQL', 'Docker', 'AWS',
  ];

  return (
    <div
      className="w-full h-full flex items-center justify-center px-12 py-20 box-border"
      style={{ background: '#1a2e1a' }}
    >
      <div className="w-full max-w-xl">
        <h1
          className="text-4xl font-bold leading-tight tracking-tight mb-1"
          style={{ color: '#a8c5a0' }}
        >
          Noureddine Akebli
        </h1>
        <p
          className="text-base mb-8 tracking-widest"
          style={{ color: '#a8c5a0', opacity: 0.55 }}
        >
          Full-Stack Engineer
        </p>

        <p
          className="text-base leading-relaxed mb-10 max-w-[60ch]"
          style={{ color: '#a8c5a0', opacity: 0.8 }}
        >
          I build thoughtful digital products — from clean, performant frontends to
          reliable, well-structured backends. I care about the details: the feel of
          an interaction, the clarity of an API, the maintainability of a codebase.
          Currently open to new opportunities and interesting problems.
        </p>

        <div className="flex flex-wrap gap-2">
          {stack.map(tech => (
            <span
              key={tech}
              className="text-xs px-3 py-1 rounded-full tracking-wide"
              style={{
                background: 'rgba(168,197,160,0.12)',
                border: '1px solid rgba(168,197,160,0.25)',
                color: '#a8c5a0',
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
