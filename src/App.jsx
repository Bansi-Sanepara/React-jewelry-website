import { useState, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Tenor+Sans&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --gold: #b8923a; --gold-light: #d4a84b; --cream: #faf8f4;
    --dark: #1a1714; --mid: #6b635a; --border: rgba(184,146,58,0.2);
    --serif: 'Cormorant Garamond', serif; --sans: 'Tenor Sans', sans-serif;
  }
  body { background: var(--cream); color: var(--dark); font-family: var(--serif); overflow-x: hidden; cursor: none; }

  .cursor { position: fixed; width: 8px; height: 8px; background: var(--gold); border-radius: 50%; pointer-events: none; z-index: 9999; transform: translate(-50%,-50%); transition: transform .15s; }
  .cursor-ring { position: fixed; width: 32px; height: 32px; border: 1px solid var(--gold); border-radius: 50%; pointer-events: none; z-index: 9998; transform: translate(-50%,-50%); transition: all .35s cubic-bezier(.16,1,.3,1); }

  nav { display: flex; justify-content: space-between; align-items: center; padding: 1.8rem 5rem; position: fixed; top: 0; width: 100%; z-index: 500; background: rgba(250,248,244,0.94); backdrop-filter: blur(12px); border-bottom: 0.5px solid var(--border); }
  .logo { font-family: var(--serif); font-size: 1.4rem; letter-spacing: .35em; font-weight: 300; text-transform: uppercase; }
  .logo span { color: var(--gold); }
  .nav-links { display: flex; gap: 2.5rem; list-style: none; }
  .nav-links a { font-family: var(--sans); font-size: .68rem; letter-spacing: .18em; text-transform: uppercase; color: var(--mid); text-decoration: none; transition: color .3s; }
  .nav-links a:hover { color: var(--gold); }
  .nav-btn { font-family: var(--sans); font-size: .65rem; letter-spacing: .18em; text-transform: uppercase; padding: .55rem 1.4rem; border: 0.5px solid var(--gold); color: var(--gold); background: transparent; cursor: none; transition: all .3s; }
  .nav-btn:hover { background: var(--gold); color: var(--cream); }

  .hero { min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr; padding-top: 5.5rem; }
  .hero-left { display: flex; flex-direction: column; justify-content: center; padding: 5rem 4rem 5rem 5rem; }
  .eyebrow { font-family: var(--sans); font-size: .65rem; letter-spacing: .35em; text-transform: uppercase; color: var(--gold); margin-bottom: 1.8rem; opacity: 0; animation: fadeUp .8s .2s forwards; }
  h1 { font-size: clamp(3.2rem, 4.5vw, 5.2rem); font-weight: 300; line-height: 1.05; margin-bottom: 1.8rem; opacity: 0; animation: fadeUp .8s .4s forwards; }
  h1 em { font-style: italic; color: var(--gold); }
  .hero-sub { font-size: 1rem; color: var(--mid); line-height: 1.9; max-width: 320px; font-weight: 300; margin-bottom: 3rem; opacity: 0; animation: fadeUp .8s .6s forwards; }
  .btn-row { display: flex; gap: 1.2rem; opacity: 0; animation: fadeUp .8s .8s forwards; }
  .btn-dark { font-family: var(--sans); font-size: .68rem; letter-spacing: .2em; text-transform: uppercase; padding: .85rem 2.2rem; background: var(--dark); color: var(--cream); border: none; cursor: none; transition: background .3s; }
  .btn-dark:hover { background: var(--gold); }
  .btn-outline { font-family: var(--sans); font-size: .68rem; letter-spacing: .2em; text-transform: uppercase; padding: .85rem 2.2rem; background: transparent; color: var(--dark); border: 0.5px solid var(--dark); cursor: none; transition: all .3s; }
  .btn-outline:hover { border-color: var(--gold); color: var(--gold); }

  .hero-right { position: relative; overflow: hidden; }
  .hero-right img { width: 100%; height: 100%; object-fit: cover; opacity: 0; animation: fadeIn 1.2s .3s forwards; }
  .hero-tag { position: absolute; bottom: 3rem; left: 3rem; background: rgba(250,248,244,.93); backdrop-filter: blur(6px); padding: 1.2rem 1.6rem; border-left: 2px solid var(--gold); opacity: 0; animation: fadeUp .8s 1s forwards; }
  .hero-tag small { font-family: var(--sans); font-size: .6rem; letter-spacing: .25em; text-transform: uppercase; color: var(--gold); display: block; margin-bottom: .3rem; }
  .hero-tag strong { font-size: 1.5rem; font-weight: 300; }

  .ticker { background: var(--dark); padding: .7rem 0; overflow: hidden; }
  .ticker-track { display: flex; gap: 0; animation: ticker 22s linear infinite; white-space: nowrap; }
  .ticker-track span { font-family: var(--sans); font-size: .6rem; letter-spacing: .25em; text-transform: uppercase; color: rgba(250,248,244,.5); padding: 0 2.5rem; }
  .ticker-track span em { color: var(--gold); font-style: normal; }

  .section { padding: 7rem 5rem; }
  .section-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 4rem; }
  .section-label { font-family: var(--sans); font-size: .65rem; letter-spacing: .3em; text-transform: uppercase; color: var(--gold); margin-bottom: .8rem; }
  h2 { font-size: clamp(2.2rem, 3vw, 3.2rem); font-weight: 300; line-height: 1.1; }
  h2 em { font-style: italic; }
  .view-all { font-family: var(--sans); font-size: .65rem; letter-spacing: .2em; text-transform: uppercase; color: var(--mid); text-decoration: none; border-bottom: 0.5px solid var(--border); padding-bottom: .2rem; transition: color .3s; cursor: none; }
  .view-all:hover { color: var(--gold); border-color: var(--gold); }
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
  .card { position: relative; cursor: none; }
  .card-img { overflow: hidden; aspect-ratio: 3/4; background: #e8e4dc; }
  .card-img img { width: 100%; height: 100%; object-fit: cover; transition: transform .7s cubic-bezier(.16,1,.3,1); }
  .card:hover .card-img img { transform: scale(1.06); }
  .card-overlay { position: absolute; inset: 0; background: rgba(26,23,20,0); transition: background .4s; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 1.5rem; }
  .card:hover .card-overlay { background: rgba(26,23,20,.18); }
  .card-btn { font-family: var(--sans); font-size: .6rem; letter-spacing: .2em; text-transform: uppercase; padding: .55rem 1.3rem; background: var(--cream); color: var(--dark); border: none; opacity: 0; transform: translateY(8px); transition: all .35s; cursor: none; }
  .card:hover .card-btn { opacity: 1; transform: translateY(0); }
  .card-info { padding: 1.1rem 0 .3rem; }
  .card-name { font-size: 1.05rem; font-weight: 300; margin-bottom: .25rem; }
  .card-price { font-family: var(--sans); font-size: .75rem; color: var(--gold); letter-spacing: .1em; }
  .card-tag { position: absolute; top: 1rem; left: 1rem; font-family: var(--sans); font-size: .55rem; letter-spacing: .2em; text-transform: uppercase; padding: .3rem .7rem; background: var(--dark); color: var(--cream); }

  .feature-strip { display: grid; grid-template-columns: 1fr 1fr; min-height: 70vh; background: var(--dark); }
  .feature-img { overflow: hidden; }
  .feature-img img { width: 100%; height: 100%; object-fit: cover; opacity: .75; transition: opacity .5s; }
  .feature-img:hover img { opacity: .9; }
  .feature-content { display: flex; flex-direction: column; justify-content: center; padding: 5rem; }
  .feature-content .eyebrow { color: var(--gold-light); animation: none; opacity: 1; }
  .feature-content h2 { color: var(--cream); margin-bottom: 1.5rem; }
  .feature-content p { color: rgba(250,248,244,.6); font-size: 1rem; line-height: 1.9; font-weight: 300; max-width: 340px; margin-bottom: 2.5rem; }
  .btn-gold { font-family: var(--sans); font-size: .68rem; letter-spacing: .2em; text-transform: uppercase; padding: .85rem 2.2rem; background: var(--gold); color: var(--cream); border: none; cursor: none; transition: background .3s; width: fit-content; }
  .btn-gold:hover { background: var(--gold-light); }

  .materials { padding: 7rem 5rem; background: #f3f0ea; }
  .materials h2 { text-align: center; margin-bottom: .8rem; }
  .materials .section-label { text-align: center; margin-bottom: .5rem; }
  .mat-sub { text-align: center; color: var(--mid); font-size: 1rem; font-weight: 300; margin-bottom: 4rem; }
  .mat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--border); }
  .mat-item { background: #f3f0ea; padding: 3rem 2rem; text-align: center; transition: background .3s; }
  .mat-item:hover { background: var(--cream); }
  .mat-icon { font-size: 1.8rem; margin-bottom: 1.2rem; }
  .mat-item h3 { font-size: 1.2rem; font-weight: 300; margin-bottom: .6rem; letter-spacing: .05em; }
  .mat-item p { font-family: var(--sans); font-size: .7rem; color: var(--mid); line-height: 1.7; letter-spacing: .05em; }

  .testimonial { padding: 7rem 5rem; display: flex; flex-direction: column; align-items: center; text-align: center; }
  .t-line { width: 40px; height: 1px; background: var(--gold); margin: 0 auto 2rem; }
  blockquote { font-size: clamp(1.4rem, 2.5vw, 2rem); font-weight: 300; font-style: italic; line-height: 1.5; max-width: 680px; margin-bottom: 2rem; }
  cite { font-family: var(--sans); font-size: .65rem; letter-spacing: .25em; text-transform: uppercase; color: var(--mid); }

  .newsletter { background: var(--dark); padding: 6rem 5rem; display: flex; flex-direction: column; align-items: center; text-align: center; }
  .newsletter .eyebrow { color: var(--gold-light); animation: none; opacity: 1; }
  .newsletter h2 { color: var(--cream); margin-bottom: 1rem; }
  .newsletter p { color: rgba(250,248,244,.5); font-size: .95rem; font-weight: 300; margin-bottom: 2.5rem; }
  .email-row { display: flex; max-width: 420px; width: 100%; }
  .email-row input { flex: 1; padding: .85rem 1.2rem; background: transparent; border: 0.5px solid rgba(184,146,58,.4); color: var(--cream); font-family: var(--sans); font-size: .75rem; letter-spacing: .1em; outline: none; }
  .email-row input::placeholder { color: rgba(250,248,244,.3); }
  .email-row button { font-family: var(--sans); font-size: .65rem; letter-spacing: .2em; text-transform: uppercase; padding: .85rem 1.6rem; background: var(--gold); color: var(--cream); border: none; cursor: none; transition: background .3s; }
  .email-row button:hover { background: var(--gold-light); }

  footer { padding: 3rem 5rem; border-top: 0.5px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
  .footer-logo { font-family: var(--serif); font-size: 1.1rem; letter-spacing: .3em; font-weight: 300; text-transform: uppercase; }
  .footer-logo span { color: var(--gold); }
  .footer-links { display: flex; gap: 2rem; }
  .footer-links a { font-family: var(--sans); font-size: .6rem; letter-spacing: .15em; text-transform: uppercase; color: var(--mid); text-decoration: none; transition: color .3s; }
  .footer-links a:hover { color: var(--gold); }
  .footer-copy { font-family: var(--sans); font-size: .6rem; color: var(--mid); letter-spacing: .1em; }

  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
`;

const PRODUCTS = [
  { id: 1, name: "Aurum Solitaire Ring", price: "$2,840", tag: "New", img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80" },
  { id: 2, name: "Celestine Drop Earrings", price: "$1,620", tag: "", img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80" },
  { id: 3, name: "Lune Bangle", price: "$3,200", tag: "Bestseller", img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80" },
  { id: 4, name: "Veil Pendant Necklace", price: "$1,980", tag: "", img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80" },
];

const TICKER_ITEMS = [
  "18K Gold", "Ethically Sourced", "Handcrafted", "✦",
  "Diamond Certified", "Free Engraving", "Lifetime Polish", "✦",
  "18K Gold", "Ethically Sourced", "Handcrafted", "✦",
  "Diamond Certified", "Free Engraving", "Lifetime Polish", "✦",
];

const MATERIALS = [
  { icon: "◈", title: "18K Gold", desc: "Responsibly mined, refined to a warmth no alloy can replicate." },
  { icon: "◇", title: "Conflict-Free Diamonds", desc: "Every stone is certified under the Kimberley Process with full traceability." },
  { icon: "◉", title: "Rare Gemstones", desc: "Sapphires, rubies, and emeralds selected by hand in Bangkok and Jaipur." },
];

export default function AurumJewelry() {
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const move = (e) => {
      setCursor({ x: e.clientX, y: e.clientY });
      setTimeout(() => setRing({ x: e.clientX, y: e.clientY }), 60);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <style>{styles}</style>

      {/* Custom Cursor */}
      <div className="cursor" style={{ left: cursor.x, top: cursor.y }} />
      <div className="cursor-ring" style={{ left: ring.x, top: ring.y }} />

      {/* NAV */}
      <nav>
        <div className="logo">Au<span>rum</span></div>
        <ul className="nav-links">
          {["Collections", "Rings", "Necklaces", "About"].map((l) => (
            <li key={l}><a href="#">{l}</a></li>
          ))}
        </ul>
        <button className="nav-btn">Book Consultation</button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <p className="eyebrow">2025 Signature Collection</p>
          <h1>Worn by<br />those who<br /><em>seek less</em></h1>
          <p className="hero-sub">
            Each piece is cast by hand in 18K gold, shaped for those who believe elegance is silence.
          </p>
          <div className="btn-row">
            <button className="btn-dark">Explore Collection</button>
            <button className="btn-outline">Our Craft</button>
          </div>
        </div>
        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=900&q=85"
            alt="Lumière Ring"
          />
          <div className="hero-tag">
            <small>Signature Piece</small>
            <strong>Lumière Ring</strong>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-track">
          {TICKER_ITEMS.map((t, i) => (
            <span key={i}>{t === "✦" ? <em>{t}</em> : t}</span>
          ))}
        </div>
      </div>

      {/* COLLECTIONS */}
      <section className="section">
        <div className="section-header">
          <div>
            <p className="section-label">Curated for you</p>
            <h2>New <em>Arrivals</em></h2>
          </div>
          <a href="#" className="view-all">View all pieces</a>
        </div>
        <div className="grid-4">
          {PRODUCTS.map((p) => (
            <div className="card" key={p.id}>
              <div className="card-img">
                <img src={p.img} alt={p.name} />
                <div className="card-overlay">
                  <button className="card-btn">Quick View</button>
                </div>
              </div>
              {p.tag && <span className="card-tag">{p.tag}</span>}
              <div className="card-info">
                <p className="card-name">{p.name}</p>
                <p className="card-price">{p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURE STRIP */}
      <div className="feature-strip">
        <div className="feature-img">
          <img
            src="https://images.unsplash.com/photo-1573408301185-9519f94a07eb?w=800&q=80"
            alt="Craftsmanship"
          />
        </div>
        <div className="feature-content">
          <p className="eyebrow">The Aurum Standard</p>
          <h2><em>Crafted</em> not manufactured</h2>
          <p>
            Every Aurum piece begins as a sketch. Artisans with decades of experience shape each
            form by hand, setting stones with instruments thinner than a needle.
          </p>
          <button className="btn-gold">Our Atelier</button>
        </div>
      </div>

      {/* MATERIALS */}
      <section className="materials">
        <p className="section-label">What we use</p>
        <h2>Materials of <em>Substance</em></h2>
        <p className="mat-sub">Only the finest sources, traced from mine to atelier.</p>
        <div className="mat-grid">
          {MATERIALS.map((m) => (
            <div className="mat-item" key={m.title}>
              <div className="mat-icon">{m.icon}</div>
              <h3>{m.title}</h3>
              <p>{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="testimonial">
        <div className="t-line" />
        <blockquote>
          "I wear my Aurum ring every day. It feels like the quietest, most powerful thing I own."
        </blockquote>
        <cite>— Sofia A., London</cite>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <p className="eyebrow">Stay connected</p>
        <h2>First to know, <em>always</em></h2>
        <p>New collections, private events, and stories from the atelier.</p>
        <div className="email-row">
          <input type="email" placeholder="Your email address" />
          <button>Subscribe</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">Au<span>rum</span></div>
        <div className="footer-links">
          {["Privacy", "Terms", "Contact", "Instagram"].map((l) => (
            <a href="#" key={l}>{l}</a>
          ))}
        </div>
        <p className="footer-copy">© 2025 Aurum Atelier</p>
      </footer>
    </>
  );
}