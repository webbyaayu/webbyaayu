import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 grid place-items-center w-11 h-11 rounded-full border transition-all duration-300"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg-elevated)',
        opacity: show ? 1 : 0,
        transform: show ? 'none' : 'translateY(12px)',
        pointerEvents: show ? 'auto' : 'none',
      }}
    >
      <ArrowUp size={17} />
    </button>
  );
}
