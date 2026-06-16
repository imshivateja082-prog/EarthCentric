"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  { name: "John", location: "Mumbai", role: "Restaurant Owner", rating: 5, text: "SS Kitchen Equipment's transformed our restaurant kitchen with their smart design and high-quality equipment. The Bagasse Meal Trays from Earth Centric are a game changer — everything runs smoothly now!", avatar: "👨‍🍳", verified: true },
  { name: "Sara", location: "Pune", role: "Catering Business", rating: 5, text: "We are very impressed with their eco-friendly packaging and after-sales support. The Bagasse containers keep food fresh and are 100% biodegradable. They truly care about customer satisfaction.", avatar: "👩‍💼", verified: true },
  { name: "Ganga", location: "Delhi", role: "Canteen Manager", rating: 5, text: "From planning to delivery, the team handled everything professionally. Our canteen operations have become faster and more efficient with Earth Centric's compostable products.", avatar: "🏪", verified: true },
  { name: "Ravi Kumar", location: "Bangalore", role: "Hotel Chain Manager", rating: 5, text: "Switched our entire F&B packaging to Earth Centric products. Guests love that we're eco-conscious, and the sugarcane bagasse clamshells are just as durable as plastic. Highly recommended!", avatar: "🏨", verified: true },
  { name: "Priya Mehta", location: "Chennai", role: "Cloud Kitchen Owner", rating: 5, text: "Earth Centric's delivery containers are microwave safe and leak-proof. My customers appreciate the sustainability message and we've seen a real boost in brand perception.", avatar: "🍽️", verified: true },
  { name: "Arjun Nair", location: "Kochi", role: "Environmental Activist", rating: 5, text: "Finally a company walking the talk on sustainability in India. Their products are plant-based, biodegradable, and of excellent quality. Earth Centric is making a real difference!", avatar: "🌿", verified: true },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (sliderRef.current) {
      const card = sliderRef.current.children[active] as HTMLElement;
      if (card) {
        const container = sliderRef.current;
        const scrollPos = card.offsetLeft - container.offsetLeft - (container.clientWidth - card.clientWidth) / 2;
        container.scrollTo({ left: scrollPos, behavior: "smooth" });
      }
    }
  }, [active]);

  return (
    <section
      className="section-padding"
      style={{
        background: "linear-gradient(135deg, #073d29 0%, #0F5D3E 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div style={{ position: "absolute", top: -80, right: -80, width: 300, height: 300, borderRadius: "50%", background: "rgba(111,207,151,0.1)" }} />
      <div style={{ position: "absolute", bottom: -60, left: -60, width: 200, height: 200, borderRadius: "50%", background: "rgba(111,207,151,0.08)" }} />

      <div className="container-custom" style={{ position: "relative", zIndex: 1 }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(111,207,151,0.2)", border: "1px solid rgba(111,207,151,0.4)", color: "#6FCF97", padding: "6px 16px", borderRadius: 50, fontSize: 13, fontWeight: 600, marginBottom: 16 }}>
            💬 Testimonials
          </span>
          <h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, color: "white", marginBottom: 12 }}>
            What Our Community Says
          </h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.7)", maxWidth: 500, margin: "0 auto" }}>
            Real stories from real eco-warriors who chose to make a difference.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div
          ref={sliderRef}
          style={{
            display: "flex",
            gap: 24,
            overflowX: "auto",
            scrollbarWidth: "none",
            paddingBottom: 16,
            scrollSnapType: "x mandatory",
          }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onClick={() => setActive(i)}
              style={{
                minWidth: 320,
                maxWidth: 360,
                flexShrink: 0,
                background: active === i ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.07)",
                backdropFilter: "blur(20px)",
                border: active === i ? "1px solid rgba(111,207,151,0.6)" : "1px solid rgba(255,255,255,0.12)",
                borderRadius: 24,
                padding: "32px 28px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                scrollSnapAlign: "center",
                transform: active === i ? "scale(1.03)" : "scale(1)",
              }}
            >
              <Quote size={28} color="rgba(111,207,151,0.5)" style={{ marginBottom: 16 }} />
              <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 14, lineHeight: 1.8, marginBottom: 24, fontStyle: "italic" }}>
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Stars */}
              <div style={{ display: "flex", gap: 2, marginBottom: 16 }}>
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={14} fill="#F59E0B" color="#F59E0B" />
                ))}
              </div>

              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 44, height: 44, background: "rgba(255,255,255,0.15)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
                  {t.avatar}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "white" }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{t.role} · {t.location}</div>
                </div>
                {t.verified && (
                  <div style={{ marginLeft: "auto", background: "rgba(34,197,94,0.2)", color: "#6FCF97", padding: "2px 8px", borderRadius: 50, fontSize: 10, fontWeight: 700 }}>
                    ✓ Verified
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dots */}
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 32 }}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: active === i ? 24 : 8,
                height: 8,
                borderRadius: 4,
                border: "none",
                background: active === i ? "#6FCF97" : "rgba(255,255,255,0.3)",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
