// Placeholder data from the design mock-up.
// Replace PRODUCTS with your real data / API response.
export const PRODUCTS = [
  { id: 1, name: "Banarasi Silk Saree", price: 3299, orig: 4499, badge: "New", img: "/images/p1.jpg", grad: "#6a2a6e,#c9a24f" },
  { id: 2, name: "Floral Linen Saree", price: 1899, orig: 2499, badge: "Bestseller", img: "/images/p2.jpg", grad: "#e8dcc0,#a8c09a" },
  { id: 3, name: "Designer Tissue Saree", price: 2799, orig: 3799, img: "/images/p3.jpg", grad: "#d9a3c4,#f1d9c2" },
  { id: 4, name: "Party Wear Saree", price: 4299, orig: 5999, img: "/images/p4.jpg", grad: "#1d4a3a,#c9a24f" },
  { id: 5, name: "Kanchipuram Silk Saree", price: 5299, orig: 6999, img: "/images/p5.jpg", grad: "#7a1a30,#c9a24f" },
];

export const SLIDES = [
  { cls: "s1", eyebrow: "Royal Collection", title: "Handwoven", em: "Silk Sarees", text: "A blend of heritage, artistry, and elegance for every special occasion.", cta: "Shop Silk Sarees", href: "#categories" },
  { cls: "s2", eyebrow: "Party Collection", title: "", em: "Party Wear", after: " Sarees", text: "Glamorous sarees for parties, receptions and special celebrations.", cta: "Shop Party Wear", href: "#categories" },
  { cls: "s3", eyebrow: "Natural Collection", title: "Elegant", em: "Linen Sarees", text: "Lightweight, breathable and timeless designs for everyday elegance.", cta: "Explore Linen", href: "#categories" },
  { cls: "s4", eyebrow: "Festive Collection", title: "Royal", em: "Festive Sarees", text: "Celebrate weddings, festivals and unforgettable occasions in timeless elegance.", cta: "Explore Collection", href: "#products" },
];

export const CATEGORIES = [
  { name: "Silk Sarees", img: "/images/cat-silk.jpg", grad: "#8a1c2e,#c9a24f" },
  { name: "Linen Sarees", img: "/images/cat-linen.jpg", grad: "#d9d2a6,#8aa879" },
  { name: "Tissue Sarees", img: "/images/cat-tissue.jpg", grad: "#d7b3c9,#f1d9c2" },
  { name: "Party Wear", img: "/images/cat-party.jpg", grad: "#4a1238,#a0405e" },
  { name: "New Arrivals", img: "/images/cat-new.jpg", grad: "#e3a1ab,#f4d3c8" },
];

export const NAV = [
  ["Shop", "/products"], ["All Sarees ⌄", "#products"], ["Silk Sarees", "#categories"], ["Linen Sarees", "#categories"],
  ["Tissue Sarees", "#categories"], ["Party Wear", "#categories"], ["New Arrivals", "#products"],
  ["Best Sellers", "#products"], ["Services", "/services"], ["About Us", "#story"], ["Contact", "#contact"],
];

export const formatINR = (n) => "₹" + n.toLocaleString("en-IN");
