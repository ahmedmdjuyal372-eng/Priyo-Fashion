 "use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, Heart, Menu, Search, ShoppingBag, UserRound,
  Truck, ShieldCheck, Headphones, X
} from "lucide-react";

const categories = [
  { name: "Fashion", icon: "👗" },
  { name: "Electronics", icon: "📱" },
  { name: "Accessories", icon: "👜" },
  { name: "Men's Wear", icon: "👔" },
  { name: "Women's Wear", icon: "👚" },
  { name: "Home & Living", icon: "🏠" }
];

const products = [
  { id: 1, name: "Premium Casual Shirt", price: 850, oldPrice: 1100, category: "Fashion", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&q=85" },
  { id: 2, name: "Classic Wrist Watch", price: 1250, oldPrice: 1600, category: "Accessories", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=85" },
  { id: 3, name: "Wireless Headphones", price: 1450, oldPrice: 1900, category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=85" },
  { id: 4, name: "Everyday Shoulder Bag", price: 1150, oldPrice: 1450, category: "Accessories", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&q=85" }
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cartCount, setCartCount] = useState(0);

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  }), [search, category]);

  return (
    <main className="min-h-screen bg-white text-[#171321]">
      <div className="bg-[#171321] px-4 py-2 text-center text-xs font-medium tracking-wide text-white">
        Welcome to Priyo Fashion — style, quality and convenience in one place
      </div>

      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <button className="md:hidden" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
            <a href="#" className="leading-none">
              <span className="text-2xl font-black tracking-tight text-violet-700">Priyo</span>
              <span className="text-2xl font-black tracking-tight text-gray-900"> Fashion</span>
              <span className="mt-1 block text-[9px] font-semibold tracking-[0.24em] text-gray-400">YOUR STYLE, YOUR CHOICE</span>
            </a>
          </div>

          <div className="hidden max-w-xl flex-1 items-center rounded-full border border-gray-200 bg-gray-50 px-4 py-3 md:flex">
            <Search size={18} className="text-gray-400" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." className="ml-3 w-full bg-transparent text-sm outline-none" />
          </div>

          <div className="flex items-center gap-4">
            <button aria-label="Account" className="hidden sm:block"><UserRound size={21} /></button>
            <button aria-label="Wishlist" className="hidden sm:block"><Heart size={21} /></button>
            <button aria-label="Shopping bag" className="relative">
              <ShoppingBag size={22} />
              <span className="absolute -right-2 -top-2 min-w-4 rounded-full bg-violet-700 px-1 text-center text-[10px] text-white">{cartCount}</span>
            </button>
          </div>
        </div>
        <nav className="hidden items-center justify-center gap-9 border-t border-gray-100 py-3 text-sm font-semibold md:flex">
          <a href="#" className="text-violet-700">Home</a>
          <a href="#categories" className="hover:text-violet-700">Categories</a>
          <a href="#products" className="hover:text-violet-700">Shop</a>
          <a href="#benefits" className="hover:text-violet-700">Why Priyo</a>
          <a href="#footer" className="hover:text-violet-700">Contact</a>
        </nav>
        {menuOpen && (
          <nav className="grid gap-1 border-t p-4 text-sm font-semibold md:hidden">
            {[
              { label: "Home", href: "#" },
              { label: "Categories", href: "#categories" },
              { label: "Shop", href: "#products" },
              { label: "Why Priyo", href: "#benefits" },
              { label: "Contact", href: "#footer" }
            ].map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 hover:bg-violet-50">{item.label}</a>
            ))}
          </nav>
        )}
        <div className="px-4 pb-3 md:hidden">
          <div className="flex items-center rounded-full border bg-gray-50 px-4 py-2.5">
            <Search size={17} className="text-gray-400" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." className="ml-2 w-full bg-transparent text-sm outline-none" />
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-20">
        <div className="max-w-xl">
          <span className="inline-flex rounded-full bg-violet-50 px-4 py-2 text-xs font-bold tracking-wider text-violet-700">WELCOME TO PRIYO FASHION</span>
          <h1 className="mt-6 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
            Discover Your <span className="block text-violet-700">Perfect Style.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-gray-500">
            Explore fashion, gadgets and everyday essentials. Find the products you love, all in one place.
          </p>
          <a href="#products" className="mt-8 inline-flex items-center gap-3 rounded-full bg-violet-700 px-7 py-4 text-sm font-bold text-white transition hover:bg-violet-800">
            Explore Products <ArrowRight size={18} />
          </a>
        </div>
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=85" alt="Modern fashion store interior" className="h-72 w-full rounded-3xl object-cover shadow-xl md:h-[430px]" />
          <div className="absolute bottom-5 left-5 rounded-2xl bg-white p-4 shadow-lg">
            <p className="text-xs text-gray-500">Find your next favourite</p>
            <p className="font-bold">New Collection</p>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-8">
          <p className="text-xs font-bold tracking-[0.2em] text-violet-700">EXPLORE</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {categories.map((item) => (
            <button key={item.name} onClick={() => { setCategory(item.name === "Men's Wear" || item.name === "Women's Wear" || item.name === "Home & Living" ? "All" : item.name); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }} className="rounded-2xl border border-gray-100 bg-gray-50 p-5 text-center transition hover:border-violet-300 hover:bg-violet-50">
              <span className="text-4xl">{item.icon}</span>
              <span className="mt-3 block text-xs font-bold sm:text-sm">{item.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section id="products" className="bg-[#faf9fc] py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-violet-700">OUR COLLECTION</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight">Featured Products</h2>
            </div>
            <button onClick={() => setCategory("All")} className="text-sm font-bold text-violet-700">View all products →</button>
          </div>
          <div className="mb-6 flex flex-wrap gap-2">
            {["All", "Fashion", "Electronics", "Accessories"].map((item) => (
              <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-5 py-2.5 text-xs font-bold transition ${category === item ? "bg-violet-700 text-white" : "bg-white text-gray-600 hover:bg-violet-50"}`}>{item}</button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {visibleProducts.map((product) => (
              <article key={product.id} className="overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-lg">
                <div className="relative">
                  <img src={product.image} alt={product.name} className="h-44 w-full object-cover sm:h-56" />
                  <span className="absolute left-3 top-3 rounded-full bg-violet-700 px-3 py-1 text-[10px] font-bold text-white">SPECIAL PRICE</span>
                  <button aria-label="Toggle wishlist" onClick={() => setWishlist((current) => current.includes(product.id) ? current.filter((id) => id !== product.id) : [...current, product.id])} className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-sm">
                    <Heart size={17} className={wishlist.includes(product.id) ? "fill-red-500 text-red-500" : "text-gray-700"} />
                  </button>
                </div>
                <div className="p-3 sm:p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">{product.category}</p>
                  <h3 className="mt-1 min-h-10 text-sm font-bold">{product.name}</h3>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="font-black text-violet-700">৳{product.price.toLocaleString("en-BD")}</span>
                    <span className="text-xs text-gray-400 line-through">৳{product.oldPrice.toLocaleString("en-BD")}</span>
                  </div>
                  <button onClick={() => setCartCount((count) => count + 1)} className="mt-4 w-full rounded-xl bg-gray-950 py-3 text-xs font-bold text-white transition hover:bg-violet-700">Add to Cart</button>
                </div>
              </article>
            ))}
          </div>
          {visibleProducts.length === 0 && <p className="py-12 text-center text-sm text-gray-500">No products match your search.</p>}
        </div>
      </section>

      <section id="benefits" className="mx-auto grid max-w-7xl gap-4 px-4 py-14 sm:grid-cols-3">
        {[
          { Icon: Truck, title: "Delivery Convenience", desc: "A smooth delivery experience across Bangladesh." },
          { Icon: ShieldCheck, title: "Shopping Confidence", desc: "Clear product and order information." },
          { Icon: Headphones, title: "Helpful Support", desc: "Customer support information in one place." }
        ].map(({ Icon, title, desc }) => (
          <div key={title} className="rounded-2xl border border-gray-100 p-6 text-center">
            <Icon size={30} className="mx-auto text-violet-700" />
            <h3 className="mt-4 font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">{desc}</p>
          </div>
        ))}
      </section>

      <footer id="footer" className="bg-[#171321] px-4 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div>
            <h2 className="text-2xl font-black">Priyo <span className="text-violet-300">Fashion</span></h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-400">Your style, your choice. A destination for fashion, gadgets and everyday essentials.</p>
          </div>
          <div>
            <h3 className="font-bold">Customer Care</h3>
            <p className="mt-3 text-sm text-gray-400">Bangladesh</p>
            <p className="mt-2 text-sm text-gray-400">Contact details will be added before launch.</p>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-gray-500">© {new Date().getFullYear()} Priyo Fashion. All rights reserved.</div>
      </footer>
    </main>
  );
}
