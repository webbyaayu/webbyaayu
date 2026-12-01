import type { Project } from '@/config/projects';

/**
 * Custom-drawn project posters — pure CSS mock previews, one per project.
 */
export default function ProjectPoster({ project }: { project: Project }) {
  const t = project.theme;

  return (
    <div
      className="relative w-full aspect-[4/5] overflow-hidden rounded-xl"
      style={{ backgroundColor: t.bg, color: t.text }}
    >
      {project.slug === 'saffron-table' && <SaffronPoster t={t} />}
      {project.slug === 'forma-goods' && <FormaPoster t={t} />}
      {project.slug === 'webbyaayu-portfolio' && <PortfolioPoster t={t} />}
    </div>
  );
}

type Theme = Project['theme'];

function MockNav({ t, title }: { t: Theme; title: string }) {
  return (
    <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: `1px solid ${t.muted}33` }}>
      <span className="font-display text-[10px] font-semibold tracking-tight">{title}</span>
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1 w-6 rounded-full" style={{ backgroundColor: t.muted, opacity: 0.4 }} />
        ))}
      </div>
    </div>
  );
}

function SaffronPoster({ t }: { t: Theme }) {
  return (
    <div className="flex h-full flex-col">
      <MockNav t={t} title="Saffron Table" />
      <div className="flex-1 px-4 pt-5">
        <p className="text-[9px] tracking-[0.2em] uppercase" style={{ color: t.accent }}>
          Est. 2019 · Fine Indian dining
        </p>
        <h3 className="font-display mt-2 text-2xl leading-tight" style={{ fontWeight: 600 }}>
          Where every spice
          <br />
          tells a story
        </h3>
        <div className="mt-4 flex gap-2">
          <span
            className="rounded-full px-3 py-1.5 text-[9px] font-medium"
            style={{ backgroundColor: t.accent, color: t.accentText }}
          >
            Reserve a table
          </span>
          <span
            className="rounded-full px-3 py-1.5 text-[9px]"
            style={{ border: `1px solid ${t.muted}55`, color: t.muted }}
          >
            View menu
          </span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {[
            { name: 'Butter Chicken', price: '₹450' },
            { name: 'Dal Makhani', price: '₹320' },
            { name: 'Paneer Tikka', price: '₹380' },
          ].map((dish, i) => (
            <div key={dish.name} className="rounded-lg p-2" style={{ backgroundColor: t.surface }}>
              <div
                className="mb-2 h-10 rounded-md"
                style={{
                  backgroundColor: [t.accent, '#B4552D', '#D9A441'][i],
                  opacity: 0.85,
                }}
              />
              <p className="text-[8px] font-medium truncate">{dish.name}</p>
              <p className="text-[8px]" style={{ color: t.muted }}>{dish.price}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="px-4 py-3 text-[8px]" style={{ color: t.muted }}>
        Open today · 12:00 – 23:00
      </div>
    </div>
  );
}

function FormaPoster({ t }: { t: Theme }) {
  const products = ['#D8CFC0', '#B9C4AE', '#E4DDD1', '#A8B5A0', '#D8CFC0', '#C4B8A5'];
  return (
    <div className="flex h-full flex-col">
      <MockNav t={t} title="Forma Goods" />
      <div className="flex-1 px-4 pt-4">
        <p className="text-[9px] tracking-[0.2em] uppercase" style={{ color: t.muted }}>
          New collection
        </p>
        <h3 className="font-display mt-1 text-xl" style={{ fontWeight: 600 }}>
          Objects for calm spaces
        </h3>
        <div className="mt-3 flex gap-1.5">
          {['All', 'Ceramics', 'Lighting', 'Textiles'].map((c, i) => (
            <span
              key={c}
              className="rounded-full px-2.5 py-1 text-[8px]"
              style={
                i === 0
                  ? { backgroundColor: t.text, color: t.bg }
                  : { border: `1px solid ${t.muted}44`, color: t.muted }
              }
            >
              {c}
            </span>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {products.map((c, i) => (
            <div key={i} className="rounded-lg overflow-hidden" style={{ backgroundColor: t.surface }}>
              <div className="h-12" style={{ backgroundColor: c }} />
              <div className="p-1.5">
                <div className="h-1 w-3/4 rounded-full" style={{ backgroundColor: t.muted, opacity: 0.5 }} />
                <div className="mt-1 h-1 w-1/3 rounded-full" style={{ backgroundColor: t.muted, opacity: 0.3 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between px-4 py-3 text-[8px]" style={{ color: t.muted }}>
        <span>24 products</span>
        <span
          className="rounded-full px-2 py-0.5 font-medium"
          style={{ backgroundColor: t.accent, color: t.accentText }}
        >
          Cart · 2
        </span>
      </div>
    </div>
  );
}

function PortfolioPoster({ t }: { t: Theme }) {
  return (
    <div className="flex h-full flex-col">
      <MockNav t={t} title="webbyaayu." />
      <div className="flex flex-1 flex-col justify-center px-4">
        <h3 className="font-display leading-[0.95]" style={{ fontWeight: 600, fontSize: 'clamp(1.6rem, 4vw, 2.2rem)' }}>
          DIGITAL
          <br />
          EXPERIENCES
          <br />
          <span style={{ color: t.muted }}>BUILT WITH</span>
          <br />
          INTENTION.
        </h3>
        <div className="mt-4 flex items-center gap-2">
          <span
            className="rounded-full px-3 py-1.5 text-[9px] font-medium"
            style={{ backgroundColor: t.accent, color: t.accentText }}
          >
            Selected works
          </span>
          <span
            className="rounded-full px-3 py-1.5 text-[9px]"
            style={{ border: `1px solid ${t.muted}55`, color: t.muted }}
          >
            Contact
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between px-4 pb-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-6 flex-1 rounded-md" style={{ backgroundColor: t.muted, opacity: 0.15, marginRight: i < 2 ? 8 : 0 }} />
        ))}
      </div>
    </div>
  );
}
