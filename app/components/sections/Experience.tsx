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
      className="w-full h-full flex items-center justify-center px-12 py-20 box-border"
      style={{ background: '#162b20' }}
    >
      <div className="w-full max-w-xl">
        <h2
          className="text-2xl font-bold mb-10 tracking-tight"
          style={{ color: '#7aad87' }}
        >
          Experience
        </h2>

        <div className="relative pl-7 flex flex-col gap-10">
          <div
            className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-sm"
            style={{ background: 'rgba(122,173,135,0.25)' }}
          />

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
  );
}
