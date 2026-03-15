export default function WhoIAm() {
  const stack = [
    'TypeScript', 'React', 'Next.js', 'Node.js',
    'Python', 'PostgreSQL', 'Docker', 'AWS',
  ];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#1a2e1a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5rem 3rem',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ maxWidth: '640px', width: '100%' }}>
        <h1
          style={{
            fontSize: '2.25rem',
            fontWeight: 700,
            color: '#a8c5a0',
            margin: '0 0 0.25rem',
            letterSpacing: '-0.01em',
            lineHeight: 1.1,
          }}
        >
          Noureddine Akebli
        </h1>
        <p
          style={{
            fontSize: '1rem',
            color: '#a8c5a0',
            opacity: 0.55,
            margin: '0 0 2rem',
            letterSpacing: '0.04em',
          }}
        >
          Full-Stack Engineer
        </p>

        <p
          style={{
            fontSize: '1rem',
            color: '#a8c5a0',
            opacity: 0.8,
            lineHeight: 1.75,
            maxWidth: '60ch',
            margin: '0 0 2.5rem',
          }}
        >
          I build thoughtful digital products — from clean, performant frontends to
          reliable, well-structured backends. I care about the details: the feel of
          an interaction, the clarity of an API, the maintainability of a codebase.
          Currently open to new opportunities and interesting problems.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {stack.map(tech => (
            <span
              key={tech}
              style={{
                fontSize: '0.75rem',
                padding: '4px 12px',
                borderRadius: '9999px',
                background: 'rgba(168,197,160,0.12)',
                border: '1px solid rgba(168,197,160,0.25)',
                color: '#a8c5a0',
                letterSpacing: '0.03em',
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
