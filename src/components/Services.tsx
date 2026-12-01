import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';

const services = [
  {
    name: 'Website Development',
    desc: 'Fast, clean websites built from scratch — structured, maintainable and true to the design.',
  },
  {
    name: 'Landing Pages',
    desc: 'Single-page experiences with a clear message, focused on conversion and clarity.',
  },
  {
    name: 'Website Redesign',
    desc: 'Rethinking dated sites with better hierarchy, typography and modern interaction.',
  },
  {
    name: 'Responsive Design',
    desc: 'Layouts that feel considered on every screen, not just scaled-down desktops.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-36">
      <div className="container-x">
        <SectionHeading eyebrow="Services" title="What I can do" />

        <ul className="mt-16 border-t" style={{ borderColor: 'var(--border)' }}>
          {services.map((service, i) => (
            <li
              key={service.name}
              className="reveal group flex items-center justify-between gap-6 py-7 md:py-9 border-b transition-colors cursor-default"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="flex items-baseline gap-6 md:gap-12 min-w-0">
                <span
                  className="font-display text-sm md:text-base shrink-0"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <span
                    className="font-display block text-2xl md:text-4xl transition-transform duration-300 group-hover:translate-x-2"
                    style={{ fontWeight: 500, letterSpacing: '-0.01em' }}
                  >
                    {service.name}
                  </span>
                  <p
                    className="mt-2 max-w-md text-sm leading-relaxed md:opacity-0 md:translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {service.desc}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={22}
                className="shrink-0 transition-all duration-300 group-hover:rotate-45 group-hover:text-black"
                style={{ color: 'var(--text-muted)' }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
