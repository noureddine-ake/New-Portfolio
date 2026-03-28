'use client';

import { useRef, useEffect, useState, useMemo, useId } from 'react';
import { gsap } from 'gsap';

interface CurvedLoopProps {
  marqueeText: string;
  speed?: number;
  className?: string;
  curveAmount?: number;
  direction?: 'left' | 'right';
  interactive?: boolean;
  color?: string;
  fontSize?: string;
}

function CurvedLoop({
  marqueeText = '',
  speed = 2,
  className,
  curveAmount = 400,
  direction = 'left',
  interactive = true,
  color = '#ffffff',
  fontSize = '6rem',
}: CurvedLoopProps) {
  const text = useMemo(() => {
    const hasTrailing = /\s|\u00A0$/.test(marqueeText);
    return (hasTrailing ? marqueeText.replace(/\s+$/, '') : marqueeText) + '\u00A0';
  }, [marqueeText]);

  const measureRef = useRef<SVGTextElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [spacing, setSpacing] = useState(0);
  const [offset, setOffset] = useState(0);
  const uid = useId();
  const pathId = `curve-${uid}`;
  const pathD = `M-100,40 Q500,${40 + curveAmount} 1540,40`;

  const dragRef = useRef(false);
  const lastXRef = useRef(0);
  const dirRef = useRef(direction);
  const velRef = useRef(0);

  const textLength = spacing;
  const totalText = textLength
    ? Array(Math.ceil(1800 / textLength) + 2).fill(text).join('')
    : text;
  const ready = spacing > 0;

  useEffect(() => {
    if (measureRef.current) setSpacing(measureRef.current.getComputedTextLength());
  }, [text, className]);

  useEffect(() => {
    if (!spacing) return;
    if (textPathRef.current) {
      const initial = -spacing;
      textPathRef.current.setAttribute('startOffset', initial + 'px');
      setOffset(initial);
    }
  }, [spacing]);

  useEffect(() => {
    if (!spacing || !ready) return;
    let frame = 0;
    const step = () => {
      if (!dragRef.current && textPathRef.current) {
        const delta = dirRef.current === 'right' ? speed : -speed;
        const currentOffset = parseFloat(textPathRef.current.getAttribute('startOffset') || '0');
        let newOffset = currentOffset + delta;
        const wrapPoint = spacing;
        if (newOffset <= -wrapPoint) newOffset += wrapPoint;
        if (newOffset > 0) newOffset -= wrapPoint;
        textPathRef.current.setAttribute('startOffset', newOffset + 'px');
        setOffset(newOffset);
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [spacing, speed, ready]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (!interactive) return;
    dragRef.current = true;
    lastXRef.current = e.clientX;
    velRef.current = 0;
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!interactive || !dragRef.current || !textPathRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    velRef.current = dx;
    const currentOffset = parseFloat(textPathRef.current.getAttribute('startOffset') || '0');
    let newOffset = currentOffset + dx;
    const wrapPoint = spacing;
    if (newOffset <= -wrapPoint) newOffset += wrapPoint;
    if (newOffset > 0) newOffset -= wrapPoint;
    textPathRef.current.setAttribute('startOffset', newOffset + 'px');
    setOffset(newOffset);
  };

  const endDrag = () => {
    if (!interactive) return;
    dragRef.current = false;
    dirRef.current = velRef.current > 0 ? 'right' : 'left';
  };

  const cursorStyle = interactive ? (dragRef.current ? 'grabbing' : 'grab') : 'auto';

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        visibility: ready ? 'visible' : 'hidden',
        cursor: cursorStyle,
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
    >
      <svg
        viewBox="0 0 1440 120"
        style={{
          userSelect: 'none',
          width: '100%',
          aspectRatio: '100 / 12',
          overflow: 'visible',
          display: 'block',
          fontSize,
          fill: color,
          fontWeight: 700,
          textTransform: 'uppercase',
          lineHeight: 1,
        }}
      >
        <text
          ref={measureRef}
          xmlSpace="preserve"
          style={{ visibility: 'hidden', opacity: 0, pointerEvents: 'none' }}
        >
          {text}
        </text>
        <defs>
          <path ref={pathRef} id={pathId} d={pathD} fill="none" stroke="transparent" />
        </defs>
        {ready && (
          <text fontWeight="bold" xmlSpace="preserve" className={className}>
            <textPath
              ref={textPathRef}
              href={`#${pathId}`}
              startOffset={offset + 'px'}
              xmlSpace="preserve"
            >
              {totalText}
            </textPath>
          </text>
        )}
      </svg>
    </div>
  );
}

function splitLetters(text: string, cls = 'letter-inner'): React.ReactElement[] {
  return text.split('').map((char, i) => (
    <span
      key={i}
      style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', lineHeight: 'inherit' }}
    >
      <span
        className={cls}
        style={{ display: 'inline-block', willChange: 'transform' }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    </span>
  ));
}

function wrapParagraphLines(el: HTMLParagraphElement) {
  const text = el.textContent ?? '';
  el.innerHTML = '';
  const words = text.split(' ');
  const wordSpans: HTMLSpanElement[] = words.map(w => {
    const s = document.createElement('span');
    s.textContent = w + ' ';
    s.style.display = 'inline';
    el.appendChild(s);
    return s;
  });
  const lines: HTMLSpanElement[][] = [];
  let currentLine: HTMLSpanElement[] = [];
  let lastTop = -1;
  wordSpans.forEach(s => {
    const top = s.getBoundingClientRect().top;
    if (lastTop === -1) { lastTop = top; }
    if (Math.abs(top - lastTop) > 4) { lines.push(currentLine); currentLine = []; lastTop = top; }
    currentLine.push(s);
  });
  if (currentLine.length) lines.push(currentLine);
  el.innerHTML = '';
  const lineWrappers: HTMLSpanElement[] = lines.map(lineWords => {
    const outer = document.createElement('span');
    outer.style.display = 'block';
    outer.style.overflow = 'hidden';
    const inner = document.createElement('span');
    inner.style.display = 'block';
    inner.style.willChange = 'transform';
    inner.textContent = lineWords.map(s => s.textContent ?? '').join('').trimEnd();
    outer.appendChild(inner);
    el.appendChild(outer);
    return inner;
  });
  return lineWrappers;
}

const STACK = ['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'Docker', 'AWS'];
const MARQUEE_TEXT = STACK.join('  ·  ') + '  ·  ';

export default function WhoIAm({ entered = false }: { entered?: boolean }) {
  const ghostRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const photoClipRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!entered) return;

    const ghost = ghostRef.current;
    const photo = photoRef.current;
    const photoClip = photoClipRef.current;
    const meta = metaRef.current;
    const name = nameRef.current;
    const bio = bioRef.current;
    const marquee = marqueeRef.current;
    if (!ghost || !photo || !photoClip || !meta || !name || !bio || !marquee) return;

    const ghostLetters = ghost.querySelectorAll<HTMLSpanElement>('.ghost-letter');
    const nameLetters = name.querySelectorAll<HTMLSpanElement>('.letter-inner');
    const lines = wrapParagraphLines(bio);

    gsap.set(ghostLetters, { y: '110%' });
    gsap.set(photoClip, { y: '100%' });
    gsap.set(meta, { opacity: 0 });
    gsap.set(nameLetters, { y: '110%' });
    gsap.set(lines, { y: '100%' });
    gsap.set(marquee, { opacity: 0 });

    const tl = gsap.timeline();
    tl.to(ghostLetters, { y: '0%', duration: 1.1, ease: 'power2.inOut', stagger: 0.018 }, 0)
      .to(photoClip, { y: '0%', duration: 1.2, ease: 'power2.inOut' }, 0.15)
      .to(meta, { opacity: 1, duration: 0.7, ease: 'power2.inOut' }, 0.55)
      .to(nameLetters, { y: '0%', duration: 1.0, ease: 'power2.inOut', stagger: 0.025 }, 0.6)
      .to(lines, { y: '0%', duration: 0.9, ease: 'power2.inOut', stagger: 0.08 }, 1.0)
      .to(marquee, { opacity: 1, duration: 0.8, ease: 'power2.inOut' }, 1.2);
  }, [entered]);

  return (
    <div
      className="relative w-full h-full flex flex-col overflow-hidden p-4"
      style={{ background: '#000000' }}
    >
      <div className="h-full relative flex flex-col flex-1 px-8 md:px-14 pt-24 pb-10 box-border">
        <div
          ref={ghostRef}
          className="relative w-full mb-2 leading-none select-none"
          aria-hidden="true"
        >
          <div
            className="block w-full font-black uppercase tracking-tighter text-center"
            style={{
              fontSize: 'clamp(3.3rem, 10vw, 10rem)',
              color: 'rgba(255,255,255,0.06)',
              letterSpacing: '-0.03em',
              lineHeight: 0.88,
            }}
          >
            {splitLetters('NOUREDDINE', 'ghost-letter')}
          </div>
          <div
            className="block w-full font-black uppercase tracking-tighter text-center"
            style={{
              fontSize: 'clamp(3.5rem, 14vw, 11rem)',
              color: 'rgba(255,255,255,0.06)',
              letterSpacing: '-0.03em',
              lineHeight: 0.88,
            }}
          >
            {splitLetters('AKEBLI', 'ghost-letter')}
          </div>
        </div>

        <div
          ref={photoRef}
          className="absolute inset-x-0 flex justify-center pointer-events-none"
          style={{ top: '4rem', bottom: '14rem', zIndex: 10, overflow: 'hidden' }}
        >
          <div
            ref={photoClipRef}
            className="relative h-full"
            style={{ aspectRatio: '2 / 3', maxHeight: '100%', willChange: 'transform' }}
          >
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(to top, #000 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.1) 70%, transparent 100%)',
                position: 'absolute',
                inset: 0,
                zIndex: 2,
              }}
            />
            <div
              className="w-full h-full flex items-end justify-center"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                overflow: 'hidden',
              }}
            >
              <img
                src="/whoAmI/me1.png"
                alt="Noureddine Akebli"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  filter: 'grayscale(1)',
                  display: 'block',
                }}
              />
            </div>
          </div>
        </div>

        <div className="relative mt-auto" style={{ zIndex: 20 }}>
          <div
            ref={metaRef}
            className="flex items-center gap-4 mb-5"
            style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '1.25rem' }}
          >
            <span
              className="text-[0.65rem] tracking-[0.2em] uppercase font-medium"
              style={{ color: 'rgba(255,255,255,0.35)' }}
            >
              Full-Stack Engineer
            </span>
            <span style={{ color: 'rgba(255,255,255,0.15)' }}>·</span>
            <span
              className="text-[0.65rem] tracking-[0.2em] uppercase font-medium"
              style={{ color: 'rgba(255,255,255,0.35)' }}
            >
              Available 2026
            </span>
            <span style={{ color: 'rgba(255,255,255,0.15)' }}>·</span>
            <span
              className="text-[0.65rem] tracking-[0.2em] uppercase font-medium"
              style={{ color: 'rgba(255,255,255,0.35)' }}
            >
              Algeria / Remote
            </span>
          </div>

          <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-start md:items-end">
            <h1
              ref={nameRef}
              className="font-black uppercase m-0"
              style={{
                fontSize: 'clamp(2rem, 6vw, 4.5rem)',
                letterSpacing: '-0.03em',
                lineHeight: 0.9,
                color: '#ffffff',
              }}
            >
              {splitLetters('Noureddine')}
              <br />
              {splitLetters('Akebli')}
            </h1>

            <p
              ref={bioRef}
              className="text-sm leading-relaxed max-w-[46ch] m-0"
              style={{ color: 'rgba(255,255,255,0.5)' }}
            >
              I build thoughtful digital products — from clean, performant frontends to
              reliable, well-structured backends. I care about the details: the feel of
              an interaction, the clarity of an API, the maintainability of a codebase.
            </p>
          </div>
        </div>
      </div>

      <div
        ref={marqueeRef}
        className="w-full shrink-0"
        style={{
          borderTop: '1px solid rgba(255,255,255,0.07)',
          paddingTop: '0.5rem',
          paddingBottom: '1rem',
        }}
      >
        <CurvedLoop
          marqueeText={MARQUEE_TEXT}
          speed={1.2}
          curveAmount={60}
          direction="left"
          color="rgba(255,255,255,0.18)"
          fontSize="2.2rem"
          className='flex-1 pb-25'
        />
      </div>
    </div>
  );
}
