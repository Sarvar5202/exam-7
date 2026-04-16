import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  useFeaturedProducts,
  useDailyDeals,
  useBestSells,
} from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import { useCartStore } from "@/store/cartStore";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductCardSkeleton } from "@/components/ui/Spinner";
import { Rating } from "@/components/ui/Rating";
import { formatPrice } from "@/utils/searchParams";

const TOP_SECTIONS = [
  {
    key: "top_selling",
    label: "Top Selling",
    items: [
      {
        img: "/assets/images/TopSellingGrid-col1-1.png",
        name: "Nestle Original Coffee-Mate Coffee Creamer",
        price: 32.85,
        old: 55.8,
      },
      {
        img: "/assets/images/TopSellingGrid-col1-2.png",
        name: "Seeds of Change Organic Quinoa, Brown, & Red Rice",
        price: 32.85,
        old: 55.8,
      },
      {
        img: "/assets/images/TopSellingGrid-col1-3.png",
        name: "Naturally Flavored Cinnamon Vanilla Light Roast Coffee",
        price: 32.85,
        old: 55.8,
      },
    ],
  },
  {
    key: "trending",
    label: "Trending Products",
    items: [
      {
        img: "/assets/images/TopSellingGrid-col2-1.png",
        name: "Organic Cage-Free Grade A Large Brown Eggs",
        price: 32.85,
        old: 55.8,
      },
      {
        img: "/assets/images/TopSellingGrid-col2-2.png",
        name: "Seeds of Change Organic Quinoa, Brown, & Red Rice",
        price: 32.85,
        old: 55.8,
      },
      {
        img: "/assets/images/TopSellingGrid-col2-3.png",
        name: "Naturally Flavored Cinnamon Vanilla Light Roast Coffee",
        price: 32.85,
        old: 55.8,
      },
    ],
  },
  {
    key: "recently",
    label: "Recently added",
    items: [
      {
        img: "/assets/images/TopSellingGrid-col3-1.png",
        name: "Pepperidge Farm Farmhouse Hearty White Bread",
        price: 32.85,
        old: 55.8,
      },
      {
        img: "/assets/images/TopSellingGrid-col3-2.png",
        name: "Organic Frozen Triple Berry Blend",
        price: 32.85,
        old: 55.8,
      },
      {
        img: "/assets/images/TopSellingGrid-col3-3.png",
        name: "Oroweat Country Buttermilk Bread",
        price: 32.85,
        old: 55.8,
      },
    ],
  },
  {
    key: "top_rated",
    label: "Top Rated",
    items: [
      {
        img: "/assets/images/TopSellingGrid-col4-1.png",
        name: "Foster Farms Takeout Crispy Classic Buffalo Wings",
        price: 32.85,
        old: 55.8,
      },
      {
        img: "/assets/images/TopSellingGrid-col4-2.png",
        name: "Angie's Boomchickapop Sweet & Salty Kettle Corn",
        price: 32.85,
        old: 55.8,
      },
      {
        img: "/assets/images/TopSellingGrid-col4-3.png",
        name: "All Natural Italian-Style Chicken Meatballs",
        price: 32.85,
        old: 55.8,
      },
    ],
  },
];

