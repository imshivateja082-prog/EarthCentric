"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, ShoppingCart, User, ChevronDown, Menu, X, Heart,
  Bell, MapPin, Package, LogOut, Settings, LayoutDashboard,
  Leaf, ShieldCheck, Flame, Tag, TrendingUp, History
} from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";

const categories = [
  {
    name: "Organic & Natural",
    icon: "🌿",
    sub: ["Organic Food", "Herbal Products", "Natural Skincare", "Ayurvedic", "Superfoods"],
  },
  {
    name: "Eco Fashion",
    icon: "👗",
    sub: ["Hemp Clothing", "Organic Cotton", "Recycled Fabrics", "Sustainable Footwear", "Accessories"],
  },
  {
    name: "Green Home",
    icon: "🏠",
    sub: ["Bamboo Products", "Recycled Decor", "Eco Cleaning", "Compostable Bags", "Solar Lights"],
  },
  {
    name: "Renewable Energy",
    icon: "☀️",
    sub: ["Solar Panels", "Wind Products", "EV Accessories", "Energy Storage", "Smart Meters"],
  },
  {
    name: "Zero Waste",
    icon: "♻️",
    sub: ["Reusable Products", "Compostable Items", "Bulk Packaging", "Upcycled Goods", "Repair Kits"],
  },
  {
    name: "Organic Farming",
    icon: "🌾",
    sub: ["Seeds & Plants", "Natural Fertilizers", "Farm Tools", "Compost Supplies", "Irrigation"],
  },
];

const deals = [
  { label: "Today's Deals", href: "/deals", icon: <Flame size={14} />, color: "#EF4444" },
  { label: "New Arrivals", href: "/new", icon: <TrendingUp size={14} />, color: "#0F5D3E" },
  { label: "Offers", href: "/offers", icon: <Tag size={14} />, color: "#F59E0B" },
];

const mockSearchSuggestions = [
  "cotton",
  "cotton bags",
  "cotton t-shirts",
  "cotton swabs",
  "cotton pads reusable",
  "cotton clothing for men",
  "cotton clothing for women",
  "organic cotton",
  "organic cotton fabric",
  "bamboo toothbrush",
  "solar power banks",
  "compostable bags",
];

