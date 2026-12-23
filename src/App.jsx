import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  SlidersHorizontal,
  ChevronDown,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Check,
  Star,
  Truck,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { products, categories } from "./data";
const money = (n) => "₹" + n.toLocaleString("en-IN");
function App() {
  const [category, setCategory] = useState("All"),
    [audience, setAudience] = useState("All"),
    [query, setQuery] = useState(""),
    [sort, setSort] = useState("featured"),
    [maxPrice, setMaxPrice] = useState(4000),
    [size, setSize] = useState("All"),
    [drawer, setDrawer] = useState(""),
    [cart, setCart] = useState(() =>
      JSON.parse(localStorage.getItem("threadly-cart") || "[]"),
    ),
    [wish, setWish] = useState(() =>
      JSON.parse(localStorage.getItem("threadly-wish") || "[]"),
    ),
    [selected, setSelected] = useState({}),
    [notice, setNotice] = useState("");
  useEffect(
    () => localStorage.setItem("threadly-cart", JSON.stringify(cart)),
    [cart],
  );
  useEffect(
    () => localStorage.setItem("threadly-wish", JSON.stringify(wish)),
    [wish],
  );
  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (audience === "All" ||
          p.audience === audience ||
          p.audience === "Unisex") &&
        p.sale <= maxPrice &&
        (size === "All" || p.sizes.includes(size)) &&
        (p.name + " " + p.category + " " + p.audience)
          .toLowerCase()
          .includes(query.toLowerCase()),
    );
    if (sort === "low") list.sort((a, b) => a.sale - b.sale);
    if (sort === "high") list.sort((a, b) => b.sale - a.sale);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, audience, maxPrice, size, query, sort]);
  const count = cart.reduce((s, x) => s + x.qty, 0),
    subtotal = cart.reduce((s, x) => s + x.sale * x.qty, 0);
  const toast = (t) => {
    setNotice(t);
    setTimeout(() => setNotice(""), 2200);
  };
  const add = (p) => {
    const s = selected[p.id] || "M";
    setCart((old) => {
      let found = old.find((x) => x.id === p.id && x.size === s);
      return found
        ? old.map((x) =>
            x.id === p.id && x.size === s ? { ...x, qty: x.qty + 1 } : x,
          )
        : [...old, { ...p, size: s, qty: 1 }];
    });
    toast("Added to your bag");
  };
  const qty = (id, size, delta) =>
    setCart((old) =>
      old
        .map((x) =>
          x.id === id && x.size === size ? { ...x, qty: x.qty + delta } : x,
        )
        .filter((x) => x.qty > 0),
    );
  const toggleWish = (id) =>
    setWish((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id],
    );
  const ProductCard = ({ p }) => (
    <article className="product">
      <div className="product-photo" style={{ backgroundColor: p.tone }}>
        <img src={p.image} alt={p.name} loading="lazy" />
        {p.tag && <span className="tag">{p.tag}</span>}
        <button
          className={"heart " + (wish.includes(p.id) ? "active" : "")}
          onClick={() => toggleWish(p.id)}
          aria-label="Toggle wishlist"
        >
          <Heart
            size={19}
            fill={wish.includes(p.id) ? "currentColor" : "none"}
          />
        </button>
        <button className="quick" onClick={() => add(p)}>
          Add to bag <ArrowRight size={15} />
        </button>
      </div>
      <div className="product-info">
        <div className="product-meta">
          {p.category}{" "}
          <span>
            <Star size={13} fill="currentColor" /> {p.rating}
          </span>
        </div>
        <h3>{p.name}</h3>
        <p className="desc">{p.description}</p>
        <div className="price">
          {money(p.sale)} <del>{money(p.price)}</del>
          <b>{Math.round((1 - p.sale / p.price) * 100)}% off</b>
        </div>
        <div className="size-row">
          {p.sizes.map((s) => (
            <button
              key={s}
              className={(selected[p.id] || "M") === s ? "chosen" : ""}
              onClick={() => setSelected((v) => ({ ...v, [p.id]: s }))}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
  return (
    <div>
      <div className="announcement">
        A little something for your everyday — free shipping on orders over
        ₹1,499
      </div>
      <header className="header">
        <button className="mobile-menu" onClick={() => setDrawer("menu")}>
          <Menu />
        </button>
        <a className="logo" href="#">
          threadly<span>.</span>
        </a>
        <nav>
          {["New In", "Women", "Men", "Kids", "Collections"].map((n, i) => (
            <button
              key={n}
              onClick={() => {
                setCategory(i === 0 ? "All" : i === 4 ? "Occasionwear" : "All");
                setAudience(
                  i === 1
                    ? "Women"
                    : i === 2
                      ? "Men"
                      : i === 3
                        ? "Kids"
                        : "All",
                );
              }}
            >
              {n}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <label className="search">
            <Search size={18} />
            <input
              placeholder="Search styles, categories..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <button onClick={() => setDrawer("wishlist")} aria-label="Wishlist">
            <Heart />
            <small>{wish.length}</small>
          </button>
          <button onClick={() => setDrawer("cart")} aria-label="Shopping bag">
            <ShoppingBag />
            <small>{count}</small>
          </button>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">
              <Sparkles size={15} /> THE EVERYDAY EDIT
            </span>
            <h1>
              Wear what
              <br />
              <em>moves you.</em>
            </h1>
            <p>
              Thoughtful essentials, standout pieces and everything in between.
              Find your next favourite here.
            </p>
            <button
              className="dark-btn"
              onClick={() => {
                setCategory("All");
                document
                  .getElementById("shop")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore collection <ArrowRight size={17} />
            </button>
            <div className="hero-note">
              <span>✳</span> New season. New energy.
            </div>
          </div>
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1300&q=90"
              alt="Fashion collection"
            />
            <div className="image-stamp">
              STYLE
              <br />
              YOUR
              <br />
              STORY
            </div>
          </div>
        </section>
        <section className="benefits">
          <div>
            <Truck />
            <span>
              <b>Free delivery</b>
              <small>On orders over ₹1,499</small>
            </span>
          </div>
          <div>
            <RotateCcw />
            <span>
              <b>Easy returns</b>
              <small>7-day return window</small>
            </span>
          </div>
          <div>
            <ShieldCheck />
            <span>
              <b>Secure checkout</b>
              <small>Your details stay protected</small>
            </span>
          </div>
        </section>
        <section className="category-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FIND YOUR FIT</span>
              <h2>Shop by category</h2>
            </div>
            <span className="muted">A good outfit starts here.</span>
          </div>
          <div className="category-list">
            {categories.slice(1).map((c) => (
              <button
                className={category === c.name ? "cat active" : "cat"}
                key={c.name}
                onClick={() => {
                  setCategory(c.name);
                  document
                    .getElementById("shop")
                    .scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>{c.icon}</span>
                <b>{c.name}</b>
                <small>{c.sub}</small>
              </button>
            ))}
          </div>
        </section>
        <section id="shop" className="shop-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">CURATED FOR YOU</span>
              <h2>
                Find your favourites<span className="dot">.</span>
              </h2>
              <p className="muted">{filtered.length} styles to explore</p>
            </div>
            <div className="sort">
              <SlidersHorizontal size={17} />
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>
            </div>
          </div>
          <div className="filters">
            <div className="pills">
              {["All", "Men", "Women", "Kids"].map((a) => (
                <button
                  key={a}
                  className={audience === a ? "selected" : ""}
                  onClick={() => setAudience(a)}
                >
                  {a === "All" ? "Everyone" : a}
                </button>
              ))}
            </div>
            <div className="filter-controls">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((c) => (
                  <option>{c.name}</option>
                ))}
              </select>
              <select value={size} onChange={(e) => setSize(e.target.value)}>
                {["All", "XS", "S", "M", "L", "XL"].map((s) => (
                  <option value={s}>{s === "All" ? "All sizes" : s}</option>
                ))}
              </select>
              <label className="range">
                Up to {money(maxPrice)}
                <input
                  type="range"
                  min="400"
                  max="4000"
                  step="100"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(+e.target.value)}
                />
              </label>
              <button
                className="reset"
                onClick={() => {
                  setCategory("All");
                  setAudience("All");
                  setSize("All");
                  setMaxPrice(4000);
                  setQuery("");
                }}
              >
                Reset
              </button>
            </div>
          </div>
          <div className="grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
          {!filtered.length && (
            <div className="empty">
              <h3>No styles found just yet.</h3>
              <p>Try changing your filters or search.</p>
              <button
                className="dark-btn"
                onClick={() => {
                  setCategory("All");
                  setAudience("All");
                  setSize("All");
                  setMaxPrice(4000);
                  setQuery("");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
        <section className="newsletter">
          <div>
            <span className="eyebrow">THE THREADLY NOTE</span>
            <h2>
              A little style in
              <br />
              <em>your inbox.</em>
            </h2>
            <p>
              New drops, outfit ideas and first dibs. No noise, just good
              things.
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast("You’re on the list — thank you!");
              e.target.reset();
            }}
          >
            <input type="email" placeholder="Your email address" required />
            <button>
              Sign me up <ArrowRight size={17} />
            </button>
          </form>
        </section>
      </main>
      <footer>
        <a className="logo" href="#">
          threadly<span>.</span>
        </a>
        <p>Wear your story. Every single day.</p>
        <div>© 2026 Threadly. Demo storefront.</div>
      </footer>
      {drawer && (
        <div className="overlay" onClick={() => setDrawer("")}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <h2>
                {drawer === "cart"
                  ? "Your bag"
                  : drawer === "wishlist"
                    ? "Your wishlist"
                    : "Explore"}
              </h2>
              <button onClick={() => setDrawer("")}>
                <X />
              </button>
            </div>
            {drawer === "cart" ? (
              <>
                {cart.length ? (
                  cart.map((x) => (
                    <div className="cart-item" key={x.id + "-" + x.size}>
                      <img src={x.image} />
                      <div className="cart-copy">
                        <b>{x.name}</b>
                        <small>
                          Size: {x.size} · {money(x.sale)}
                        </small>
                        <div className="stepper">
                          <button onClick={() => qty(x.id, x.size, -1)}>
                            <Minus size={14} />
                          </button>
                          {x.qty}
                          <button onClick={() => qty(x.id, x.size, 1)}>
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      <button
                        className="remove"
                        onClick={() => qty(x.id, x.size, -x.qty)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="empty-cart">
                    Your bag is waiting for something lovely.
                  </p>
                )}
                <div className="cart-bottom">
                  <div>
                    <span>Subtotal</span>
                    <b>{money(subtotal)}</b>
                  </div>
                  <small>Shipping calculated at checkout.</small>
                  <button
                    className="dark-btn full"
                    disabled={!cart.length}
                    onClick={() => setDrawer("checkout")}
                  >
                    Continue to checkout <ArrowRight size={17} />
                  </button>
                </div>
              </>
            ) : drawer === "wishlist" ? (
              <div className="wishlist-grid">
                {products
                  .filter((p) => wish.includes(p.id))
                  .map((p) => (
                    <div className="wish-item">
                      <img src={p.image} />
                      <b>{p.name}</b>
                      <span>{money(p.sale)}</span>
                      <button onClick={() => add(p)}>Add to bag</button>
                    </div>
                  ))}
                {!wish.length && (
                  <p className="empty-cart">
                    Save the pieces you love with the heart icon.
                  </p>
                )}
              </div>
            ) : drawer === "checkout" ? (
              <Checkout
                subtotal={subtotal}
                done={() => {
                  setCart([]);
                  setDrawer("");
                  toast("Demo order placed successfully!");
                }}
              />
            ) : (
              <div className="menu-links">
                {categories.map((c) => (
                  <button
                    onClick={() => {
                      setCategory(c.name);
                      setDrawer("");
                      document
                        .getElementById("shop")
                        .scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {c.name}
                    <ArrowRight />
                  </button>
                ))}
              </div>
            )}
          </aside>
        </div>
      )}
      {notice && (
        <div className="toast">
          <Check size={17} />
          {notice}
        </div>
      )}
    </div>
  );
}
function Checkout({ subtotal, done }) {
  return (
    <form
      className="checkout"
      onSubmit={(e) => {
        e.preventDefault();
        done();
      }}
    >
      <p className="muted">Demo checkout — no payment will be collected.</p>
      <label>
        Full name
        <input required placeholder="Your name" />
      </label>
      <label>
        Email address
        <input required type="email" placeholder="you@example.com" />
      </label>
      <label>
        Delivery address
        <textarea required placeholder="House no., street, city, PIN code" />
      </label>
      <div className="checkout-total">
        <span>Order total</span>
        <b>{money(subtotal)}</b>
      </div>
      <button className="dark-btn full">
        Place demo order <Check size={17} />
      </button>
    </form>
  );
}
export default App;
