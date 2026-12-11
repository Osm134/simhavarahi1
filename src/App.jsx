import { useState, useRef } from "react";
import { Sprite } from "./components/Icon";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { Benefits, Categories, NewArrivals, FestiveBanner, Story, Promise, Footer } from "./components/Sections";
import { PRODUCTS } from "./data";

export default function App() {
  const [cart, setCart] = useState([]);          // [{...product, qty}]
  const [wish, setWish] = useState(new Set());
  const [toast, setToast] = useState("");
  const timer = useRef();

  const say = (msg) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 2000);
  };

  const addToCart = (p) => {
    setCart((c) => {
      const found = c.find((x) => x.id === p.id);
      return found ? c.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x)) : [...c, { ...p, qty: 1 }];
    });
    say(`${p.name} added to cart`);
  };

  const toggleWish = (id) =>
    setWish((w) => {
      const next = new Set(w);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const search = (q) => {
    const hits = PRODUCTS.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
    say(hits.length ? `${hits.length} result(s) for “${q}”` : `No results for “${q}”`);
  };

  const cartCount = cart.reduce((n, x) => n + x.qty, 0);

  return (
    <>
      <Sprite />
      <Header cartCount={cartCount} wishCount={wish.size} onSearch={search} />
      <Hero />
      <Benefits />
      <Categories />
      <section className="block" id="products">
        <NewArrivals wish={wish} onWish={toggleWish} onAdd={addToCart} />
        <div className="wrap">
          <FestiveBanner />
          <Story />
        </div>
      </section>
      <Promise />
      <Footer />
      <div className={`toast ${toast ? "show" : ""}`}>{toast}</div>
    </>
  );
}
