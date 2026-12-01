import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { projects, type Project } from '@/config/projects';
import ProjectPoster from './ProjectPoster';

const AUTOPLAY_MS = 4500;

/**
 * Infinite-loop carousel: the list is [last, ...projects, first].
 * It starts at position 1; when sliding onto a clone we silently jump
 * (no transition) to the matching real slide after the animation ends.
 */
export default function ProjectCarousel() {
  const [pos, setPos] = useState(1); // index within the extended list
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const navigate = useNavigate();
  const touchStartX = useRef<number | null>(null);
  const jumpTimer = useRef<number | undefined>(undefined);

  const count = projects.length;
  const extended = [projects[count - 1], ...projects, projects[0]];

  const settle = useCallback(
    (p: number) => {
      window.clearTimeout(jumpTimer.current);
      jumpTimer.current = window.setTimeout(() => {
        setAnimate(false);
        setPos((p - 1) % count + 1);
        requestAnimationFrame(() =>
          requestAnimationFrame(() => setAnimate(true))
        );
      }, 720);
    },
    [count]
  );

  const goTo = useCallback(
    (p: number) => {
      setPos(p);
      setAnimate(true);
      settle(p);
    },
    [settle]
  );

  const next = useCallback(() => goTo(pos + 1), [goTo, pos]);
  const prev = useCallback(() => goTo(pos - 1), [goTo, pos]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => goTo(pos + 1), AUTOPLAY_MS);
    return () => {
      clearInterval(id);
      window.clearTimeout(jumpTimer.current);
    };
  }, [paused, pos, goTo]);

  const open = (project: Project) => navigate(`/projects/${project.slug}`);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 48) (dx < 0 ? next : prev)();
    touchStartX.current = null;
  };

  return (
    <section
      id="work"
      className="py-24 md:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-x">
        <div className="reveal">
          <p className="eyebrow">Selected Works</p>
          <h2
            className="font-display mt-4 text-4xl md:text-6xl leading-[1.05]"
            style={{ fontWeight: 600, letterSpacing: '-0.02em' }}
          >
            A few ideas, brought to life.
          </h2>
        </div>

        <div className="reveal relative mt-14">
          <div className="overflow-hidden" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div
              className="flex"
              style={{
                transform: `translateX(calc(-${pos} * var(--slide-w)))`,
                transition: animate
                  ? 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'none',
              }}
            >
              {extended.map((project, i) => (
                <div
                  key={`${project.slug}-${i}`}
                  className="carousel-slide shrink-0 px-2 md:px-3"
                  style={{ width: 'var(--slide-w)' }}
                >
                  <button
                    onClick={() => open(project)}
                    className="group block w-full text-left"
                    aria-label={`Open ${project.title}`}
                  >
                    <div
                      className="overflow-hidden rounded-2xl border"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <div className="transition-transform duration-700 group-hover:scale-[1.03]">
                        <ProjectPoster project={project} />
                      </div>
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl md:text-2xl" style={{ fontWeight: 600 }}>
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                          {project.category}
                        </p>
                      </div>
                      <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                        {project.year}
                      </span>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prev}
            aria-label="Previous project"
            className="absolute left-2 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full border backdrop-blur transition-colors md:hidden"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)' }}
          >
            <ArrowLeft size={18} />
          </button>
          <button
            onClick={next}
            aria-label="Next project"
            className="absolute right-2 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full border backdrop-blur transition-colors md:hidden"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)' }}
          >
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="reveal mt-10 flex items-center justify-between">
          <div className="flex gap-2">
            {projects.map((p, i) => (
              <button
                key={p.slug}
                onClick={() => goTo(i + 1)}
                aria-label={`Go to slide ${i + 1}`}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === pos - 1 ? 28 : 8,
                  backgroundColor: i === pos - 1 ? 'var(--text)' : 'var(--border)',
                }}
              />
            ))}
          </div>
          <div className="hidden md:flex gap-2">
            <button
              onClick={prev}
              aria-label="Previous project"
              className="grid place-items-center w-11 h-11 rounded-full border transition-colors hover:opacity-70"
              style={{ borderColor: 'var(--border)' }}
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Next project"
              className="grid place-items-center w-11 h-11 rounded-full border transition-colors hover:opacity-70"
              style={{ borderColor: 'var(--border)' }}
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