const MOCK_BEST_SELLS = [
  {
    id: "m1",
    slug: "#",
    name: "All Natural Italian-Style Chicken Meatballs",
    image_url: "/assets/images/TopSellingGrid-col1-1.png",
    price: 238.85,
    old_price: 245.8,
    rating: 4,
    sold: 90,
    brand: "Hodo Foods",
    badge: { label: "Save 35%", bg: "#2db224" },
  },
  {
    id: "m2",
    slug: "#",
    name: "Angie's Boomchickapop Sweet and womnies",
    image_url: "/assets/images/TopSellingGrid-col2-1.png",
    price: 238.85,
    old_price: 245.8,
    rating: 4,
    sold: 90,
    brand: "Hodo Foods",
    badge: { label: "Sale", bg: "#3bc9db" },
  },
  {
    id: "m3",
    slug: "#",
    name: "Foster Farms Takeout Crispy Classic",
    image_url: "/assets/images/TopSellingGrid-col3-1.png",
    price: 238.85,
    old_price: 245.8,
    rating: 4,
    sold: 90,
    brand: "Hodo Foods",
    badge: { label: "Best sale", bg: "#f59f00" },
  },
  {
    id: "m4",
    slug: "#",
    name: "Blue Diamond Almonds Lightly Salted",
    image_url: "/assets/images/TopSellingGrid-col4-1.png",
    price: 238.85,
    old_price: 245.8,
    rating: 4,
    sold: 90,
    brand: "Hodo Foods",
    badge: { label: "Save 15%", bg: "#f13a2f" },
  },
  {
    id: "m5",
    slug: "#",
    name: "Organic Cage-Free Grade A Large Brown Eggs",
    image_url: "/assets/images/TopSellingGrid-col1-2.png",
    price: 238.85,
    old_price: 245.8,
    rating: 4,
    sold: 90,
    brand: "Hodo Foods",
    badge: { label: "Save 35%", bg: "#2db224" },
  },
  {
    id: "m6",
    slug: "#",
    name: "Naturally Flavored Cinnamon Vanilla Roast Coffee",
    image_url: "/assets/images/TopSellingGrid-col2-2.png",
    price: 238.85,
    old_price: 245.8,
    rating: 4,
    sold: 90,
    brand: "Hodo Foods",
    badge: { label: "Sale", bg: "#3bc9db" },
  },
];

