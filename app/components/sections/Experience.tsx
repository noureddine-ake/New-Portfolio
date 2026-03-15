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

export default function Experience() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#162b20',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5rem 3rem',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ maxWidth: '640px', width: '100%' }}>
        <h2
          style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#7aad87',
            margin: '0 0 2.5rem',
            letterSpacing: '-0.01em',
          }}
        >
          Experience
        </h2>

        <div
          style={{
            position: 'relative',
            paddingLeft: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '2.5rem',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: '6px',
              bottom: '6px',
              width: '2px',
              background: 'rgba(122,173,135,0.25)',
              borderRadius: '1px',
            }}
          />

          {JOBS.map(job => (
            <div key={job.company} style={{ position: 'relative' }}>
              <span
                style={{
                  position: 'absolute',
                  left: '-1.875rem',
                  top: '5px',
                  width: '8px',
                  height: '8px',
                  borderRadius: '9999px',
                  background: '#7aad87',
                  flexShrink: 0,
                }}
              />
              <p
                style={{
                  fontSize: '0.7rem',
                  fontFamily: 'monospace',
                  color: '#7aad87',
                  opacity: 0.5,
                  margin: '0 0 0.25rem',
                  letterSpacing: '0.05em',
                }}
              >
                {job.dates}
              </p>
              <h3
                style={{
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: '#7aad87',
                  margin: '0 0 0.2rem',
                }}
              >
                {job.role}
              </h3>
              <p
                style={{
                  fontSize: '0.875rem',
                  color: '#7aad87',
                  opacity: 0.7,
                  margin: '0 0 0.6rem',
                }}
              >
                {job.company}
              </p>
              <p
                style={{
                  fontSize: '0.875rem',
                  color: '#7aad87',
                  opacity: 0.65,
                  lineHeight: 1.65,
                  margin: 0,
                }}
              >
                {job.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
