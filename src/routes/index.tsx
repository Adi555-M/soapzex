import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import heroSoaps from "@/assets/hero-soaps.jpg";
import { PRODUCTS, type CartItem, type Product } from "@/lib/products";

// 👇 Replace with your WhatsApp number in international format (no + or spaces)
const WHATSAPP_NUMBER = "919104133301";
const BRAND = "Velora";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Velora — Handmade Luxury Soap" },
      {
        name: "description",
        content:
          "Two handmade soaps. One smooth modern bar, one rustic ghar soap. Order on WhatsApp.",
      },
      { property: "og:title", content: "Velora — Handmade Luxury Soap" },
      {
        property: "og:description",
        content: "Explore two handmade soaps, each with its own character and everyday ritual.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Velora — Handmade Luxury Soap" },
      {
        name: "twitter:description",
        content: "Explore two handmade soaps, each with its own character and everyday ritual.",
      },
    ],
  }),
  component: Index,
});

type Profile = { name: string; phone: string; address: string };

function loadCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem("cart") || "[]"); } catch { return []; }
}
function loadProfile(): Profile {
  if (typeof window === "undefined") return { name: "", phone: "", address: "" };
  try { return JSON.parse(localStorage.getItem("profile") || "null") || { name: "", phone: "", address: "" }; }
  catch { return { name: "", phone: "", address: "" }; }
}

function Index() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [profile, setProfile] = useState<Profile>({ name: "", phone: "", address: "" });
  const [cartOpen, setCartOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => { setCart(loadCart()); setProfile(loadProfile()); }, []);
  useEffect(() => { localStorage.setItem("cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("profile", JSON.stringify(profile)); }, [profile]);

  const count = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const total = useMemo(() => cart.reduce((s, i) => s + i.qty * i.price, 0), [cart]);

  const addToCart = (p: Product) => {
    setCart((c) => {
      const ex = c.find((i) => i.id === p.id);
      if (ex) return c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { ...p, qty: 1 }];
    });
    setCartOpen(true);
  };
  const setQty = (id: string, qty: number) =>
    setCart((c) => (qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty } : i))));
  const removeItem = (id: string) => setCart((c) => c.filter((i) => i.id !== id));

  const confirmOnWhatsApp = () => {
    if (cart.length === 0) return;
    if (!profile.name || !profile.phone || !profile.address) {
      setProfileOpen(true);
      return;
    }
    const lines = [
      `*New Order — ${BRAND}*`,
      "",
      `*Customer:* ${profile.name}`,
      `*Phone:* ${profile.phone}`,
      `*Address:* ${profile.address}`,
      "",
      "*Items:*",
      ...cart.map((i) => `• ${i.name} × ${i.qty} = ₹${i.qty * i.price}`),
      "",
      `*Total: ₹${total}*`,
    ].join("\n");
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
    window.open(url, "_blank");
  };

  return (
    <main className="min-h-screen">
      <Nav count={count} onCart={() => setCartOpen(true)} onProfile={() => setProfileOpen(true)} />
      <Hero onShop={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })} />
      <Shop onAdd={addToCart} />
      <Why />
      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        total={total}
        setQty={setQty}
        removeItem={removeItem}
        onConfirm={confirmOnWhatsApp}
      />
      <ProfileModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        profile={profile}
        setProfile={setProfile}
      />
    </main>
  );
}

