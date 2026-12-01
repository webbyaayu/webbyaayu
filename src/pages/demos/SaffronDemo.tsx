import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, CalendarDays, Check } from 'lucide-react';

const CATEGORIES = ['Starters', 'Mains', 'Breads', 'Desserts', 'Beverages'] as const;

const MENU = [
  { cat: 'Starters', name: 'Paneer Tikka', desc: 'Char-grilled cottage cheese, mint chutney', price: 380, veg: true },
  { cat: 'Starters', name: 'Chicken 65', desc: 'Crisp-fried, curry leaf & chilli', price: 420, veg: false },
  { cat: 'Starters', name: 'Samosa Chaat', desc: 'Crushed samosa, tamarind, sev', price: 260, veg: true },
  { cat: 'Mains', name: 'Butter Chicken', desc: 'Tandoor chicken, tomato & cream gravy', price: 450, veg: false },
  { cat: 'Mains', name: 'Dal Makhani', desc: 'Slow-cooked black lentils, butter', price: 320, veg: true },
  { cat: 'Mains', name: 'Paneer Lababdar', desc: 'Cottage cheese, onion-tomato masala', price: 390, veg: true },
  { cat: 'Mains', name: 'Mutton Rogan Josh', desc: 'Kashmiri spices, slow braised', price: 520, veg: false },
  { cat: 'Breads', name: 'Garlic Naan', desc: 'Tandoor-baked, garlic butter', price: 90, veg: true },
  { cat: 'Breads', name: 'Butter Roti', desc: 'Whole wheat, brushed with butter', price: 45, veg: true },
  { cat: 'Breads', name: 'Laccha Paratha', desc: 'Layered flaky paratha', price: 70, veg: true },
  { cat: 'Desserts', name: 'Gulab Jamun', desc: 'Warm milk dumplings, cardamom syrup', price: 160, veg: true },
  { cat: 'Desserts', name: 'Kulfi Falooda', desc: 'Pistachio kulfi, vermicelli, rose', price: 220, veg: true },
  { cat: 'Beverages', name: 'Masala Chai', desc: 'Spiced house-blend tea', price: 80, veg: true },
  { cat: 'Beverages', name: 'Sweet Lassi', desc: 'Saffron & cardamom yogurt drink', price: 140, veg: true },
];

const GALLERY_COLORS = ['#B4552D', '#D9A441', '#7A4B2A', '#E8843C', '#8F5B3C', '#C9803A'];

const WARM = {
  bg: '#1E1A16',
  surface: '#2A241E',
  text: '#F5EFE6',
  muted: '#B7A894',
  accent: '#E8843C',
};

