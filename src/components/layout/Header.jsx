import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCartStore } from "@/store/cartStore";
import { useUiStore } from "@/store/uiStore";
import { useCategories } from "@/hooks/useCategories";

export function Header() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isCatOpen, setIsCatOpen] = useState(false);
  const [isCategoryDropOpen, setIsCategoryDropOpen] = useState(false);
  const [isPagesDropOpen, setIsPagesDropOpen] = useState(false);
  const catDropRef = useRef(null);
  const pagesDropRef = useRef(null);

  const totalItems = useCartStore((s) => s.getTotalItems());
  const { wishlist } = useUiStore();
  const { data: categories = [] } = useCategories();

  useEffect(() => {
    function handleClick(e) {
      if (catDropRef.current && !catDropRef.current.contains(e.target))
        setIsCategoryDropOpen(false);
      if (pagesDropRef.current && !pagesDropRef.current.contains(e.target))
        setIsPagesDropOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    if (search.trim())
      navigate(`/shop?search=${encodeURIComponent(search.trim())}`);
    else navigate("/shop");
    setSearch("");
  }

  function handleCategorySelect(cat) {
    setSelectedCategory(cat);
    setIsCatOpen(false);
    if (cat) navigate(`/shop?category=${cat.slug}`);
  }

  const ChevronDown = () => (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );

  const navBtnStyle = {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "0.875rem",
    fontWeight: 500,
    color: "var(--color-text)",
    padding: "0.5rem 0.875rem",
    display: "flex",
    alignItems: "center",
    gap: "3px",
    whiteSpace: "nowrap",
    transition: "color 0.2s",
  };

  const dropItemStyle = {
    display: "block",
    padding: "0.5rem 1.25rem",
    fontSize: "0.875rem",
    color: "var(--color-text-muted)",
    textDecoration: "none",
    transition: "all 0.15s",
    background: "none",
  };

  return (
    <header
      style={{
        background: "var(--color-header-bg)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 200,
      }}
    >
      {/* ── TOP ROW: Nav links centered ── */}
      <div
        style={{
          borderBottom: "1px solid var(--color-border)",
          background: "#fff",
        }}
      >
        <div
          className="container-main"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 1.5rem",
            position: "relative",
          }}
        >
          {/* Phone left */}
          <a
            href="tel:+12345677890"
            style={{
              position: "absolute",
              left: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              fontSize: "0.8rem",
              color: "#7a7a7a",
              textDecoration: "none",
            }}
          >
            📞 +123 (456) (7890)
          </a>

          {/* Nav centered */}
          <nav style={{ display: "flex", alignItems: "center" }}>
            <NavLink
              to="/"
              end
              style={({ isActive }) => ({
                ...navBtnStyle,
                color: isActive ? "var(--color-primary)" : "var(--color-text)",
                fontWeight: isActive ? 700 : 500,
                borderBottom: isActive
                  ? "2px solid var(--color-primary)"
                  : "2px solid transparent",
                textDecoration: "none",
              })}
            >
              Home
            </NavLink>

            {/* Category dropdown */}
            <div ref={catDropRef} style={{ position: "relative" }}>
              <button
                onClick={() => {
                  setIsCategoryDropOpen(!isCategoryDropOpen);
                  setIsPagesDropOpen(false);
                }}
                style={{
                  ...navBtnStyle,
                  borderBottom: isCategoryDropOpen
                    ? "2px solid var(--color-primary)"
                    : "2px solid transparent",
                }}
              >
                Category <ChevronDown />
              </button>
              {isCategoryDropOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    zIndex: 300,
                    background: "#fff",
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-md)",
                    minWidth: "200px",
                    boxShadow: "var(--shadow-card-hover)",
                    padding: "0.5rem 0",
                  }}
                >
                  <Link
                    to="/shop"
                    onClick={() => setIsCategoryDropOpen(false)}
                    style={{
                      ...dropItemStyle,
                      fontWeight: 700,
                      color: "var(--color-text)",
                      borderBottom: "1px solid var(--color-border)",
                      marginBottom: "0.25rem",
                    }}
                  >
                    All Products
                  </Link>
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop?category=${cat.slug}`}
                      onClick={() => setIsCategoryDropOpen(false)}
                      style={dropItemStyle}
                      onMouseEnter={(e) => {
                        e.target.style.color = "var(--color-primary)";
                        e.target.style.background = "var(--color-bg-soft)";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.color = "var(--color-text-muted)";
                        e.target.style.background = "none";
                      }}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/shop"
              style={({ isActive }) => ({
                ...navBtnStyle,
                color: isActive ? "var(--color-primary)" : "var(--color-text)",
                fontWeight: isActive ? 700 : 500,
                borderBottom: isActive
                  ? "2px solid var(--color-primary)"
                  : "2px solid transparent",
                textDecoration: "none",
              })}
            >
              Products
            </NavLink>

            {/* Pages dropdown */}
            <div ref={pagesDropRef} style={{ position: "relative" }}>
              <button
                onClick={() => {
                  setIsPagesDropOpen(!isPagesDropOpen);
                  setIsCategoryDropOpen(false);
                }}
                style={{
                  ...navBtnStyle,
                  borderBottom: isPagesDropOpen
                    ? "2px solid var(--color-primary)"
                    : "2px solid transparent",
                }}
              >
                Pages <ChevronDown />
              </button>
              {isPagesDropOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    zIndex: 300,
                    background: "#fff",
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-md)",
                    minWidth: "160px",
                    boxShadow: "var(--shadow-card-hover)",
                    padding: "0.5rem 0",
                  }}
                >
                  {[
                    { label: "About Us", to: "/about" },
                    { label: "Wishlist", to: "/wishlist" },
                    { label: "FAQ", to: "/faq" },
                    { label: "Cart", to: "/cart" },
                    { label: "Checkout", to: "/checkout" },
                  ].map(({ label, to }) => (
                    <Link
                      key={to}
                      to={to}
                      onClick={() => setIsPagesDropOpen(false)}
                      style={dropItemStyle}
                      onMouseEnter={(e) => {
                        e.target.style.color = "var(--color-primary)";
                        e.target.style.background = "var(--color-bg-soft)";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.color = "var(--color-text-muted)";
                        e.target.style.background = "none";
                      }}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/blog"
              style={({ isActive }) => ({
                ...navBtnStyle,
                color: isActive ? "var(--color-primary)" : "var(--color-text)",
                fontWeight: isActive ? 700 : 500,
                borderBottom: isActive
                  ? "2px solid var(--color-primary)"
                  : "2px solid transparent",
                textDecoration: "none",
              })}
            >
              Blog <ChevronDown />
            </NavLink>

            <NavLink
              to="/faq"
              style={({ isActive }) => ({
                ...navBtnStyle,
                color: isActive ? "var(--color-primary)" : "var(--color-text)",
                fontWeight: isActive ? 700 : 500,
                borderBottom: isActive
                  ? "2px solid var(--color-primary)"
                  : "2px solid transparent",
                textDecoration: "none",
              })}
            >
              FAQ
            </NavLink>
          </nav>
        </div>
      </div>

      {/* ── BOTTOM ROW: Logo + Search + Account/Wishlist/Cart ── */}
      <div
        className="container-main"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1.5rem",
          padding: "0.75rem 1.5rem",
          flexWrap: "wrap",
        }}
      >
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <img
            src="/assets/icons/logo-icon.svg"
            alt="Foodzy"
            width={40}
            height={40}
          />
          <div>
            <div
              style={{
                fontWeight: 800,
                fontSize: "1.2rem",
                color: "var(--color-text)",
                letterSpacing: "-0.02em",
              }}
            >
              Foodzy
            </div>
            <div
              style={{ fontSize: "0.65rem", color: "var(--color-text-muted)" }}
            >
              A Treasure of Tastes
            </div>
          </div>
        </Link>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          style={{
            flex: 1,
            display: "flex",
            minWidth: "240px",
            border: "1.5px solid var(--color-border)",
            borderRadius: "var(--radius-sm)",
            overflow: "hidden",
          }}
        >
          <input
            type="text"
            placeholder="Search for items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              padding: "0.5rem 0.875rem",
              border: "none",
              outline: "none",
              fontSize: "0.875rem",
              color: "var(--color-text)",
              background: "#fff",
            }}
          />

          {/* Category dropdown inside search */}
          <div
            style={{
              position: "relative",
              borderLeft: "1px solid var(--color-border)",
            }}
          >
            <button
              type="button"
              onClick={() => setIsCatOpen(!isCatOpen)}
              style={{
                padding: "0.5rem 0.75rem",
                background: "#f8f8f8",
                border: "none",
                cursor: "pointer",
                fontSize: "0.78rem",
                color: "var(--color-text-muted)",
                display: "flex",
                alignItems: "center",
                gap: "4px",
                height: "100%",
                whiteSpace: "nowrap",
              }}
            >
              {selectedCategory?.name || "All Categories"}
              <ChevronDown />
            </button>
            {isCatOpen && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  right: 0,
                  zIndex: 300,
                  background: "#fff",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-sm)",
                  minWidth: "180px",
                  boxShadow: "var(--shadow-card)",
                  maxHeight: "260px",
                  overflowY: "auto",
                }}
              >
                <button
                  type="button"
                  onClick={() => handleCategorySelect(null)}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "0.55rem 1rem",
                    textAlign: "left",
                    border: "none",
                    background: !selectedCategory ? "#f8f8f8" : "none",
                    fontSize: "0.82rem",
                    cursor: "pointer",
                    color: "var(--color-text)",
                    fontWeight: !selectedCategory ? 700 : 400,
                  }}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategorySelect(cat)}
                    style={{
                      display: "block",
                      width: "100%",
                      padding: "0.55rem 1rem",
                      textAlign: "left",
                      border: "none",
                      background:
                        selectedCategory?.id === cat.id ? "#f8f8f8" : "none",
                      fontSize: "0.82rem",
                      cursor: "pointer",
                      color: "var(--color-text)",
                      fontWeight: selectedCategory?.id === cat.id ? 700 : 400,
                    }}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            style={{
              padding: "0 1rem",
              background: "var(--color-primary)",
              border: "none",
              cursor: "pointer",
              color: "#fff",
              display: "flex",
              alignItems: "center",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </button>
        </form>

        {/* Icons */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.25rem",
            flexShrink: 0,
          }}
        >
          <Link
            to="/about"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              textDecoration: "none",
              fontSize: "0.82rem",
              color: "var(--color-text)",
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Account
          </Link>
          <Link
            to="/wishlist"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              textDecoration: "none",
              fontSize: "0.82rem",
              color: "var(--color-text)",
              position: "relative",
            }}
          >
            <div style={{ position: "relative" }}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {wishlist.length > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-7px",
                    right: "-8px",
                    background: "var(--color-primary)",
                    color: "#fff",
                    borderRadius: "50%",
                    width: "16px",
                    height: "16px",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {wishlist.length > 99 ? "99+" : wishlist.length}
                </span>
              )}
            </div>
            Wishlist
          </Link>
          <Link
            to="/cart"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              textDecoration: "none",
              fontSize: "0.82rem",
              color: "var(--color-text)",
              position: "relative",
            }}
          >
            <div style={{ position: "relative" }}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              {totalItems > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-7px",
                    right: "-8px",
                    background: "var(--color-primary)",
                    color: "#fff",
                    borderRadius: "50%",
                    width: "16px",
                    height: "16px",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </div>
            Cart
          </Link>
        </div>
      </div>
    </header>
  );
}
