import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden">
      <div className="container-x pt-24 pb-20">
        {/* Labels */}
        <div className="hero-in flex items-center justify-between" style={{ animationDelay: '0ms' }}>
          <p className="eyebrow">Independent Web Developer</p>
          <p className="eyebrow">India</p>
        </div>

        {/* Headline */}
        <h1
          className="font-display uppercase mt-8 leading-[0.98]"
          style={{
            fontWeight: 600,
            letterSpacing: '-0.03em',
            fontSize: 'clamp(2.6rem, 9vw, 7.5rem)',
          }}
        >
          <span className="hero-in block" style={{ animationDelay: '100ms' }}>
            Digital experiences
          </span>
          <span className="hero-in block" style={{ animationDelay: '200ms' }}>
            Built with
          </span>
          <span
            className="hero-in block"
            style={{ animationDelay: '300ms', color: 'var(--text-muted)' }}
          >
            Intention
            <span className="accent-dot" style={{ color: 'var(--accent)' }}>.</span>
          </span>
        </h1>

        {/* Sub + explore */}
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p
            className="hero-in max-w-md text-base md:text-lg leading-relaxed"
            style={{ animationDelay: '450ms', color: 'var(--text-muted)' }}
          >
            Thoughtful design. Functional websites. No unnecessary noise.
          </p>
          <button
            onClick={() => document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })}
            className="hero-in link-underline inline-flex items-center gap-2 self-start text-sm"
            style={{ animationDelay: '550ms' }}
          >
            Explore my work <ArrowDown size={15} />
          </button>
        </div>
      </div>

      {/* Animated lime line */}
      <div
        className="hero-in absolute left-0 right-0 bottom-0 h-px origin-left"
        style={{
          animationDelay: '600ms',
          backgroundColor: 'var(--border)',
          position: 'absolute',
        }}
      >
        <div
          className="h-full w-full origin-left"
          style={{
            backgroundColor: 'var(--accent)',
            animation: 'lineGrow 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.7s both',
          }}
        />
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        style={{ color: 'var(--text-muted)' }}
        aria-label="Scroll to work"
      >
        <span className="text-[11px] tracking-[0.2em] uppercase">Scroll</span>
        <span
          className="grid place-items-center w-10 h-10 rounded-full border animate-bounce"
          style={{ borderColor: 'var(--border)' }}
        >
          <ArrowDown size={15} />
        </span>
      </button>
    </section>
  );
}
