import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { projects } from '@/config/projects';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectPoster from '@/components/ProjectPoster';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);
  const revealRef = useScrollReveal();

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — webbyaayu.`;
      return () => {
        document.title = 'webbyaayu.';
      };
    }
  }, [project]);

  if (!project) return <NotFound />;

  const t = project.theme;
  const others = projects.filter((p) => p.slug !== project.slug);

  return (
    <div ref={revealRef} key={project.slug}>
      <Navbar />

      <main>
        {/* Header */}
        <header className="pt-32 md:pt-44">
          <div className="container-x">
            <Link
              to="/"
              className="reveal inline-flex items-center gap-2 text-sm link-underline"
              style={{ color: 'var(--text-muted)' }}
            >
              <ArrowLeft size={15} /> Back to all work
            </Link>
            <div className="reveal mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow">{project.category} · {project.year}</p>
                <h1
                  className="font-display mt-4 text-5xl md:text-7xl leading-[1]"
                  style={{ fontWeight: 600, letterSpacing: '-0.03em' }}
                >
                  {project.title}
                </h1>
              </div>
              <p className="max-w-sm text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {project.blurb}
              </p>
            </div>
          </div>
        </header>

        {/* Hero poster */}
        <section className="py-12 md:py-16">
          <div className="container-x">
            <div
              className="reveal overflow-hidden rounded-2xl border p-6 md:p-12"
              style={{ borderColor: 'var(--border)', backgroundColor: t.bg, color: t.text }}
            >
              <div className="max-w-md mx-auto">
                <ProjectPoster project={project} />
              </div>
            </div>
          </div>
        </section>

        {/* Overview + technologies */}
        <section className="py-16 md:py-24 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="container-x grid gap-12 md:grid-cols-2">
            <div className="reveal">
              <p className="eyebrow">Overview</p>
              <p className="mt-6 text-lg leading-relaxed">{project.overview}</p>
            </div>
            <div className="reveal">
              <p className="eyebrow">Technologies</p>
              <ul className="mt-6 flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border px-4 py-2 text-sm"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <p className="eyebrow mt-12">Objectives</p>
              <ul className="mt-6 space-y-3">
                {project.objectives.map((objective, i) => (
                  <li key={objective} className="flex items-start gap-3 text-sm md:text-base">
                    <span
                      className="font-display shrink-0"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>{objective}</span>
                  </li>
                ))}
              </ul>

              <p className="eyebrow mt-12">Features</p>
              <ul className="mt-6 space-y-3">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm md:text-base">
                    <Check size={17} className="mt-0.5 shrink-0" style={{ color: 'var(--text)' }} />
                    <span style={{ color: 'var(--text-muted)' }}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Screens */}
        <section className="py-16 md:py-24 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="container-x">
            <p className="eyebrow reveal">Inside the project</p>
            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {project.detailScreens.map((screen, i) => (
                <div key={screen.label} className="reveal">
                  <div
                    className="overflow-hidden rounded-xl border"
                    style={{ borderColor: 'var(--border)', backgroundColor: t.bg, color: t.text }}
                  >
                    <ScreenMock slug={project.slug} index={i} theme={t} />
                  </div>
                  <p className="font-display mt-4 text-base" style={{ fontWeight: 500 }}>
                    {screen.label}
                  </p>
                  <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                    {screen.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live demo + next */}
        <section className="py-16 md:py-24 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="container-x flex flex-col gap-14">
            <div className="reveal flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <h2 className="font-display text-3xl md:text-5xl" style={{ fontWeight: 600, letterSpacing: '-0.02em' }}>
                See it in action
              </h2>
              <LiveDemoLink slug={project.slug}>Live Demo</LiveDemoLink>
            </div>

            <div className="reveal border-t pt-10" style={{ borderColor: 'var(--border)' }}>
              <p className="eyebrow">Next project</p>
              <Link
                to={`/projects/${others[0].slug}`}
                className="group mt-4 flex items-baseline justify-between gap-4"
              >
                <span
                  className="font-display text-3xl md:text-5xl transition-transform duration-300 group-hover:translate-x-2"
                  style={{ fontWeight: 600, letterSpacing: '-0.02em' }}
                >
                  {others[0].title}
                </span>
                <ArrowUpRight size={28} className="shrink-0 transition-transform duration-300 group-hover:rotate-45" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function liveDemoHref(slug: string) {
  if (slug === 'saffron-table') return '/demos/saffron-table';
  if (slug === 'forma-goods') return '/demos/forma-goods';
  return '/';
}

function LiveDemoLink({ slug, children }: { slug: string; children: React.ReactNode }) {
  if (slug === 'webbyaayu-portfolio') {
    return (
      <Link to="/" className="btn btn-accent">
        {children} <ArrowUpRight size={16} />
      </Link>
    );
  }
  return (
    <Link to={liveDemoHref(slug)} className="btn btn-accent">
      {children} <ArrowUpRight size={16} />
    </Link>
  );
}

/** Lightweight hand-drawn UI mocks so each screen feels unique without stock photos. */
function ScreenMock({ slug, index, theme: t }: { slug: string; index: number; theme: typeof import('@/config/projects').projects[number]['theme'] }) {
  if (slug === 'saffron-table') return <SaffronScreen index={index} t={t} />;
  if (slug === 'forma-goods') return <FormaScreen index={index} t={t} />;
  return <PortfolioScreen index={index} t={t} />;
}

function Bar({ t, w, o = 0.3 }: { t: any; w: string; o?: number }) {
  return <div className="h-1.5 rounded-full" style={{ width: w, backgroundColor: t.muted, opacity: o }} />;
}

function SaffronScreen({ index, t }: { index: number; t: any }) {
  return (
    <div className="p-5 h-56 flex flex-col">
      {index === 0 && (
        <>
          <div className="flex justify-between items-center">
            <span className="font-display text-xs font-semibold">Saffron Table</span>
            <span className="text-[9px] px-2 py-1 rounded-full" style={{ backgroundColor: t.accent, color: t.accentText }}>Reserve</span>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-2">
            <p className="font-display text-xl leading-tight" style={{ fontWeight: 600 }}>Tonight, tables are few.</p>
            <Bar t={t} w="70%" />
            <Bar t={t} w="50%" />
          </div>
          <div className="flex gap-2">{[0, 1, 2].map((i) => <div key={i} className="flex-1 h-8 rounded-md" style={{ backgroundColor: [t.accent, '#B4552D', '#D9A441'][i], opacity: 0.8 }} />)}</div>
        </>
      )}
      {index === 1 && (
        <>
          <div className="flex gap-2">
            {['Starters', 'Mains', 'Desserts'].map((c, i) => <span key={c} className="text-[9px] rounded-full px-2.5 py-1" style={i === 1 ? { backgroundColor: t.accent, color: t.accentText } : { border: `1px solid ${t.muted}44` }}>{c}</span>)}
          </div>
          <div className="mt-4 flex-1 space-y-3">
            {['Butter Chicken — ₹450', 'Dal Makhani — ₹320', 'Garlic Naan — ₹90'].map((item) => (
              <div key={item} className="flex items-center justify-between">
                <span className="text-[10px]">{item}</span>
                <Bar t={t} w="30%" />
              </div>
            ))}
          </div>
        </>
      )}
      {index === 2 && (
        <div className="grid grid-cols-3 gap-2 h-full">
          {[...Array(6)].map((_, i) => <div key={i} className="rounded-lg" style={{ backgroundColor: i % 2 ? t.accent : t.muted, opacity: 0.35 }} />)}
        </div>
      )}
      {index === 3 && (
        <div className="mx-auto w-3/4 rounded-lg p-4 space-y-3" style={{ backgroundColor: t.surface }}>
          <p className="font-display text-xs" style={{ fontWeight: 600 }}>Reserve a table</p>
          {['Date', 'Time', 'Guests'].map((f) => <div key={f}><p className="text-[8px] mb-1" style={{ color: t.muted }}>{f}</p><div className="h-6 rounded border" style={{ borderColor: `${t.muted}44` }} /></div>)}
          <div className="h-7 rounded-full grid place-items-center text-[9px]" style={{ backgroundColor: t.accent, color: t.accentText }}>Send inquiry</div>
        </div>
      )}
    </div>
  );
}

function FormaScreen({ index, t }: { index: number; t: any }) {
  return (
    <div className="p-5 h-56 flex flex-col">
      {index === 0 && (
        <>
          <div className="flex gap-1.5">{['All', 'Ceramics', 'Lighting'].map((c, i) => <span key={c} className="text-[9px] rounded-full px-2 py-0.5" style={i === 0 ? { backgroundColor: t.text, color: t.bg } : { border: `1px solid ${t.muted}44`, color: t.muted }}>{c}</span>)}</div>
          <div className="mt-4 grid grid-cols-3 gap-2 flex-1">
            {['#D8CFC0', '#B9C4AE', '#E4DDD1', '#A8B5A0', '#D8CFC0', '#C4B8A5'].map((c, i) => <div key={i} className="rounded-lg" style={{ backgroundColor: c }} />)}
          </div>
        </>
      )}
      {index === 1 && (
        <div className="flex gap-4 h-full">
          <div className="w-1/2 rounded-lg" style={{ backgroundColor: '#B9C4AE' }} />
          <div className="flex-1 flex flex-col justify-center gap-2">
            <p className="font-display text-xs" style={{ fontWeight: 600 }}>Stone Vase No. 4</p>
            <Bar t={t} w="80%" />
            <Bar t={t} w="55%" />
            <p className="text-[10px] mt-1">₹1,850</p>
            <span className="mt-2 text-[9px] rounded-full px-3 py-1.5 self-start" style={{ backgroundColor: t.accent, color: t.accentText }}>Add to cart</span>
          </div>
        </div>
      )}
      {index === 2 && (
        <div className="mx-auto w-3/4 rounded-lg p-4 flex flex-col h-full" style={{ backgroundColor: t.surface }}>
          <p className="font-display text-xs" style={{ fontWeight: 600 }}>Your cart</p>
          <div className="mt-3 space-y-3 flex-1">
            {['Stone Vase × 1', 'Linen Throw × 2'].map((item) => (
              <div key={item} className="flex items-center justify-between">
                <span className="text-[10px]">{item}</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded grid place-items-center text-[9px]" style={{ border: `1px solid ${t.muted}44` }}>−</span>
                  <span className="w-4 h-4 rounded grid place-items-center text-[9px]" style={{ border: `1px solid ${t.muted}44` }}>+</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] pt-2" style={{ borderTop: `1px solid ${t.muted}33` }}>
            <span>Total</span><span>₹4,650</span>
          </div>
        </div>
      )}
      {index === 3 && (
        <div className="mx-auto w-3/4 rounded-lg p-4 flex flex-col justify-center h-full text-center" style={{ backgroundColor: t.surface }}>
          <p className="font-display text-xs" style={{ fontWeight: 600 }}>Order summary</p>
          <div className="mt-3 space-y-2">
            <div className="flex justify-between"><Bar t={t} w="35%" /><span className="text-[9px]">₹4,650</span></div>
            <div className="flex justify-between"><Bar t={t} w="25%" /><span className="text-[9px]">Free</span></div>
          </div>
          <span className="mt-4 text-[9px] rounded-full px-3 py-1.5 self-center" style={{ backgroundColor: t.text, color: t.bg }}>Place demo order</span>
          <p className="mt-2 text-[7px]" style={{ color: t.muted }}>Demo only — no real payment</p>
        </div>
      )}
    </div>
  );
}

function PortfolioScreen({ index, t }: { index: number; t: any }) {
  return (
    <div className="p-5 h-56 flex flex-col justify-center">
      {index === 0 && (
        <div>
          <p className="font-display leading-[0.95]" style={{ fontWeight: 600, fontSize: 'clamp(1.4rem,3vw,2rem)' }}>
            DIGITAL<br />EXPERIENCES<br /><span style={{ color: t.muted }}>BUILT WITH</span><br />INTENTION.
          </p>
        </div>
      )}
      {index === 1 && (
        <div className="space-y-3">
          {['Saffron Table', 'Forma Goods', 'Webbyaayu'].map((p, i) => (
            <div key={p} className="flex items-center justify-between rounded-lg px-3 py-2.5" style={{ backgroundColor: i === 2 ? t.accent : t.surface }}>
              <span className="text-[10px]" style={{ fontWeight: 500 }}>{p}</span>
              <span className="text-[8px]" style={{ color: i === 2 ? t.accentText : t.muted }}>2026</span>
            </div>
          ))}
        </div>
      )}
      {index === 2 && (
        <div className="space-y-4">
          {['01 Website Development', '02 Landing Pages', '03 Website Redesign'].map((s) => (
            <div key={s} className="flex items-baseline gap-3">
              <span className="text-[8px]" style={{ color: t.muted }}>{s.slice(0, 2)}</span>
              <span className="font-display text-sm" style={{ fontWeight: 500 }}>{s.slice(3)}</span>
            </div>
          ))}
        </div>
      )}
      {index === 3 && (
        <div className="flex gap-3">
          <div className="flex-1 rounded-lg p-4" style={{ backgroundColor: t.surface }}>
            <p className="text-[8px] tracking-[0.2em] uppercase" style={{ color: t.muted }}>Email</p>
            <p className="text-[10px] mt-2" style={{ fontWeight: 500 }}>webbyaayu@gmail.com</p>
          </div>
          <div className="flex-1 rounded-lg p-4" style={{ backgroundColor: t.accent, color: t.accentText }}>
            <p className="text-[8px] tracking-[0.2em] uppercase" style={{ opacity: 0.7 }}>WhatsApp</p>
            <p className="text-[10px] mt-2" style={{ fontWeight: 500 }}>Contact via WhatsApp</p>
          </div>
        </div>
      )}
    </div>
  );
}
