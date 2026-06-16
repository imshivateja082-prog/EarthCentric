"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Store } from "lucide-react";

const heroSlides = [
  {
    id: 1,
    name: "3-Compartment Tray",
    category: "Sugarcane Bagasse",
    desc: "Microwave safe, sturdy meal trays with tight lids.",
    price: 299,
    originalPrice: 450,
    discount: "34% OFF",
    image: "/products/bagasse_meal_trays.png",
    catFilter: "Bagasse Trays"
  },
  {
    id: 10,
    name: "Eco Tableware Set",
    category: "Tableware",
    desc: "Premium 50pc dinner set. Biodegradable and hot-liquid safe.",
    price: 599,
    originalPrice: 899,
    discount: "33% OFF",
    image: "/products/eco_tableware_set.png",
    catFilter: "Tableware"
  },
  {
    id: 16,
    name: "Birchwood Cutlery Set",
    category: "Cutlery",
    desc: "Splinter-free, compostable forks, spoons & knives.",
    price: 499,
    originalPrice: 750,
    discount: "33% OFF",
    image: "/products/eco_cutlery_set.png",
    catFilter: "Cutlery"
  },
  {
    id: 4,
    name: "Delivery Container",
    category: "Takeout Boxes",
    desc: "Leak-proof bagasse delivery container with matching lid.",
    price: 349,
    originalPrice: 520,
    discount: "32% OFF",
    image: "/products/bagasse_delivery_containers.png",
    catFilter: "Delivery Containers"
  },
  {
    id: 13,
    name: "Ripple Wall Paper Cups",
    category: "Beverage Cups",
    desc: "Double-walled insulation keeps tea/coffee hot.",
    price: 449,
    originalPrice: 680,
    discount: "34% OFF",
    image: "/products/paper_cups_products.png",
    catFilter: "Paper Products"
  }
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        paddingTop: 80,
        paddingBottom: 80,
        backgroundColor: "#073d29" // fallback
      }}
    >
      {/* 1. FULL PAGE SLIDER BACKGROUND */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <Link href={`/products/${heroSlides[activeSlide].id}`} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "block" }}>
              {/* The Image covering the whole background */}
              <Image
                src={heroSlides[activeSlide].image}
                alt={heroSlides[activeSlide].name}
                fill
                style={{ objectFit: "cover", objectPosition: "center" }}
                priority
              />
              {/* Overlay to ensure the left text is perfectly readable, fading to transparent on the right */}
              <div 
                style={{ 
                  position: "absolute", 
                  top: 0, 
                  left: 0, 
                  width: "100%", 
                  height: "100%", 
                  background: "linear-gradient(90deg, rgba(7,61,41,0.85) 0%, rgba(7,61,41,0.4) 40%, rgba(0,0,0,0) 80%)",
                  pointerEvents: "none"
                }} 
              />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Animated leaf particles (Optional, kept for EarthCentric theme) */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
        {[
          { top: "15%", left: "5%", animationDelay: "0s", fontSize: "32px" },
          { top: "70%", left: "3%", animationDelay: "1s", fontSize: "20px" },
          { top: "30%", right: "8%", animationDelay: "0.5s", fontSize: "28px" },
          { top: "80%", right: "5%", animationDelay: "2s", fontSize: "18px" },
          { top: "50%", left: "8%", animationDelay: "1.5s", fontSize: "22px" },
        ].map((s, i) => (
          <div key={i} className="leaf-particle" style={{ ...s, position: "absolute", opacity: 0.6 }}>
            🍃
          </div>
        ))}
      </div>

      <div className="container-custom" style={{ position: "relative", zIndex: 2, width: "100%", pointerEvents: "none" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: 64,
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* Left: Fixed Text Branding */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(111,207,151,0.2)",
                border: "1px solid rgba(111,207,151,0.4)",
                color: "#6FCF97",
                padding: "8px 18px",
                borderRadius: 50,
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 28,
                backdropFilter: "blur(10px)",
              }}
            >
              🌿 Eco-Friendly Packaging Solutions in India
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              style={{
                fontSize: "clamp(40px, 5vw, 64px)",
                fontWeight: 900,
                color: "white",
                lineHeight: 1.1,
                marginBottom: 24,
              }}
            >
              Innovating for a{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #6FCF97, #22C55E)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Sustainable
              </span>{" "}
              Tomorrow
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              style={{
                fontSize: 18,
                color: "rgba(255,255,255,0.8)",
                lineHeight: 1.7,
                marginBottom: 40,
                maxWidth: 480,
              }}
            >
              At Earth Centric, we're redefining the way the world packs, serves, and carries everyday essentials. Our eco-friendly packaging is crafted from natural, renewable, and biodegradable materials.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              style={{ display: "flex", gap: 16, flexWrap: "wrap", pointerEvents: "auto" }}
            >
              <Link href="/products" className="btn-primary" style={{ fontSize: 16, padding: "15px 36px" }}>
                Explore Products <ArrowRight size={18} />
              </Link>
              <a href="tel:+918868882388" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.12)", border: "2px solid rgba(255,255,255,0.35)", color: "white", padding: "13px 32px", borderRadius: 50, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>
                📞 Call Us Now
              </a>
              <Link
                href="/auth/signup?role=seller"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(255,255,255,0.12)",
                  border: "2px solid rgba(255,255,255,0.35)",
                  color: "white",
                  padding: "13px 32px",
                  borderRadius: 50,
                  fontWeight: 600,
                  fontSize: 15,
                  textDecoration: "none",
                  backdropFilter: "blur(10px)",
                  transition: "all 0.3s ease",
                }}
              >
                <Store size={18} /> Become a Seller
              </Link>
            </motion.div>
          </motion.div>

          {/* Right: Empty space to let the background product image be fully visible */}
          <div />
        </div>
      </div>

      {/* Background slide is auto-playing and fully clickable */}

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; text-align: center; }
        }
      `}</style>
    </section>
  );
}
