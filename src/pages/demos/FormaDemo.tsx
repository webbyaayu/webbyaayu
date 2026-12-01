import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';

const CATEGORIES = ['All', 'Ceramics', 'Lighting', 'Textiles', 'Wood'] as const;

interface Product {
  id: number;
  name: string;
  category: Exclude<(typeof CATEGORIES)[number], 'All'>;
  price: number;
  desc: string;
  color: string;
}

const PRODUCTS: Product[] = [
  { id: 1, name: 'Stone Vase No. 4', category: 'Ceramics', price: 1850, desc: 'Hand-thrown stoneware vase with a matte glaze. 24 cm tall.', color: '#B9C4AE' },
  { id: 2, name: 'Ridge Mug Set', category: 'Ceramics', price: 980, desc: 'Set of two ribbed ceramic mugs in warm sand. 300 ml each.', color: '#D8CFC0' },
  { id: 3, name: 'Halo Table Lamp', category: 'Lighting', price: 3200, desc: 'Powder-coated steel lamp with a dimmable warm LED.', color: '#E4DDD1' },
  { id: 4, name: 'Linen Throw', category: 'Textiles', price: 1450, desc: 'Stonewashed linen throw, woven in Panipat. 130 × 180 cm.', color: '#A8B5A0' },
  { id: 5, name: 'Oak Serving Board', category: 'Wood', price: 1250, desc: 'Solid oak board with a leather hanging strap. 40 cm.', color: '#C4B8A5' },
  { id: 6, name: 'Column Candleholder', category: 'Ceramics', price: 720, desc: 'Sculptural ceramic candleholder, ivory finish.', color: '#EAE3D6' },
  { id: 7, name: 'Paper Pendant', category: 'Lighting', price: 2100, desc: 'Folded paper pendant shade, fits standard fittings.', color: '#EFE9DC' },
  { id: 8, name: 'Wool Cushion', category: 'Textiles', price: 890, desc: 'Hand-loomed wool cushion cover with a subtle stripe.', color: '#9FAF9A' },
];

interface CartLine {
  id: number;
  qty: number;
}

