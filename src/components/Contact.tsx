import { Mail, MessageCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { siteConfig, whatsappLink } from '@/config/siteConfig';

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-36">
      <div className="container-x">
        <SectionHeading eyebrow="Contact" />

        <h2
          className="font-display uppercase mt-4 leading-[0.98]"
          style={{ fontWeight: 600, letterSpacing: '-0.03em', fontSize: 'clamp(2.4rem, 7vw, 5.5rem)' }}
        >
          Let's make<br />
          something<br />
          <span style={{ color: 'var(--text-muted)' }}>good.</span>
        </h2>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          <a
            href={`mailto:${siteConfig.email}`}
            className="reveal group border rounded-2xl p-8 md:p-10 flex flex-col justify-between min-h-[200px] transition-colors"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)' }}
          >
            <div className="flex items-center justify-between">
              <span className="eyebrow">Email</span>
              <Mail size={20} style={{ color: 'var(--text-muted)' }} />
            </div>
            <span
              className="font-display text-lg md:text-2xl link-underline self-start"
              style={{ fontWeight: 500 }}
            >
              {siteConfig.email}
            </span>
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal group border rounded-2xl p-8 md:p-10 flex flex-col justify-between min-h-[200px] transition-colors"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)' }}
          >
            <div className="flex items-center justify-between">
              <span className="eyebrow">WhatsApp</span>
              <MessageCircle size={20} style={{ color: 'var(--text-muted)' }} />
            </div>
            <span
              className="font-display text-lg md:text-2xl link-underline self-start"
              style={{ fontWeight: 500 }}
            >
              Contact via WhatsApp
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
