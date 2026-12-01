import { ArrowUp } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

export default function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-x flex flex-col sm:flex-row items-center justify-between gap-4 py-8">
        <span className="font-display text-lg" style={{ fontWeight: 600 }}>
          {siteConfig.name}
        </span>
        <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
          © 2026 · Designed & developed with intention.
        </span>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="link-underline inline-flex items-center gap-2 text-sm"
          style={{ color: 'var(--text-muted)' }}
        >
          Back to top <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