function Nav({ count, onCart, onProfile }: { count: number; onCart: () => void; onProfile: () => void }) {
  return (
    <header className="sticky top-0 z-30 bg-background/85 backdrop-blur border-b border-border/60">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-4 flex items-center justify-between">
        <a href="#" className="font-serif text-2xl tracking-wide">
          {BRAND}<span className="text-olive">.</span>
        </a>
        <div className="flex items-center gap-2">
          <button onClick={onProfile} className="btn-ghost !py-2 !px-4 !text-xs">Profile</button>
          <button onClick={onCart} className="btn-primary !py-2 !px-4 !text-xs">
            Cart ({count})
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero({ onShop }: { onShop: () => void }) {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <p className="eyebrow mb-5">Handmade · Ayurvedic · Pure</p>
          <h1 className="text-4xl md:text-6xl leading-tight">
            Two Soaps.<br />
            <span className="italic text-olive">Two Experiences.</span>
          </h1>
          <p className="mt-6 max-w-md text-base text-muted-foreground leading-relaxed">
            One smooth bar for modern skincare. One rustic ghar soap for traditional cleansing.
            Crafted by hand, made for everyday rituals.
          </p>
          <div className="mt-8">
            <button onClick={onShop} className="btn-primary">Shop Now</button>
          </div>
        </div>
        <div className="relative">
          <img
            src={heroSoaps}
            alt="Velora handmade soaps"
            width={1024}
            height={1024}
            className="w-full rounded-[2rem] shadow-[var(--shadow-lift)] object-cover"
          />
          <span className="absolute -bottom-3 left-4 bg-card text-xs eyebrow px-4 py-2 rounded-full shadow-[var(--shadow-soft)]">
            Made by hand
          </span>
        </div>
      </div>
    </section>
  );
}

function Shop({ onAdd }: { onAdd: (p: Product) => void }) {
  return (
    <section id="shop" className="py-16 md:py-24 bg-secondary/50">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="text-center mb-12">
          <p className="eyebrow mb-3">Shop</p>
          <h2 className="text-3xl md:text-5xl">Take one home.</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {PRODUCTS.map((p) => (
            <article key={p.id} className="card-soft overflow-hidden flex flex-col">
              <div className="aspect-square overflow-hidden bg-muted">
                <Link to="/products/$productId" params={{ productId: p.id }} aria-label={`View ${p.name} details`}>
                  <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover" />
                </Link>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="eyebrow mb-2">{p.tag}</p>
                <h3 className="text-2xl mb-1">
                  <Link to="/products/$productId" params={{ productId: p.id }} className="hover:text-olive">
                    {p.name}
                  </Link>
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mt-2">{p.summary}</p>
                <div className="font-serif text-3xl text-olive mt-2 mb-5">₹{p.price}</div>
                <Link
                  to="/products/$productId"
                  params={{ productId: p.id }}
                  className="text-sm text-muted-foreground hover:text-foreground mb-4"
                >
                  View product details <span aria-hidden="true">→</span>
                </Link>
                <button onClick={() => onAdd(p)} className="btn-primary mt-auto">Add to Cart</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Why() {
  const cards = [
    { t: "Handmade", d: "Small batches, never mass-produced." },
    { t: "Chemical Free", d: "No sulfates, parabens, or dyes." },
    { t: "Skin Friendly", d: "pH-balanced for daily use." },
    { t: "Eco Packaging", d: "Recycled paper. Zero plastic." },
  ];
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="text-center mb-12">
          <p className="eyebrow mb-3">Why Velora</p>
          <h2 className="text-3xl md:text-5xl">Simple, honest soap.</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {cards.map((c) => (
            <div key={c.t} className="card-soft p-6 text-center">
              <h3 className="text-lg md:text-xl mb-2">{c.t}</h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-10 text-center">
        <div className="font-serif text-2xl mb-2">{BRAND}<span className="text-olive">.</span></div>
        <p className="text-sm text-muted-foreground">Handmade soap, the way nature intended.</p>
        <p className="text-xs text-muted-foreground mt-6">© {new Date().getFullYear()} {BRAND} Soap Co.</p>
      </div>
    </footer>
  );
}

/* ---------- Cart Drawer ---------- */
function CartDrawer({
  open, onClose, cart, total, setQty, removeItem, onConfirm,
}: {
  open: boolean; onClose: () => void; cart: CartItem[]; total: number;
  setQty: (id: string, qty: number) => void; removeItem: (id: string) => void; onConfirm: () => void;
}) {
  return (
    <>
      <div
        className={`fixed inset-0 bg-foreground/40 z-40 transition-opacity ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />
      <aside
        className={`fixed top-0 right-0 bottom-0 w-full sm:w-[420px] bg-background z-50 shadow-2xl flex flex-col transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between p-5 border-b border-border/60">
          <h3 className="font-serif text-2xl">Your Cart</h3>
          <button onClick={onClose} className="text-sm text-muted-foreground hover:text-foreground">Close ✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-20">Your cart is empty.</p>
          ) : (
            cart.map((i) => (
              <div key={i.id} className="flex gap-4 items-center">
                <img src={i.img} alt={i.name} className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="font-serif text-lg leading-tight">{i.name}</div>
                  <div className="text-xs text-muted-foreground">₹{i.price} each</div>
                  <div className="mt-2 inline-flex items-center border border-border rounded-full overflow-hidden">
                    <button onClick={() => setQty(i.id, i.qty - 1)} className="px-3 py-1 hover:bg-secondary" aria-label="Decrease">−</button>
                    <span className="px-3 text-sm w-8 text-center">{i.qty}</span>
                    <button onClick={() => setQty(i.id, i.qty + 1)} className="px-3 py-1 hover:bg-secondary" aria-label="Increase">+</button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-serif text-lg">₹{i.qty * i.price}</div>
                  <button onClick={() => removeItem(i.id)} className="text-xs text-muted-foreground hover:text-foreground mt-1">Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-5 border-t border-border/60 space-y-4">
          <div className="flex justify-between items-center">
            <span className="eyebrow">Total</span>
            <span className="font-serif text-2xl">₹{total}</span>
          </div>
          <button
            onClick={onConfirm}
            disabled={cart.length === 0}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Confirm Order on WhatsApp
          </button>
          <p className="text-[11px] text-muted-foreground text-center">
            Your order details will be sent via WhatsApp for confirmation.
          </p>
        </div>
      </aside>
    </>
  );
}

/* ---------- Profile Modal ---------- */
function ProfileModal({
  open, onClose, profile, setProfile,
}: {
  open: boolean; onClose: () => void; profile: Profile; setProfile: (p: Profile) => void;
}) {
  const [form, setForm] = useState<Profile>(profile);
  useEffect(() => { setForm(profile); }, [profile, open]);

  if (!open) return null;
  const save = () => { setProfile(form); onClose(); };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40" onClick={onClose}>
      <div
        className="bg-background rounded-2xl shadow-2xl w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-serif text-2xl">Your Profile</h3>
          <button onClick={onClose} className="text-sm text-muted-foreground hover:text-foreground">✕</button>
        </div>
        <p className="text-xs text-muted-foreground mb-5">Saved on this device. Used for WhatsApp orders.</p>
        <div className="space-y-4">
          <Field label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Riya Sharma" />
          <Field label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="+91 98xxxxxxxx" />
          <Field label="Address" value={form.address} onChange={(v) => setForm({ ...form, address: v })} placeholder="Street, City, Pincode" textarea />
        </div>
        <button onClick={save} className="btn-primary w-full mt-6">Save Profile</button>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, textarea }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; textarea?: boolean;
}) {
  const cls = "w-full rounded-xl border border-border bg-card px-4 py-3 text-sm focus:outline-none focus:border-olive";
  return (
    <label className="block">
      <span className="eyebrow block mb-2">{label}</span>
      {textarea ? (
        <textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={cls} />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={cls} />
      )}
    </label>
  );
}
