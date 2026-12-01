import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { useTheme } from '@/context/ThemeContext';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const location = useLocation();
  const onHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) {
      setActive('');
      return;
    }
    const ids = ['work', 'about', 'services', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [onHome]);

  const go = (href: string) => {
    setOpen(false);
    if (onHome) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `/${href}`;
    }
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled || open ? 'color-mix(in srgb, var(--bg) 82%, transparent)' : 'transparent',
        backdropFilter: scrolled || open ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled || open ? 'blur(12px)' : 'none',
        borderBottom: `1px solid ${scrolled || open ? 'var(--border)' : 'transparent'}`,
      }}
    >
      <div className="container-x flex items-center justify-between h-16 md:h-20">
        <Link
          to="/"
          onClick={() => {
            setOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-xl tracking-tight"
          style={{ fontWeight: 600 }}
        >
          {siteConfig.name}
        </Link>

        <nav className="hidden sm:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="link-underline text-sm transition-colors"
              style={{ color: active === l.href ? 'var(--text)' : 'var(--text-muted)' }}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="grid place-items-center w-10 h-10 rounded-full border transition-colors hover:opacity-70"
            style={{ borderColor: 'var(--border)' }}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="grid place-items-center w-10 h-10 rounded-full border sm:hidden"
            style={{ borderColor: 'var(--border)' }}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className="sm:hidden overflow-hidden transition-[max-height,opacity] duration-400 ease-out"
        style={{
          maxHeight: open ? 280 : 0,
          opacity: open ? 1 : 0,
        }}
      >
        <nav className="container-x flex flex-col pb-6" aria-label="Mobile">
          {links.map((l, i) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="flex items-baseline gap-4 py-4 text-left border-b last:border-b-0 transition-all duration-300"
              style={{
                borderColor: 'var(--border)',
                color: active === l.href ? 'var(--text)' : 'var(--text-muted)',
                transitionDelay: open ? `${i * 50}ms` : '0ms',
                transform: open ? 'none' : 'translateY(8px)',
              }}
            >
              <span className="text-[10px] tracking-[0.2em]" style={{ color: 'var(--text-muted)' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-display text-2xl" style={{ fontWeight: 500 }}>
                {l.label}
              </span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
