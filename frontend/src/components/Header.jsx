import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";
import { NAV } from "../data";

export default function Header({ cartCount, wishCount, onSearch }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (q.trim()) onSearch(q.trim());
  };

  return (
    <>
      <div className="announce">
        <span>✦ Festive Collection Live Now</span><span className="sep">|</span>
        <span>Up to 30% Off on Select Sarees</span><span className="sep">|</span>
        <span>Free Shipping Above ₹2,000 ✦</span>
      </div>
      <header>
        <div className="head-main">
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
            <Icon name="menu" />
          </button>
          <Link to="/" className="logo" aria-label="Simha Varahi Collection">
            <img src="/images/logo.png" alt="Simha Varahi Collection" className="logo-img" />
            <div><b>Simha Varahi</b><small>COLLECTION</small></div>
          </Link>
          <form className="search" onSubmit={submit} role="search">
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="Search for sarees, collections..." aria-label="Search" />
            <button type="submit" aria-label="Search"><Icon name="search" /></button>
          </form>
          <div className="icons">
            <a href="#" className="icon-btn"><Icon name="user" /><small>Account</small></a>
            <a href="#" className="icon-btn"><Icon name="heart" /><small>Wishlist</small>
              <span className="badge-count">{wishCount}</span></a>
            <a href="#" className="icon-btn"><Icon name="cart" /><small>Cart</small>
              <span className="badge-count">{cartCount}</span></a>
          </div>
        </div>
        <nav className={open ? "open" : ""}>
          <ul>
            {NAV.map(([label, href]) => (
              <li key={label}>
                {href.startsWith("/") ? (
                  <Link to={href} onClick={() => setOpen(false)}>{label}</Link>
                ) : (
                  <a href={href} onClick={() => setOpen(false)}>{label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