export default function FormaDemo() {
  const [cat, setCat] = useState<string>('All');
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [checkedOut, setCheckedOut] = useState(false);

  const visible = useMemo(
    () => (cat === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat)),
    [cat]
  );

  const addToCart = (id: number) => {
    setCart((c) =>
      c.some((l) => l.id === id)
        ? c.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l))
        : [...c, { id, qty: 1 }]
    );
    setCartOpen(true);
  };

  const changeQty = (id: number, delta: number) =>
    setCart((c) =>
      c
        .map((l) => (l.id === id ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
    );

  const removeItem = (id: number) => setCart((c) => c.filter((l) => l.id !== id));

  const count = cart.reduce((n, l) => n + l.qty, 0);
  const total = cart.reduce((n, l) => n + l.qty * PRODUCTS.find((p) => p.id === l.id)!.price, 0);

  const light = { bg: '#F1EFEA', surface: '#FFFFFF', text: '#22201C', muted: '#8A867C', accent: '#7A8B6F' };

  return (
    <div className="min-h-screen" style={{ backgroundColor: light.bg, color: light.text }}>
      <div className="mx-auto max-w-4xl px-6 py-14">
        <div className="flex items-center justify-between">
          <Link
            to="/projects/forma-goods"
            className="inline-flex items-center gap-2 text-sm"
            style={{ color: light.muted }}
          >
            <ArrowLeft size={15} /> Back to project
          </Link>
          <button
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm"
            style={{ backgroundColor: light.accent, color: '#fff' }}
          >
            <ShoppingBag size={15} /> Cart · {count}
          </button>
        </div>

        <header className="mt-10">
          <p className="text-[11px] tracking-[0.25em] uppercase" style={{ color: light.muted }}>
            Forma Goods · Demo store
          </p>
          <h1 className="font-display mt-3 text-4xl md:text-5xl" style={{ fontWeight: 600 }}>
            Objects for calm spaces
          </h1>
        </header>

        {/* Categories */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className="rounded-full px-4 py-2 text-xs transition-colors"
              style={
                cat === c
                  ? { backgroundColor: light.text, color: light.bg, fontWeight: 500 }
                  : { border: `1px solid ${light.muted}55`, color: light.muted }
              }
            >
              {c}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
          {visible.map((p) => (
            <div
              key={p.id}
              className="rounded-xl overflow-hidden transition-transform duration-300 hover:-translate-y-0.5"
              style={{ backgroundColor: light.surface }}
            >
              <button className="block w-full text-left" onClick={() => setSelected(p)}>
                <div className="aspect-[4/3]" style={{ backgroundColor: p.color }} />
                <div className="p-4">
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="mt-1 text-xs" style={{ color: light.muted }}>₹{p.price.toLocaleString('en-IN')}</p>
                </div>
              </button>
              <div className="px-4 pb-4">
                <button
                  onClick={() => addToCart(p.id)}
                  className="w-full rounded-full py-2 text-xs"
                  style={{ border: `1px solid ${light.muted}55` }}
                >
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product detail overlay */}
      {selected && (
        <div
          className="fixed inset-0 z-50 grid place-items-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl p-6 md:p-8"
            style={{ backgroundColor: light.surface }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start">
              <div className="w-32 aspect-square rounded-xl shrink-0" style={{ backgroundColor: selected.color }} />
              <button onClick={() => setSelected(null)} aria-label="Close">
                <X size={20} style={{ color: light.muted }} />
              </button>
            </div>
            <p className="mt-4 text-[10px] tracking-[0.2em] uppercase" style={{ color: light.muted }}>
              {selected.category}
            </p>
            <h3 className="font-display mt-1 text-2xl" style={{ fontWeight: 600 }}>{selected.name}</h3>
            <p className="mt-2 text-sm" style={{ color: light.muted }}>{selected.desc}</p>
            <p className="mt-4 text-lg font-medium">₹{selected.price.toLocaleString('en-IN')}</p>
            <button
              onClick={() => { addToCart(selected.id); setSelected(null); }}
              className="btn mt-6 w-full justify-center"
              style={{ backgroundColor: light.accent, color: '#fff' }}
            >
              Add to cart
            </button>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" onClick={() => setCartOpen(false)}>
          <div
            className="w-full max-w-sm h-full p-6 overflow-y-auto"
            style={{ backgroundColor: light.surface }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl" style={{ fontWeight: 600 }}>Your cart</h3>
              <button onClick={() => setCartOpen(false)} aria-label="Close cart">
                <X size={20} style={{ color: light.muted }} />
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="mt-10 text-sm text-center" style={{ color: light.muted }}>
                Your cart is empty.
              </p>
            ) : checkedOut ? (
              <div className="mt-10 text-center">
                <p className="font-display text-lg" style={{ fontWeight: 600 }}>Order placed — demo only.</p>
                <p className="mt-2 text-sm" style={{ color: light.muted }}>
                  No real payment was taken. Thank you for trying the store.
                </p>
                <button
                  onClick={() => { setCheckedOut(false); setCart([]); setCartOpen(false); }}
                  className="btn btn-sm mt-6"
                  style={{ border: `1px solid ${light.muted}55` }}
                >
                  Continue browsing
                </button>
              </div>
            ) : (
              <>
                <ul className="mt-6 space-y-4">
                  {cart.map((line) => {
                    const p = PRODUCTS.find((pr) => pr.id === line.id)!;
                    return (
                      <li key={line.id} className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-lg shrink-0" style={{ backgroundColor: p.color }} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{p.name}</p>
                          <p className="text-xs" style={{ color: light.muted }}>
                            ₹{(p.price * line.qty).toLocaleString('en-IN')}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => changeQty(line.id, -1)}
                            aria-label="Decrease quantity"
                            className="grid place-items-center w-7 h-7 rounded-full"
                            style={{ border: `1px solid ${light.muted}55` }}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-5 text-center text-sm">{line.qty}</span>
                          <button
                            onClick={() => changeQty(line.id, 1)}
                            aria-label="Increase quantity"
                            className="grid place-items-center w-7 h-7 rounded-full"
                            style={{ border: `1px solid ${light.muted}55` }}
                          >
                            <Plus size={12} />
                          </button>
                          <button
                            onClick={() => removeItem(line.id)}
                            aria-label="Remove item"
                            className="grid place-items-center w-7 h-7 rounded-full ml-1"
                            style={{ color: light.muted }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8 pt-4 flex justify-between text-sm" style={{ borderTop: `1px solid ${light.muted}33` }}>
                  <span>Total</span>
                  <span className="font-medium">₹{total.toLocaleString('en-IN')}</span>
                </div>
                <button
                  onClick={() => setCheckedOut(true)}
                  className="btn mt-6 w-full justify-center"
                  style={{ backgroundColor: light.text, color: light.bg }}
                >
                  Checkout
                </button>
                <p className="mt-3 text-xs text-center" style={{ color: light.muted }}>
                  Demo only — no real payment.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
