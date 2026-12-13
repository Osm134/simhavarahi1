import { useState, useRef } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Sprite } from "./components/Icon";
import Header from "./components/Header";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminProducts from "./pages/AdminProducts";
import AdminDashboard from "./pages/AdminDashboard";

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
    say(`Search for "${q}" - Use Products page to browse`);
  };

  const cartCount = cart.reduce((n, x) => n + x.qty, 0);

  return (
    <Router>
      <Sprite />
      <Header cartCount={cartCount} wishCount={wish.size} onSearch={search} />
      <Routes>
        <Route path="/" element={<Home wish={wish} onWish={toggleWish} onAdd={addToCart} />} />
        <Route path="/services" element={<Services />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>}/>
        <Route path="/admin" element={<AdminDashboard/>}/>
        <Route path="/admin/products" element={<AdminProducts/>}/>

      </Routes>
      <div className={`toast ${toast ? "show" : ""}`}>{toast}</div>
    </Router>
  );
}