const BADGE_STYLES = [
  { label: "Save 35%", bg: "#2db224" },
  { label: "Sale", bg: "#3bc9db" },
  { label: "Best sale", bg: "#f59f00" },
  { label: "Save 15%", bg: "#f13a2f" },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("tab_featured");
  const [heroSearch, setHeroSearch] = useState("");
  const [bestSellsIndex, setBestSellsIndex] = useState(0);

  const addItem = useCartStore((s) => s.addItem);
  const { data: featured, isLoading: loadingFeatured } =
    useFeaturedProducts(10);
  const { data: deals } = useDailyDeals(4);
  const { data: bestSellsRaw } = useBestSells(6);
  const { data: categories = [] } = useCategories();

  // Use real data if available, else mocks
  const bestSells =
    bestSellsRaw && bestSellsRaw.length > 0 ? bestSellsRaw : MOCK_BEST_SELLS;

  const BEST_SELLS_TABS = ["tab_featured", "tab_popular", "tab_new_added"];

  const HOME_BANNERS = [
    {
      img: "/assets/images/HomeCategory1.png",
      title: "Everyday Fresh &\nClean with Our Products",
      bg: "#fff3e0",
      to: "/shop?category=vegetables",
    },
    {
      img: "/assets/images/HomeCategory2.png",
      title: "Make your Breakfast\nHealthy and Easy",
      bg: "#fce4ec",
      to: "/shop?category=dairy-bakery",
    },
    {
      img: "/assets/images/HomeCategory3.png",
      title: "The best Organic\nProducts Online",
      bg: "#e8f5e9",
      to: "/shop",
    },
  ];

  const FEATURES = [
    {
      icon: "/assets/icons/features1.svg",
      title: "Best prices & offers",
      sub: "Orders $50 or more",
    },
    {
      icon: "/assets/icons/features2.svg",
      title: "Free delivery",
      sub: "24/7 amazing services",
    },
    {
      icon: "/assets/icons/features3.svg",
      title: "Great daily deal",
      sub: "When you sign up",
    },
    {
      icon: "/assets/icons/features4.svg",
      title: "Wide assortment",
      sub: "Mega Discounts",
    },
    {
      icon: "/assets/icons/features5.svg",
      title: "Easy returns",
      sub: "Within 30 days",
    },
  ];

  const TAG_KEYS = ["Shopping", "Recipes", "Kitchen", "News", "Food"];

  function handleHeroSearch(e) {
    e.preventDefault();
    if (heroSearch.trim())
      navigate(`/shop?search=${encodeURIComponent(heroSearch.trim())}`);
    else navigate("/shop");
  }

  const visibleBestSells = bestSells.slice(bestSellsIndex, bestSellsIndex + 4);
  const canPrev = bestSellsIndex > 0;
  const canNext = bestSellsIndex + 4 < bestSells.length;

  return (
    <div className="fade-in-up">
      {/* ── HERO ── */}
      <section
        style={{
          background: "#f4f6f0",
          padding: "3rem 0",
          position: "relative",
          overflow: "hidden",
          minHeight: "320px",
        }}
      >
        <div
          className="container-main"
          style={{ display: "flex", alignItems: "center", gap: "2rem" }}
        >
          <div style={{ flex: 1, maxWidth: "520px" }}>
            <p
              style={{
                color: "var(--color-primary)",
                fontWeight: 700,
                fontSize: "0.9rem",
                marginBottom: "6px",
              }}
            >
              <u>100% Organic Vegetables</u>
            </p>
            <h1
              style={{
                fontSize: "clamp(2rem, 4vw, 2.8rem)",
                fontWeight: 900,
                color: "var(--color-text)",
                lineHeight: 1.15,
                marginBottom: "1rem",
              }}
            >
              The best way to
              <br />
              stuff your wallet.
            </h1>
            <p
              style={{
                color: "var(--color-text-muted)",
                fontSize: "0.95rem",
                marginBottom: "1.5rem",
                lineHeight: 1.6,
              }}
            >
              Fresh organic products delivered straight to your door. Shop
              smarter, eat healthier.
            </p>
            <form
              onSubmit={handleHeroSearch}
              style={{
                display: "flex",
                border: "1.5px solid var(--color-border)",
                borderRadius: "25px",
                overflow: "hidden",
                background: "#fff",
                maxWidth: "400px",
              }}
            >
              <span
                style={{
                  padding: "0 1rem",
                  display: "flex",
                  alignItems: "center",
                  color: "#ccc",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Your email address"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  fontSize: "0.875rem",
                  background: "transparent",
                  color: "var(--color-text)",
                }}
              />
              <button
                type="submit"
                style={{
                  background: "var(--color-secondary)",
                  color: "#fff",
                  border: "none",
                  padding: "0.6rem 1.25rem",
                  borderRadius: "25px",
                  margin: "4px",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  cursor: "pointer",
                }}
              >
                Subscribe
              </button>
            </form>
            <div
              style={{
                display: "flex",
                gap: "8px",
                marginTop: "1.25rem",
                flexWrap: "wrap",
              }}
            >
              {TAG_KEYS.map((tag) => (
                <Link
                  key={tag}
                  to={`/shop?search=${tag}`}
                  style={{
                    padding: "5px 16px",
                    border: "1.5px solid var(--color-border)",
                    borderRadius: "20px",
                    fontSize: "0.8rem",
                    textDecoration: "none",
                    color: "var(--color-text-muted)",
                    background: "#fff",
                  }}
                >
                  × {tag}
                </Link>
              ))}
            </div>
          </div>
          <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
            <img
              src="/assets/images/hero-main.png"
              alt="Fresh vegetables"
              style={{
                maxHeight: "340px",
                maxWidth: "100%",
                objectFit: "contain",
                filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.12))",
              }}
            />
          </div>
        </div>
      </section>

      {/* ── BANNERS ── */}
      <section style={{ padding: "2.5rem 0" }}>
        <div
          className="container-main"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.25rem",
          }}
        >
          {HOME_BANNERS.map(({ img, title, bg, to }) => (
            <Link key={title} to={to} style={{ textDecoration: "none" }}>
              <div
                style={{
                  background: bg,
                  borderRadius: "12px",
                  padding: "1.5rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  overflow: "hidden",
                  minHeight: "150px",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 24px rgba(0,0,0,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div>
                  <p
                    style={{
                      fontWeight: 700,
                      fontSize: "0.95rem",
                      lineHeight: 1.4,
                      whiteSpace: "pre-line",
                      marginBottom: "0.75rem",
                      maxWidth: "150px",
                      color: "var(--color-text)",
                    }}
                  >
                    {title}
                  </p>
                  <span
                    className="btn-primary"
                    style={{
                      padding: "0.4rem 1rem",
                      fontSize: "0.78rem",
                      display: "inline-flex",
                      borderRadius: "4px",
                    }}
                  >
                    Shop Now
                  </span>
                </div>
                <img
                  src={img}
                  alt=""
                  style={{
                    height: "110px",
                    objectFit: "contain",
                    flexShrink: 0,
                  }}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── POPULAR PRODUCTS ── */}
      <section style={{ padding: "1rem 0 2.5rem" }}>
        <div className="container-main">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "1.5rem",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              Popular Products
            </h2>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              <Link
                to="/shop"
                style={{
                  padding: "4px 14px",
                  borderRadius: "20px",
                  fontSize: "0.8rem",
                  background: "var(--color-primary)",
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: 600,
                }}
              >
                All
              </Link>
              {categories.slice(0, 6).map((cat) => (
                <Link
                  key={cat.id}
                  to={`/shop?category=${cat.slug}`}
                  style={{
                    padding: "4px 14px",
                    borderRadius: "20px",
                    fontSize: "0.8rem",
                    border: "1px solid var(--color-border)",
                    color: "var(--color-text-muted)",
                    textDecoration: "none",
                    background: "#fff",
                  }}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
          {loadingFeatured ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {Array.from({ length: 10 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {(featured ?? []).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── DAILY BEST SELLS ── */}
      <section style={{ padding: "2rem 0", background: "#f8f8f8" }}>
        <div className="container-main">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "1.5rem",
            }}
          >
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              Daily Best Sells
            </h2>
            <div style={{ display: "flex", gap: "1.25rem" }}>
              {BEST_SELLS_TABS.map((tab) => {
                const labels = {
                  tab_featured: "Featured",
                  tab_popular: "Popular",
                  tab_new_added: "New added",
                };
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "0.875rem",
                      fontWeight: activeTab === tab ? 700 : 400,
                      color:
                        activeTab === tab
                          ? "var(--color-primary)"
                          : "var(--color-text-muted)",
                      borderBottom:
                        activeTab === tab
                          ? "2px solid var(--color-primary)"
                          : "2px solid transparent",
                      paddingBottom: "2px",
                    }}
                  >
                    {labels[tab]}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "260px 1fr",
              gap: "1.5rem",
              alignItems: "start",
            }}
          >
            {/* Left promo */}
            <div
              style={{
                background: "#1a1a2e",
                borderRadius: "12px",
                overflow: "hidden",
                position: "relative",
                minHeight: "320px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: "1.5rem",
              }}
            >
              <img
                src="/assets/images/DailyBestSells-img.png"
                alt=""
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: 0.5,
                }}
              />
              <div style={{ position: "relative", zIndex: 1 }}>
                <h3
                  style={{
                    color: "#fff",
                    fontSize: "1.3rem",
                    fontWeight: 800,
                    lineHeight: 1.3,
                    marginBottom: "1rem",
                  }}
                >
                  Bring nature into your home
                </h3>
                <Link
                  to="/shop"
                  className="btn-primary"
                  style={{ fontSize: "0.8rem" }}
                >
                  Shop Now →
                </Link>
              </div>
            </div>

            {/* Cards */}
            <div style={{ position: "relative" }}>
              {canPrev && (
                <button
                  onClick={() => setBestSellsIndex((i) => i - 1)}
                  style={{
                    position: "absolute",
                    left: "-16px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 10,
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    border: "1px solid var(--color-border)",
                    background: "#fff",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
              )}
              {canNext && (
                <button
                  onClick={() => setBestSellsIndex((i) => i + 1)}
                  style={{
                    position: "absolute",
                    right: "-16px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 10,
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    border: "1px solid var(--color-border)",
                    background: "#fff",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              )}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: "1rem",
                }}
              >
                {visibleBestSells.map((p, i) => {
                  const badge =
                    p.badge ?? BADGE_STYLES[i % BADGE_STYLES.length];
                  const sold = p.sold ?? 90;
                  const total = 120;
                  const pct = Math.min(100, Math.round((sold / total) * 100));
                  return (
                    <div
                      key={p.id}
                      className="product-card"
                      style={{ position: "relative" }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          top: "10px",
                          left: "10px",
                          zIndex: 2,
                          padding: "3px 8px",
                          borderRadius: "4px",
                          fontSize: "0.68rem",
                          fontWeight: 700,
                          background: badge.bg,
                          color: "#fff",
                        }}
                      >
                        {badge.label}
                      </span>
                      <Link
                        to={p.slug !== "#" ? `/products/${p.slug}` : "/shop"}
                      >
                        <div
                          style={{
                            height: "155px",
                            background: "#f8f8f8",
                            overflow: "hidden",
                          }}
                        >
                          <img
                            src={p.image_url || "/assets/images/hero-main.png"}
                            alt={p.name}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />
                        </div>
                      </Link>
                      <div style={{ padding: "0.75rem" }}>
                        <p
                          style={{
                            fontSize: "0.68rem",
                            color: "var(--color-text-muted)",
                            marginBottom: "2px",
                          }}
                        >
                          Hodo Foods
                        </p>
                        <p
                          style={{
                            fontSize: "0.82rem",
                            fontWeight: 600,
                            marginBottom: "5px",
                            lineHeight: 1.3,
                            overflow: "hidden",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            color: "var(--color-text)",
                          }}
                        >
                          {p.name}
                        </p>
                        <Rating value={p.rating ?? 4} />
                        <div
                          style={{
                            display: "flex",
                            gap: "6px",
                            alignItems: "center",
                            margin: "5px 0 3px",
                          }}
                        >
                          <span
                            className="price-current"
                            style={{ fontSize: "0.95rem" }}
                          >
                            {formatPrice(p.price)}
                          </span>
                          {p.old_price && (
                            <span
                              className="price-old"
                              style={{ fontSize: "0.8rem" }}
                            >
                              {formatPrice(p.old_price)}
                            </span>
                          )}
                        </div>
                        <div style={{ marginBottom: "8px" }}>
                          <div
                            style={{
                              height: "4px",
                              background: "#e0e0e0",
                              borderRadius: "2px",
                              overflow: "hidden",
                            }}
                          >
                            <div
                              style={{
                                height: "100%",
                                width: `${pct}%`,
                                background: "var(--color-primary)",
                                borderRadius: "2px",
                              }}
                            />
                          </div>
                          <p
                            style={{
                              fontSize: "0.68rem",
                              color: "var(--color-text-muted)",
                              marginTop: "3px",
                            }}
                          >
                            Sold: {sold}/{total}
                          </p>
                        </div>
                        <button
                          onClick={() => addItem(p)}
                          className="btn-primary"
                          style={{
                            width: "100%",
                            padding: "0.45rem",
                            fontSize: "0.8rem",
                            justifyContent: "center",
                          }}
                        >
                          Add To Cart
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DEALS OF THE DAY ── */}
      <section style={{ padding: "2.5rem 0" }}>
        <div className="container-main">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "1.5rem",
            }}
          >
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              Deals Of The Day
            </h2>
            <Link
              to="/shop"
              style={{
                fontSize: "0.85rem",
                color: "var(--color-primary)",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              All Deals →
            </Link>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1.25rem",
            }}
          >
            {(deals ?? []).map((p, i) => {
              const dealImgs = [
                "/assets/images/DealsOfTheDay1.png",
                "/assets/images/DealsOfTheDay2.png",
                "/assets/images/DealsOfTheDay3.png",
                "/assets/images/DealsOfTheDay4.png",
              ];
              return (
                <Link
                  key={p.id}
                  to={`/products/${p.slug}`}
                  style={{
                    textDecoration: "none",
                    borderRadius: "8px",
                    overflow: "hidden",
                    position: "relative",
                    display: "block",
                    transition: "transform 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "translateY(-2px)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  <img
                    src={dealImgs[i] || p.image_url}
                    alt={p.name}
                    style={{
                      width: "100%",
                      height: "220px",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: "rgba(255,255,255,0.92)",
                      padding: "0.75rem 1rem",
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        marginBottom: "2px",
                        overflow: "hidden",
                        display: "-webkit-box",
                        WebkitLineClamp: 1,
                        WebkitBoxOrient: "vertical",
                        color: "var(--color-text)",
                      }}
                    >
                      {p.name}
                    </p>
                    <p
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--color-text-muted)",
                        marginBottom: "4px",
                      }}
                    >
                      By {p.brand ?? "NestFood"}
                    </p>
                    <Rating value={p.rating} />
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: "6px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          gap: "6px",
                          alignItems: "center",
                        }}
                      >
                        <span className="price-current">
                          {formatPrice(p.price)}
                        </span>
                        {p.old_price && (
                          <span className="price-old">
                            {formatPrice(p.old_price)}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          addItem(p);
                        }}
                        className="btn-primary"
                        style={{
                          padding: "0.35rem",
                          width: "30px",
                          height: "30px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        >
                          <circle cx="9" cy="21" r="1" />
                          <circle cx="20" cy="21" r="1" />
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TOP SELLING / TRENDING (с названиями как на Figma) ── */}
      <section style={{ padding: "2rem 0", background: "#f8f8f8" }}>
        <div className="container-main">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "2rem",
            }}
          >
            {TOP_SECTIONS.map(({ key, label, items }) => (
              <div key={key}>
                <h3
                  style={{
                    fontWeight: 700,
                    fontSize: "1rem",
                    marginBottom: "1rem",
                    paddingBottom: "0.5rem",
                    borderBottom: "2px solid var(--color-border)",
                    color: "var(--color-text)",
                  }}
                >
                  {label}
                </h3>
                {items.map((item, j) => (
                  <Link
                    key={j}
                    to="/shop"
                    style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "center",
                      padding: "0.6rem 0",
                      borderBottom:
                        j < 2 ? "1px solid var(--color-border)" : "none",
                      textDecoration: "none",
                    }}
                  >
                    <div
                      style={{
                        width: "60px",
                        height: "60px",
                        flexShrink: 0,
                        borderRadius: "4px",
                        overflow: "hidden",
                        background: "#fff",
                        border: "1px solid var(--color-border)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <img
                        src={item.img}
                        alt=""
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                        }}
                      />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <p
                        style={{
                          fontSize: "0.8rem",
                          fontWeight: 600,
                          lineHeight: 1.3,
                          marginBottom: "3px",
                          color: "var(--color-text)",
                          overflow: "hidden",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                        }}
                      >
                        {item.name}
                      </p>
                      <Rating value={4} />
                      <p style={{ marginTop: "3px" }}>
                        <span
                          className="price-current"
                          style={{ fontSize: "0.85rem" }}
                        >
                          ${item.price}
                        </span>
                        <span
                          className="price-old"
                          style={{ marginLeft: "5px" }}
                        >
                          ${item.old}
                        </span>
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section style={{ padding: "2.5rem 0" }}>
        <div className="container-main">
          <div
            style={{
              background: "#e8f5e9",
              borderRadius: "16px",
              padding: "2.5rem 3rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "2rem",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <div style={{ flex: 1 }}>
              <h2
                style={{
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  lineHeight: 1.3,
                  marginBottom: "0.5rem",
                  color: "#1a2e1a",
                }}
              >
                Stay home & get your daily
                <br />
                needs from our shop
              </h2>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "#5a7a5a",
                  marginBottom: "1.25rem",
                }}
              >
                Start You'r Daily Shopping with{" "}
                <span
                  style={{ color: "var(--color-secondary)", fontWeight: 600 }}
                >
                  Nest Mart
                </span>
              </p>
              <form
                style={{
                  display: "flex",
                  maxWidth: "380px",
                  border: "1px solid rgba(0,0,0,0.1)",
                  borderRadius: "25px",
                  overflow: "hidden",
                  background: "#fff",
                }}
              >
                <span
                  style={{
                    padding: "0 0.875rem",
                    display: "flex",
                    alignItems: "center",
                    color: "#aaa",
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                  </svg>
                </span>
                <input
                  type="email"
                  placeholder="Your email address"
                  style={{
                    flex: 1,
                    border: "none",
                    outline: "none",
                    fontSize: "0.82rem",
                    background: "transparent",
                    color: "#333",
                  }}
                />
                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    borderRadius: "25px",
                    margin: "4px",
                    fontSize: "0.8rem",
                  }}
                >
                  Subscribe
                </button>
              </form>
            </div>
            <img
              src="/assets/images/NewsLetterBanner-img.png"
              alt="Delivery"
              style={{ height: "220px", objectFit: "contain", flexShrink: 0 }}
            />
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section
        style={{
          padding: "1.5rem 0",
          borderTop: "1px solid var(--color-border)",
        }}
      >
        <div className="container-main">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: "1rem",
            }}
          >
            {FEATURES.map(({ icon, title, sub }) => (
              <div
                key={title}
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <img
                  src={icon}
                  alt=""
                  style={{ flexShrink: 0, cursor: "pointer" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