export default function SaffronDemo() {
  const [cat, setCat] = useState<string>('Starters');
  const [sent, setSent] = useState(false);
  const items = MENU.filter((m) => m.cat === cat);

  return (
    <div className="min-h-screen" style={{ backgroundColor: WARM.bg, color: WARM.text }}>
      <div className="mx-auto max-w-3xl px-6 py-14">
        <Link
          to="/projects/saffron-table"
          className="inline-flex items-center gap-2 text-sm"
          style={{ color: WARM.muted }}
        >
          <ArrowLeft size={15} /> Back to project
        </Link>

        <header className="mt-10 text-center">
          <p className="text-[11px] tracking-[0.25em] uppercase" style={{ color: WARM.accent }}>
            Est. 2019 · Fine Indian dining
          </p>
          <h1 className="font-display mt-3 text-4xl md:text-5xl" style={{ fontWeight: 600 }}>
            Saffron Table
          </h1>
          <p className="mt-3 text-sm" style={{ color: WARM.muted }}>
            A live demo of the restaurant website.
          </p>
        </header>

        {/* Info strip */}
        <div
          className="mt-10 flex flex-wrap justify-center gap-6 rounded-xl p-4 text-xs"
          style={{ backgroundColor: WARM.surface, color: WARM.muted }}
        >
          <span className="inline-flex items-center gap-2">
            <Clock size={14} /> Open daily · 12:00 – 23:00
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin size={14} /> 12 Heritage Lane, Mumbai
          </span>
        </div>

        {/* Menu */}
        <section className="mt-14">
          <h2 className="font-display text-2xl" style={{ fontWeight: 600 }}>Menu</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className="rounded-full px-4 py-2 text-xs transition-colors"
                style={
                  cat === c
                    ? { backgroundColor: WARM.accent, color: WARM.bg, fontWeight: 500 }
                    : { border: `1px solid ${WARM.muted}55`, color: WARM.muted }
                }
              >
                {c}
              </button>
            ))}
          </div>

          <ul className="mt-8 divide-y" style={{ borderColor: `${WARM.muted}22` }}>
            {items.map((item) => (
              <li key={item.name} className="flex items-start justify-between gap-6 py-4" style={{ borderColor: `${WARM.muted}22` }}>
                <div>
                  <p className="text-sm font-medium inline-flex items-center gap-2">
                    {item.name}
                    <span
                      className="inline-block w-3 h-3 rounded-sm border"
                      style={{
                        borderColor: item.veg ? '#5FA860' : '#C04B3A',
                        position: 'relative',
                      }}
                      title={item.veg ? 'Veg' : 'Non-veg'}
                    />
                  </p>
                  <p className="mt-1 text-xs" style={{ color: WARM.muted }}>{item.desc}</p>
                </div>
                <span className="text-sm" style={{ color: WARM.accent }}>₹{item.price}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Gallery */}
        <section className="mt-14">
          <h2 className="font-display text-2xl" style={{ fontWeight: 600 }}>Gallery</h2>
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {GALLERY_COLORS.map((c, i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-lg transition-transform duration-300 hover:scale-[1.02]"
                style={{
                  background: `linear-gradient(135deg, ${c}, ${WARM.surface})`,
                }}
              />
            ))}
          </div>
        </section>

        {/* Reservation */}
        <section className="mt-14 mb-8">
          <h2 className="font-display text-2xl" style={{ fontWeight: 600 }}>Reservation inquiry</h2>
          {sent ? (
            <div
              className="mt-6 rounded-xl p-6 flex items-center gap-3 text-sm"
              style={{ backgroundColor: WARM.surface }}
            >
              <Check size={18} style={{ color: WARM.accent }} />
              Thank you — we received your inquiry and will confirm shortly.
            </div>
          ) : (
            <form
              className="mt-6 grid gap-4 sm:grid-cols-2 rounded-xl p-6"
              style={{ backgroundColor: WARM.surface }}
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <label className="text-xs" style={{ color: WARM.muted }}>
                Name
                <input
                  required
                  className="mt-1.5 w-full rounded-lg px-3 py-2.5 text-sm outline-none"
                  style={{ backgroundColor: WARM.bg, color: WARM.text, border: `1px solid ${WARM.muted}44` }}
                />
              </label>
              <label className="text-xs" style={{ color: WARM.muted }}>
                Phone
                <input
                  required
                  type="tel"
                  className="mt-1.5 w-full rounded-lg px-3 py-2.5 text-sm outline-none"
                  style={{ backgroundColor: WARM.bg, color: WARM.text, border: `1px solid ${WARM.muted}44` }}
                />
              </label>
              <label className="text-xs" style={{ color: WARM.muted }}>
                Date
                <input
                  required
                  type="date"
                  className="mt-1.5 w-full rounded-lg px-3 py-2.5 text-sm outline-none"
                  style={{ backgroundColor: WARM.bg, color: WARM.text, border: `1px solid ${WARM.muted}44` }}
                />
              </label>
              <label className="text-xs" style={{ color: WARM.muted }}>
                Time
                <select
                  className="mt-1.5 w-full rounded-lg px-3 py-2.5 text-sm outline-none"
                  style={{ backgroundColor: WARM.bg, color: WARM.text, border: `1px solid ${WARM.muted}44` }}
                >
                  {['12:30', '13:00', '19:00', '19:30', '20:00', '20:30', '21:00'].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs sm:col-span-2" style={{ color: WARM.muted }}>
                Guests
                <select
                  className="mt-1.5 w-full rounded-lg px-3 py-2.5 text-sm outline-none"
                  style={{ backgroundColor: WARM.bg, color: WARM.text, border: `1px solid ${WARM.muted}44` }}
                >
                  {[1, 2, 3, 4, 5, 6, '7+'].map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="btn sm:col-span-2 justify-center"
                style={{ backgroundColor: WARM.accent, color: WARM.bg }}
              >
                <CalendarDays size={16} /> Send inquiry
              </button>
            </form>
          )}
          <p className="mt-4 text-xs text-center" style={{ color: WARM.muted }}>
            Demo only — no real reservation is made.
          </p>
        </section>
      </div>
    </div>
  );
}
