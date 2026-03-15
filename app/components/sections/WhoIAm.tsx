'use client';

export default function WhoIAm() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#1a2e1a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <span
        style={{
          fontSize: '1.5rem',
          fontWeight: 600,
          letterSpacing: '0.08em',
          color: '#a8c5a0',
          textTransform: 'uppercase',
        }}
      >
        who i am
      </span>
    </div>
  );
}
