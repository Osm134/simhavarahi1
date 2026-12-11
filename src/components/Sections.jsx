import { Icon } from "./Icon";
import { CATEGORIES, PRODUCTS, formatINR } from "../data";

export function Benefits() {
  const items = [
    ["truck", "Free Shipping", "On orders above ₹2,000"],
    ["shield", "Secure Payments", "100% safe and trusted"],
    ["box", "Easy Returns", "7-day return policy"],
    ["headset", "Customer Support", "Mon – Sat, 9 AM – 7 PM"],
  ];
  return (
    <div className="benefits">
      <div className="wrap">
        {items.map(([icon, t, s]) => (
          <div className="benefit" key={t}>
            <Icon name={icon} />
            <div><b>{t}</b><span>{s}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Categories() {
  return (
    <section className="block" id="categories">
      <div className="wrap">
        <div className="title"><h2>Shop by Category</h2><p>Explore our curated saree collections</p></div>
        <div className="cats">
          {CATEGORIES.map((c) => (
            <a href="#products" className="cat" key={c.name}>
              <div className="ph">
                <div style={{ backgroundImage: `url('${c.img}'), linear-gradient(135deg,${c.grad})` }} />
              </div>
              <div className="lbl">{c.name} <Icon name="arrow-r" /></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductCard({ p, wished, onWish, onAdd }) {
  const off = Math.round((1 - p.price / p.orig) * 100);
  return (
    <article className="card">
      <div className="img">
        <div style={{ backgroundImage: `url('${p.img}'), linear-gradient(160deg,${p.grad})` }} />
        {p.badge && <span className={`tag ${p.badge === "New" ? "new" : "best"}`}>{p.badge}</span>}
        <button className={`heart ${wished ? "on" : ""}`} onClick={() => onWish(p.id)} aria-label="Add to wishlist">
          <Icon name="heart" />
        </button>
      </div>
      <div className="info">
        <h3>{p.name}</h3>
        <div className="price"><b>{formatINR(p.price)}</b><s>{formatINR(p.orig)}</s><em>({off}% Off)</em></div>
        <button className="add" onClick={() => onAdd(p)}>Add to Cart</button>
      </div>
    </article>
  );
}

export function NewArrivals({ wish, onWish, onAdd }) {
  return (
    <div className="wrap">
      <div className="title"><h2>New Arrivals</h2><p>Fresh designs for your special moments</p></div>
      <div className="grid">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} p={p} wished={wish.has(p.id)} onWish={onWish} onAdd={onAdd} />
        ))}
      </div>
    </div>
  );
}

export function FestiveBanner() {
  const lamp = { stroke: "var(--gold)", strokeWidth: 1 };
  return (
    <div className="banner">
      <Icon name="lamp" className="i diya l" style={lamp} />
      <div className="in">
        <small>— FESTIVE SPECIAL —</small>
        <h2>Up to 30% Off</h2>
        <p>On Select Collections</p>
        <a href="#products" className="btn">Shop Now <Icon name="arrow-r" /></a>
      </div>
      <Icon name="lamp" className="i diya r" style={lamp} />
    </div>
  );
}

export function Story() {
  return (
    <div className="story" id="story">
      <div className="photo" role="img" aria-label="Traditional handloom weaving" />
      <div className="txt">
        <h2>Our Story</h2>
        <p>At Simha Varahi Collection, we celebrate India's rich textile heritage by bringing you finely crafted sarees that blend tradition, artistry and modern elegance.</p>
        <a href="#" className="btn">Know More <Icon name="arrow-r" /></a>
      </div>
    </div>
  );
}

export function Promise() {
  const items = [
    ["gem", "Premium Quality", "Authentic & handpicked"],
    ["lotus", "Traditional Craft", "Weavers & artisans support"],
    ["award", "Curated Collections", "For every occasion"],
    ["leaf", "Timeless Styles", "Classic yet contemporary"],
  ];
  return (
    <section className="block">
      <div className="wrap">
        <div className="title"><h2>Our Promise</h2></div>
        <div className="promise">
          {items.map(([icon, t, s]) => (
            <div key={t}><Icon name={icon} /><b>{t}</b><span>{s}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="contact">
      <div className="wrap fgrid">
        <div>
          <a href="#" className="logo">
            <svg viewBox="0 0 64 64"><use href="#lotus" /></svg>
            <div><b>Simha Varahi</b><small>COLLECTION</small></div>
          </a>
          <p>Divine Grace • Timeless Tradition. Finely crafted sarees that blend heritage, artistry and modern elegance.</p>
        </div>
        <div><h4>Quick Links</h4><ul>
          <li><a href="#">Home</a></li><li><a href="#products">New Arrivals</a></li>
          <li><a href="#products">Best Sellers</a></li><li><a href="#story">About Us</a></li>
          <li><a href="#contact">Contact</a></li></ul></div>
        <div><h4>Saree Categories</h4><ul>
          <li><a href="#categories">Silk Sarees</a></li><li><a href="#categories">Linen Sarees</a></li>
          <li><a href="#categories">Tissue Sarees</a></li><li><a href="#categories">Party Wear</a></li></ul></div>
        <div><h4>Customer Support</h4><ul>
          <li>Mon – Sat, 9 AM – 7 PM</li><li><a href="#">Shipping &amp; Returns</a></li>
          <li><a href="#">Track Your Order</a></li><li><a href="#">FAQs</a></li></ul></div>
      </div>
      <div className="copy">© {new Date().getFullYear()} Simha Varahi Collection. All rights reserved.</div>
    </footer>
  );
}