export default function Navbar() {
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchCategory, setSearchCategory] = useState("All Categories");
  const [showCategoryDrop, setShowCategoryDrop] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [activeMegaCat, setActiveMegaCat] = useState(0);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobile, setShowMobile] = useState(false);
  const [cartCount] = useState(3);
  const { count: wishCount } = useWishlist();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowCategoryDrop(false);
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  if (pathname?.startsWith("/admin") || pathname?.startsWith("/seller")) {
    return null;
  }

  return (
    <>
      {/* Top announcement bar */}
      <div style={{
        background: "#0F5D3E",
        color: "white",
        textAlign: "center",
        fontSize: 12,
        padding: "6px 16px",
        fontWeight: 500,
        letterSpacing: "0.01em",
      }}>
        🌿 Free shipping on orders above ₹499 &nbsp;|&nbsp; 🛡️ All sellers are sustainability-verified &nbsp;|&nbsp; 🌍 10% of profits go to reforestation
      </div>

      {/* Main Navbar */}
      <header style={{
        background: "white",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}>
        {/* Row 1: Logo + Search + Icons */}
        <div style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          gap: 20,
          height: 68,
        }}>
          {/* Logo */}
          <Link href="/" style={{ flexShrink: 0, textDecoration: "none", display: "flex", alignItems: "center" }}>
            <Image
              src="/logo.svg"
              alt="Earth Centric"
              width={160}
              height={52}
              style={{ width: "auto", height: "48px", objectFit: "contain" }}
              priority
            />
          </Link>

          {/* Delivery location */}
          <div style={{ flexShrink: 0, cursor: "pointer", display: "flex", flexDirection: "column", color: "#1E293B" }} className="hide-mobile">
            <span style={{ fontSize: 11, color: "#64748B" }}>Deliver to</span>
            <span style={{ display: "flex", alignItems: "center", gap: 3, fontWeight: 700, fontSize: 13 }}>
              <MapPin size={12} color="#0F5D3E" /> India 🇮🇳
            </span>
          </div>

          {/* Search bar — Amazon style */}
          <div ref={searchRef} className="hide-mobile" style={{ flex: 1, display: "flex", borderRadius: 10, border: "2px solid #0F5D3E", transition: "box-shadow 0.2s", boxShadow: "0 0 0 0px #0F5D3E", position: "relative" }}
            onFocus={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 0 3px rgba(15,93,62,0.15)"; }}
            onBlur={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 0 0px #0F5D3E"; }}
          >
            {/* Category selector */}
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setShowCategoryDrop(!showCategoryDrop)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "0 14px",
                  height: "100%",
                  background: "#F0FDF4",
                  border: "none",
                  borderRight: "1px solid #e2e8f0",
                  borderTopLeftRadius: 8,
                  borderBottomLeftRadius: 8,
                  cursor: "pointer",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#374151",
                  whiteSpace: "nowrap",
                  fontFamily: "inherit",
                }}
              >
                {searchCategory === "All Categories" ? "All" : searchCategory.split(" ")[0]}
                <ChevronDown size={12} color="#64748B" />
              </button>
              <AnimatePresence>
                {showCategoryDrop && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    style={{
                      position: "absolute",
                      top: "calc(100% + 4px)",
                      left: 0,
                      background: "white",
                      borderRadius: 10,
                      boxShadow: "0 10px 40px rgba(0,0,0,0.12)",
                      minWidth: 180,
                      zIndex: 200,
                      overflow: "hidden",
                      border: "1px solid #F1F5F9",
                    }}
                  >
                    {["All Categories", ...categories.map((c) => c.name)].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => { setSearchCategory(cat); setShowCategoryDrop(false); }}
                        style={{
                          display: "block",
                          width: "100%",
                          padding: "10px 16px",
                          textAlign: "left",
                          border: "none",
                          background: searchCategory === cat ? "#F0FDF4" : "white",
                          color: searchCategory === cat ? "#0F5D3E" : "#374151",
                          fontSize: 13,
                          fontWeight: searchCategory === cat ? 700 : 400,
                          cursor: "pointer",
                          fontFamily: "inherit",
                          transition: "background 0.15s",
                        }}
                        onMouseEnter={(e) => { if (searchCategory !== cat) e.currentTarget.style.background = "#F8F9FA"; }}
                        onMouseLeave={(e) => { if (searchCategory !== cat) e.currentTarget.style.background = "white"; }}
                      >
                        {cat}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Search input container relative for dropdown */}
            <div style={{ flex: 1, position: "relative", display: "flex" }}>
              <input
                type="text"
                placeholder="Search eco-friendly products, brands, categories..."
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  padding: "0 16px",
                  fontSize: 14,
                  color: "#1E293B",
                  fontFamily: "inherit",
                  background: "white",
                  width: "100%",
                }}
              />

              {/* Autocomplete Dropdown */}
              <AnimatePresence>
                {searchFocused && searchQuery.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: -2,
                      right: -52, // Span across search button too
                      marginTop: 8,
                      background: "white",
                      borderRadius: 12,
                      boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
                      border: "1px solid #E2E8F0",
                      zIndex: 300,
                      overflow: "hidden",
                    }}
                  >
                    {mockSearchSuggestions
                      .filter(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
                      .slice(0, 10)
                      .map((suggestion, i) => {
                        // Amazon style: typed part is normal, rest is bold
                        const matchIndex = suggestion.toLowerCase().indexOf(searchQuery.toLowerCase());
                        const beforeMatch = suggestion.slice(0, matchIndex);
                        const matchText = suggestion.slice(matchIndex, matchIndex + searchQuery.length);
                        const afterMatch = suggestion.slice(matchIndex + searchQuery.length);

                        return (
                          <Link
                            href={`/products?search=${encodeURIComponent(suggestion)}`}
                            key={i}
                            onClick={() => {
                              setSearchQuery(suggestion);
                              setSearchFocused(false);
                            }}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 12,
                              padding: "8px 16px",
                              textDecoration: "none",
                              color: "#0F1111", // Amazon text color
                              transition: "background 0.1s",
                              fontFamily: "inherit",
                              fontSize: 14,
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = "#F3F4F6"; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                          >
                            <Search size={16} color="#565959" />
                            <div style={{ flex: 1, letterSpacing: "0.2px" }}>
                              {beforeMatch && <span style={{ fontWeight: 700 }}>{beforeMatch}</span>}
                              <span>{matchText}</span>
                              {afterMatch && <span style={{ fontWeight: 700 }}>{afterMatch}</span>}
                            </div>
                          </Link>
                        );
                      })}
                    {mockSearchSuggestions.filter(s => s.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                      <div style={{ padding: "16px", textAlign: "center", color: "#64748B", fontSize: 13 }}>
                        No results found for "{searchQuery}"
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Search button */}
            <button
              style={{
                background: "#0F5D3E",
                border: "none",
                padding: "0 20px",
                borderTopRightRadius: 8,
                borderBottomRightRadius: 8,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.2s",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#073d29"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#0F5D3E"; }}
            >
              <Search size={18} color="white" />
            </button>
          </div>

          {/* Right icons */}
          <div style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
            {/* Wishlist */}
            <Link href="/wishlist" style={{ position: "relative", padding: 10, display: "flex", flexDirection: "column", alignItems: "center", textDecoration: "none", color: "#1E293B", borderRadius: 10, transition: "background 0.2s" }}
              className="hide-mobile nav-icon-btn">
              <Heart size={20} fill={wishCount > 0 ? "#EF4444" : "none"} color={wishCount > 0 ? "#EF4444" : "currentColor"} />
              <span style={{ fontSize: 10, fontWeight: 600, marginTop: 1 }}>Wishlist</span>
              {wishCount > 0 && (
              <span style={{ position: "absolute", top: 4, right: 4, background: "#EF4444", color: "white", borderRadius: "50%", width: 16, height: 16, fontSize: 9, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {wishCount}
              </span>
              )}
            </Link>

            {/* Account */}
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                style={{
                  padding: "8px 12px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 1,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#1E293B",
                  borderRadius: 10,
                  transition: "background 0.2s",
                  fontFamily: "inherit",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#F0FDF4"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "none"; }}
              >
                <User size={20} />
                <span style={{ fontSize: 10, fontWeight: 600 }}>Account</span>
              </button>
              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.97 }}
                    transition={{ duration: 0.18 }}
                    style={{
                      position: "absolute",
                      top: "calc(100% + 8px)",
                      right: 0,
                      background: "white",
                      borderRadius: 14,
                      boxShadow: "0 16px 50px rgba(0,0,0,0.14)",
                      minWidth: 220,
                      zIndex: 300,
                      overflow: "hidden",
                      border: "1px solid #F1F5F9",
                    }}
                  >
                    {/* Guest header */}
                    <div style={{ padding: "16px 16px 12px", borderBottom: "1px solid #F1F5F9", background: "#F0FDF4" }}>
                      <div style={{ fontSize: 13, color: "#64748B" }}>Hello, Guest</div>
                      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                        <Link href="/auth/login" onClick={() => setShowUserMenu(false)} style={{ flex: 1, padding: "8px", background: "#0F5D3E", color: "white", borderRadius: 8, textAlign: "center", textDecoration: "none", fontSize: 12, fontWeight: 700 }}>
                          Sign In
                        </Link>
                        <Link href="/auth/signup" onClick={() => setShowUserMenu(false)} style={{ flex: 1, padding: "8px", background: "white", color: "#0F5D3E", borderRadius: 8, textAlign: "center", textDecoration: "none", fontSize: 12, fontWeight: 700, border: "1px solid #0F5D3E" }}>
                          Register
                        </Link>
                      </div>
                    </div>
                    {[
                      { icon: <LayoutDashboard size={15} />, label: "My Dashboard", href: "/buyer/dashboard" },
                      { icon: <Package size={15} />, label: "My Orders", href: "/buyer/orders" },
                      { icon: <Heart size={15} />, label: "Wishlist", href: "/buyer/wishlist" },
                      { icon: <ShieldCheck size={15} />, label: "Seller Dashboard", href: "/seller/dashboard" },
                      { icon: <Settings size={15} />, label: "Settings", href: "/buyer/settings" },
                    ].map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setShowUserMenu(false)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          padding: "11px 16px",
                          color: "#374151",
                          textDecoration: "none",
                          fontSize: 13,
                          transition: "background 0.15s",
                          borderBottom: "1px solid #F8F9FA",
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "#F0FDF4"; e.currentTarget.style.color = "#0F5D3E"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = "#374151"; }}
                      >
                        <span style={{ color: "#0F5D3E" }}>{item.icon}</span>
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Cart */}
            <Link href="/cart" style={{ position: "relative", padding: "8px 12px", display: "flex", flexDirection: "column", alignItems: "center", textDecoration: "none", color: "#1E293B", borderRadius: 10, transition: "background 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#F0FDF4"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "none"; }}
            >
              <ShoppingCart size={22} />
              <span style={{ fontSize: 10, fontWeight: 600, marginTop: 1 }}>Cart</span>
              {cartCount > 0 && (
                <span style={{
                  position: "absolute",
                  top: 4,
                  right: 8,
                  background: "#0F5D3E",
                  color: "white",
                  borderRadius: "50%",
                  width: 18,
                  height: 18,
                  fontSize: 10,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 6px rgba(15,93,62,0.4)",
                }}>
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Sell CTA */}
            <Link href="/auth/signup?role=seller"
              style={{
                background: "linear-gradient(135deg, #0F5D3E, #22C55E)",
                color: "white",
                padding: "8px 18px",
                borderRadius: 10,
                textDecoration: "none",
                fontSize: 13,
                fontWeight: 700,
                transition: "all 0.25s",
                boxShadow: "0 3px 12px rgba(15,93,62,0.25)",
                flexShrink: 0,
                whiteSpace: "nowrap",
              }}
              className="hide-mobile"
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(15,93,62,0.35)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 3px 12px rgba(15,93,62,0.25)"; }}
            >
              Start Selling
            </Link>

            {/* Mobile menu toggle */}
            <button onClick={() => setShowMobile(!showMobile)} style={{ padding: 8, background: "none", border: "none", cursor: "pointer", display: "none" }} className="show-mobile">
              {showMobile ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Row 2: Category Nav bar */}
        <div className="hide-mobile" style={{
          background: "#073d29",
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}>
          <div style={{
            maxWidth: 1400,
            margin: "0 auto",
            padding: "0 20px",
            display: "flex",
            alignItems: "center",
            gap: 0,
          }}>
            {/* All Categories mega menu trigger */}
            <div style={{ position: "relative" }}
              onMouseEnter={() => setShowMegaMenu(true)}
              onMouseLeave={() => setShowMegaMenu(false)}
            >
              <button style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "11px 18px",
                background: "rgba(255,255,255,0.12)",
                border: "none",
                color: "white",
                fontWeight: 700,
                fontSize: 14,
                cursor: "pointer",
                fontFamily: "inherit",
                borderRight: "1px solid rgba(255,255,255,0.1)",
                transition: "background 0.2s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.2)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; }}
              >
                <Menu size={16} /> All Categories
              </button>

              {/* MEGA MENU */}
              <AnimatePresence>
                {showMegaMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      background: "white",
                      borderRadius: "0 0 16px 16px",
                      boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                      width: 680,
                      zIndex: 400,
                      display: "flex",
                      overflow: "hidden",
                      border: "1px solid #F1F5F9",
                      borderTop: "none",
                    }}
                  >
                    {/* Left: category list */}
                    <div style={{ width: 220, background: "#F8F9FA", borderRight: "1px solid #F1F5F9" }}>
                      {categories.map((cat, i) => (
                        <div
                          key={cat.name}
                          onMouseEnter={() => setActiveMegaCat(i)}
                          style={{
                            padding: "13px 16px",
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            cursor: "pointer",
                            background: activeMegaCat === i ? "white" : "transparent",
                            borderLeft: activeMegaCat === i ? "3px solid #0F5D3E" : "3px solid transparent",
                            transition: "all 0.15s",
                          }}
                        >
                          <span style={{ fontSize: 18 }}>{cat.icon}</span>
                          <span style={{ fontSize: 13, fontWeight: activeMegaCat === i ? 700 : 400, color: activeMegaCat === i ? "#0F5D3E" : "#374151" }}>
                            {cat.name}
                          </span>
                          <ChevronDown size={12} color="#94A3B8" style={{ marginLeft: "auto", transform: "rotate(-90deg)" }} />
                        </div>
                      ))}
                    </div>
                    {/* Right: subcategories */}
                    <div style={{ flex: 1, padding: 24 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>
                        {categories[activeMegaCat].name}
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                        {categories[activeMegaCat].sub.map((sub) => (
                          <Link
                            key={sub}
                            href={`/products?category=${encodeURIComponent(sub)}`}
                            style={{
                              padding: "10px 12px",
                              borderRadius: 10,
                              textDecoration: "none",
                              color: "#374151",
                              fontSize: 13,
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                              transition: "all 0.15s",
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = "#F0FDF4"; e.currentTarget.style.color = "#0F5D3E"; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#374151"; }}
                          >
                            <Leaf size={12} color="#6FCF97" /> {sub}
                          </Link>
                        ))}
                      </div>
                      <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid #F1F5F9" }}>
                        <Link href="/products" style={{ fontSize: 13, color: "#0F5D3E", fontWeight: 700, textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
                          View All in {categories[activeMegaCat].name} →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Nav links */}
            <nav style={{ display: "flex", alignItems: "center", flex: 1, overflow: "hidden" }}>
              {[
                { label: "Marketplace", href: "/products" },
                { label: "Verified Sellers", href: "/sellers" },
                { label: "Deals", href: "/deals" },
                { label: "New Arrivals", href: "/new" },
                { label: "About", href: "/about" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  style={{
                    padding: "11px 16px",
                    color: "rgba(255,255,255,0.85)",
                    textDecoration: "none",
                    fontSize: 13,
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                    transition: "color 0.2s",
                    borderBottom: "2px solid transparent",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "white"; e.currentTarget.style.borderBottomColor = "#6FCF97"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.85)"; e.currentTarget.style.borderBottomColor = "transparent"; }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right: deals pills */}
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }} className="hide-mobile">
              {deals.map((d) => (
                <Link key={d.label} href={d.href} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  padding: "5px 12px",
                  borderRadius: 50,
                  background: "rgba(255,255,255,0.12)",
                  color: "white",
                  textDecoration: "none",
                  fontSize: 12,
                  fontWeight: 600,
                  transition: "background 0.2s",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.22)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; }}
                >
                  <span style={{ color: d.color }}>{d.icon}</span> {d.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {showMobile && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9000,
              background: "white",
              overflowY: "auto",
              padding: "20px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <Image src="/logo.svg" alt="Earth Centric" width={140} height={48} style={{ width: "auto", height: "44px" }} />
              <button onClick={() => setShowMobile(false)} style={{ background: "none", border: "none", cursor: "pointer" }}>
                <X size={24} color="#1E293B" />
              </button>
            </div>
            {/* Mobile search */}
            <div style={{ display: "flex", background: "#F8F9FA", borderRadius: 12, padding: "12px 16px", gap: 8, marginBottom: 24, alignItems: "center" }}>
              <Search size={16} color="#94A3B8" />
              <input type="text" placeholder="Search products..." style={{ flex: 1, border: "none", background: "none", outline: "none", fontSize: 14, fontFamily: "inherit" }} />
            </div>
            {/* Mobile links */}
            {[
              { label: "Home", href: "/" },
              { label: "Marketplace", href: "/products" },
              { label: "Sellers", href: "/sellers" },
              { label: "My Orders", href: "/buyer/dashboard" },
              { label: "Wishlist", href: "/buyer/wishlist" },
              { label: "Cart (3)", href: "/cart" },
              { label: "Sign In", href: "/auth/login" },
              { label: "Become a Seller", href: "/auth/signup?role=seller" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setShowMobile(false)}
                style={{
                  display: "block",
                  padding: "14px 0",
                  borderBottom: "1px solid #F1F5F9",
                  color: "#1E293B",
                  textDecoration: "none",
                  fontSize: 15,
                  fontWeight: 500,
                  transition: "color 0.2s",
                }}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-icon-btn:hover { background: #F0FDF4 !important; }
        @media (max-width: 900px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 901px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
